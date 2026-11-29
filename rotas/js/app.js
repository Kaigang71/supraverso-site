import {loadState,saveState,normalizeStop,makeBackup,restoreBackup} from "./storage.js";
import {buildAgendorCsv} from "./agendor.js";
import {initMap,showStops,drawRoute,chooseOnMap,invalidateMap,cancelMapPick,focusStop} from "./map.js";
import {optimizeStops,nearestNeighbor} from "./routes.js";
import {fields,renderCompanyFields,readCompanyForm,geocodeAddress} from "./companies.js";
import {parseKmlOrKmzFile,isDuplicateStop} from "./kml.js";
import {nextStatus,makeSummary,dashboard} from "./visits.js";

const $=id=>document.getElementById(id);
let state=loadState(),userLocation=null,activeStatusFilter="all",activeCityChip="",citySortMode="alpha",groupByCity=true,openCityAccordion=null,editingId=null,pickedCoords=null;
const statusMsg=$("statusMsg"),companyModal=$("companyModal"),companyForm=$("companyForm");
function status(msg){if(statusMsg)statusMsg.textContent=msg;}
function persist(){if(!saveState(state))status("Armazenamento cheio. Faça um backup e libere espaço no navegador.");}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function download(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
function mapsUrl(s){return `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}`;}
function displayName(s){return String(s?.name??"").trim()||"Ponto sem nome";}

function openGoogleEarth(){
  const webUrl="https://earth.google.com/web/";
  const isMobile=Boolean(navigator.userAgentData?.mobile)||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if(!isMobile){
    window.open(webUrl,"_blank","noopener");
    status("Google Earth Web aberto. Após salvar seu KML/KMZ, importe-o aqui no Rotas.");
    return;
  }
  const fallbackTimer=setTimeout(()=>{
    window.open(webUrl,"_blank","noopener");
  },1200);
  const clearFallback=()=>clearTimeout(fallbackTimer);
  window.addEventListener("pagehide",clearFallback,{once:true});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)clearFallback();},{once:true});
  status("Tentando abrir o aplicativo do Google Earth...");
  window.location.href="googleearth://";
}

function haversineKm(lat1, lon1, lat2, lon2){
  const a=Number(lat1), b=Number(lon1), c=Number(lat2), d=Number(lon2);
  if(![a,b,c,d].every(Number.isFinite) || (!a && !b) || (!c && !d)) return null;
  const toRad=deg=>deg*Math.PI/180;
  const dLat=toRad(c-a);
  const dLon=toRad(d-b);
  const h=Math.sin(dLat/2)**2 + Math.cos(toRad(a))*Math.cos(toRad(c))*Math.sin(dLon/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
}
function getReferencePoint(){
  if(userLocation && Number.isFinite(userLocation.lat) && Number.isFinite(userLocation.lon)){
    return {lat:userLocation.lat, lon:userLocation.lon, label:"GPS atual"};
  }
  const firstValid=state.stops.find(s=>{
    const lat=Number(s.lat), lon=Number(s.lon);
    return Number.isFinite(lat) && Number.isFinite(lon) && (lat || lon);
  });
  if(firstValid){
    return {lat:Number(firstValid.lat), lon:Number(firstValid.lon), label:displayName(firstValid)};
  }
  return null;
}
function sortByProximity(items, ref){
  if(!ref) return items;
  return [...items].sort((x,y)=>{
    const dx=haversineKm(ref.lat,ref.lon,x.s.lat,x.s.lon);
    const dy=haversineKm(ref.lat,ref.lon,y.s.lat,y.s.lon);
    if(dx===null && dy===null) return 0;
    if(dx===null) return 1;
    if(dy===null) return -1;
    return dx-dy;
  });
}

function render(){
 persist();const stops=state.stops,total=stops.length,done=stops.filter(s=>s.status==="visited").length;
 if($("statTotal"))$("statTotal").textContent=total;
 if($("statDone"))$("statDone").textContent=done;
 if($("statDist"))$("statDist").textContent=state.distKm?`${state.distKm} km`:"—";
 if($("statTime"))$("statTime").textContent=state.timeMin?`${state.timeMin} min`:"—";
 if($("btnOptimize"))$("btnOptimize").disabled=total<2;
 if($("btnExportAgendorCsv"))$("btnExportAgendorCsv").disabled=!total;
 if($("btnToggleSummary"))$("btnToggleSummary").disabled=!total;
 if($("dashboardGrid"))$("dashboardGrid").innerHTML=dashboard(stops).map(x=>`<div class="dashboard-card"><strong>${x.value}</strong><span>${x.label}</span></div>`).join("");
 if($("embeddedMapPanel"))$("embeddedMapPanel").classList.toggle("open", total>0);
 if($("embeddedMapSummary")){
   $("embeddedMapSummary").textContent=total?`${total} ponto(s) no mapa • ${done} visitado(s)`:"Carregue pontos para visualizar o mapa e a sequência ordenada abaixo.";
 }
 const refPt=getReferencePoint();
 if($("proximityOriginNote")){
   $("proximityOriginNote").textContent=userLocation
     ? `Ordenação automática pela coordenada mais próxima do seu GPS (${userLocation.lat.toFixed(5)}, ${userLocation.lon.toFixed(5)}).`
     : "Ordenação automática por proximidade de coordenadas (clique em 'Usar Meu GPS como Partida' para ancorar na sua posição exata).";
 }
 const cityStats=stops.reduce((acc,s)=>{
   const c=String(s.city||"").trim();
   if(!c) return acc;
   if(!acc[c]) acc[c]={count:0,minDist:null};
   acc[c].count+=1;
   if(refPt){
     const d=haversineKm(refPt.lat,refPt.lon,s.lat,s.lon);
     if(d!==null && (acc[c].minDist===null || d<acc[c].minDist)){
       acc[c].minDist=d;
     }
   }
   return acc;
 },{});
 if($("btnCitySortAlpha"))$("btnCitySortAlpha").classList.toggle("active",citySortMode==="alpha");
 if($("btnCitySortDist"))$("btnCitySortDist").classList.toggle("active",citySortMode==="dist");
 if($("citySortBar"))$("citySortBar").style.display=Object.keys(cityStats).length?"flex":"none";
 if($("cityQuickChips")){
   const sortedCities=Object.entries(cityStats).sort(([a,infoA],[b,infoB])=>{
     if(citySortMode==="dist" && refPt){
       const da=infoA.minDist;
       const db=infoB.minDist;
       if(da===null && db===null) return a.localeCompare(b,"pt-BR");
       if(da===null) return 1;
       if(db===null) return -1;
       if(Math.abs(da-db)>0.05) return da-db;
     }
     return a.localeCompare(b,"pt-BR");
   });
   if(!sortedCities.length){
     $("cityQuickChips").innerHTML="";
   } else {
     $("cityQuickChips").innerHTML=`<button type="button" class="city-chip ${!activeCityChip?"active":""}" data-city-chip="">Todas cidades (${stops.length})</button>`+
       sortedCities.map(([c,info])=>{
         const distLabel=(citySortMode==="dist" && info.minDist!==null)?` · ${info.minDist.toFixed(1)} km`:"";
         return `<button type="button" class="city-chip ${activeCityChip.toLowerCase()===c.toLowerCase()?"active":""}" data-city-chip="${esc(c)}">${esc(c)} (${info.count}${distLabel})</button>`;
       }).join("");
   }
 }
 const q=($("filterText")?.value||"").trim().toLowerCase();
 const cityFilter=activeCityChip.trim().toLowerCase();
 const filtered=stops.map((s,i)=>({s,i})).filter(({s})=>(activeStatusFilter==="all"||(s.status||"pending")===activeStatusFilter)&&(!cityFilter||String(s.city||"").trim().toLowerCase()===cityFilter)&&(!q||[displayName(s),s.desc,s.contactName,s.interest,s.note,s.city,s.state,s.address,s.cnpj].some(v=>(v||"").toLowerCase().includes(q))));
 const shown=sortByProximity(filtered,refPt);
 if(!state.distKm && !state.timeMin && refPt && shown.length){
   const dists=shown.map(({s})=>haversineKm(refPt.lat,refPt.lon,s.lat,s.lon)).filter(d=>d!==null);
   if(dists.length){
     const maxKm=Math.max(...dists);
     const estMin=Math.max(1,Math.round((maxKm*1.25/42)*60));
     if($("statDist"))$("statDist").textContent=`até ${maxKm.toFixed(1)} km`;
     if($("statTime"))$("statTime").textContent=`~${estMin} min`;
   }
 }
 const card=({s},idx)=>{
   const name=displayName(s);
   const stLabel=s.status==="visited"?"Visitado":s.status==="return"?"Retornar":"Pendente";
   const distKm=refPt?haversineKm(refPt.lat,refPt.lon,s.lat,s.lon):null;
   const radiusText=distKm!==null?`${distKm.toFixed(1)} km (raio)`:"";
   const distTag=radiusText?` • Raio: ${radiusText}`:"";
   const meta=[s.address,s.city,s.state,s.desc].filter(Boolean).join(" • ");
   return `<article class="frosted stop-card ${s.status==="visited"?"visited":s.status==="return"?"return-later":""}">
 <div class="stop-head"><div class="stop-num">${idx+1}</div><div class="stop-info" data-action="gmaps" data-id="${s.id}" title="Clique para abrir direto no Google Maps"><div class="stop-name-row"><span class="stop-eyebrow">EMPRESA</span><span class="stop-status-pill">${esc(stLabel)}</span>${radiusText?`<span class="stop-dist-pill">${esc(radiusText)}</span>`:""}</div><div class="stop-name">${esc(name)}</div><div class="stop-desc">${meta?esc(meta)+" • ":""}${Number(s.lat).toFixed(5)}, ${Number(s.lon).toFixed(5)}${distTag}${s.visitedAt?" • Visita: "+esc(s.visitedAt):""}</div></div></div>
 <div class="visit-grid"><input placeholder="Contato / responsável" value="${esc(s.contactName)}" data-field="contactName" data-id="${s.id}"/><input placeholder="Telefone / WhatsApp" value="${esc(s.phone)}" data-field="phone" data-id="${s.id}"/><select data-field="interest" data-id="${s.id}"><option value="">Interesse / foco...</option>${["Display Balcão","Programa Vínculo (54 kits)","Display + Vínculo","Retornar depois","Sem interesse"].map(v=>`<option ${s.interest===v?"selected":""}>${v}</option>`).join("")}</select></div>
 <input placeholder="Anotação da visita / próximo passo..." value="${esc(s.note)}" data-field="note" data-id="${s.id}"/>
 <div class="stop-actions"><a class="btn btn-maps" href="${mapsUrl(s)}" target="_blank" rel="noopener">Maps</a><a class="btn btn-waze" href="https://waze.com/ul?ll=${s.lat},${s.lon}&navigate=yes" target="_blank" rel="noopener">Waze</a><button class="btn btn-secondary" data-action="status" data-id="${s.id}">${s.status==="visited"?"Visitado":s.status==="return"?"Retornar":"Marcar feito"}</button><button class="btn btn-secondary" data-action="edit" data-id="${s.id}">Editar empresa</button></div></article>`;
 };
 if($("stopsList")){
   if(groupByCity){
    const groups=shown.reduce((a,x)=>{
      const key=String(x.s.city||"").trim()||"Cidade não informada";
      (a[key]??=[]).push(x);
      return a;
    },{});
    const getCityMinDist=(items)=>{
      if(!refPt) return null;
      let best=null;
      for(const x of items){
        const d=haversineKm(refPt.lat,refPt.lon,x.s.lat,x.s.lon);
        if(d!==null && (best===null || d<best)) best=d;
      }
      return best;
    };
    const sortedEntries=Object.entries(groups).sort(([a,itemsA],[b,itemsB])=>{
      if(a==="Cidade não informada") return 1;
      if(b==="Cidade não informada") return -1;
      if(citySortMode==="dist" && refPt){
        const da=getCityMinDist(itemsA);
        const db=getCityMinDist(itemsB);
        if(da===null && db===null) return a.localeCompare(b,"pt-BR");
        if(da===null) return 1;
        if(db===null) return -1;
        if(Math.abs(da-db)>0.05) return da-db;
      }
      return a.localeCompare(b,"pt-BR");
    });
    if(sortedEntries.length && (!openCityAccordion || !groups[openCityAccordion])){
      openCityAccordion=sortedEntries[0][0];
    }
    $("stopsList").innerHTML=sortedEntries.map(([city,items])=>{
      const isOpen=openCityAccordion===city;
      const minD=getCityMinDist(items);
      const distBadge=(citySortMode==="dist" && minD!==null)?` · a partir de ${minD.toFixed(1)} km (raio)`:"";
      return `<section class="city-group ${isOpen?"open":""}" data-city-group="${esc(city)}"><button type="button" class="city-heading city-accordion-btn" data-city-toggle="${esc(city)}" aria-expanded="${isOpen?"true":"false"}"><span>${esc(city)} · ${items.length} registro(s)${esc(distBadge)}</span><span class="city-accordion-icon">${isOpen?"−":"+"}</span></button><div class="city-accordion-body" ${isOpen?"":"hidden"}>${items.map(card).join("")}</div></section>`;
    }).join("")||empty();
   } else $("stopsList").innerHTML=shown.map(card).join("")||empty();
 }
 showStops(stops);
 if($("summaryPanel")?.classList.contains("open")&&$("summaryText"))$("summaryText").value=makeSummary(stops);
}
function empty(){return `<div class="frosted empty-state"><strong>Nenhuma parada exibida</strong><p style="margin-top:6px">Importe KML/KMZ ou cadastre uma empresa / visita manualmente.</p></div>`;}
function openCompany(stop=null){
 editingId=stop?.id||null;pickedCoords=stop?{lat:stop.lat,lon:stop.lon}:null;
 companyForm?.reset();if($("companyId"))$("companyId").value=stop?.id||"";
 if($("companyFields"))renderCompanyFields($("companyFields"),stop||{});
 if($("companyModalTitle"))$("companyModalTitle").textContent=stop?"Editar empresa":"Cadastrar empresa / visita";
 companyModal?.classList.add("open");document.body.style.overflow="hidden";
}
function closeCompany(){companyModal?.classList.remove("open");document.body.style.overflow="";}
function getFullAddress(d){return [d.street,d.number,d.complement,d.district,d.city,d.state,d.zip,d.country].filter(Boolean).join(", ");}
async function saveCompany(ev){
 ev.preventDefault();const d=readCompanyForm(companyForm);
 if(!d.name){status("O campo Nome da empresa é obrigatório.");$("f_name")?.focus();return;}
 const address=getFullAddress(d);
 let coords=pickedCoords;
 if(!coords&&address){status("Localizando endereço...");try{coords=await geocodeAddress(address);}catch(e){status(e.message);return;}}
 if(!coords){status("Informe um endereço localizável ou escolha o ponto no mapa.");return;}
 const old=state.stops.find(s=>s.id===editingId)||{};
 const record=normalizeStop({...old,...d,name:d.name,id:editingId||crypto.randomUUID(),address,lat:coords.lat,lon:coords.lon,status:old.status||"pending",
  desc:old.desc||"Cadastro manual",visitedAt:old.visitedAt||"",origin:d.origin||state.originTag||"Visita de Campo"});
 const idx=state.stops.findIndex(s=>s.id===record.id);if(idx>=0)state.stops[idx]=record;else state.stops.push(record);
 closeCompany();status(`Empresa "${record.name}" salva.`);render();
}
async function importKml(file){
 status("Lendo arquivo KML/KMZ e separando por município...");
 const parsed=await parseKmlOrKmzFile(file);
 if(!parsed.length)throw new Error("Nenhum ponto com coordenadas válido encontrado.");
 let added=0,skipped=0;
 for(const item of parsed){
   if(isDuplicateStop(state.stops,item)){skipped++;continue;}
   state.stops.push(item);
   added++;
 }
 state.distKm=null;state.timeMin=null;
 const cityCount=new Set(state.stops.map(s=>String(s.city||"").trim()||"Cidade não informada")).size;
 status(`${added} novo(s) ponto(s) adicionado(s)${skipped?`, ${skipped} duplicado(s) ignorado(s)`:""} • ${cityCount} município(s) na base. Atualizando mapa...`);
 persist();
 render();
 setTimeout(()=>{window.location.reload();},180);
}
$("fileInput")?.addEventListener("change",async e=>{const f=e.target.files[0];if(f)try{await importKml(f);}catch(err){status("Erro na importação: "+err.message);}e.target.value="";});
$("btnOpenGoogleEarth")?.addEventListener("click",openGoogleEarth);
$("btnOptimize")?.addEventListener("click",async()=>{
 if(state.stops.length<2)return;$("btnOptimize").disabled=true;status("Otimizando pela rede viária...");
 try{const result=await optimizeStops(state.stops,userLocation);state.stops=result.stops;state.distKm=result.distKm;state.timeMin=result.timeMin;drawRoute(result.geometry);status("Rota otimizada pela malha viária.");}
 catch(err){state.stops=nearestNeighbor(state.stops,userLocation);state.distKm=null;state.timeMin=null;status("OSRM indisponível; sequência aproximada por proximidade. "+err.message);}
 finally{if($("btnOptimize"))$("btnOptimize").disabled=false;render();}
});
$("btnStartGps")?.addEventListener("click",()=>{if(!navigator.geolocation){status("GPS não disponível.");return;}status("Obtendo GPS e ordenando do mais próximo...");navigator.geolocation.getCurrentPosition(p=>{userLocation={lat:p.coords.latitude,lon:p.coords.longitude};state.distKm=null;state.timeMin=null;status("GPS capturado: ordenando empresas da mais próxima para a mais distante.");render();},()=>status("Não foi possível obter GPS. Verifique a permissão."),{enableHighAccuracy:true,timeout:15000});});
$("btnClear")?.addEventListener("click",()=>{if(!confirm("Limpar os pontos da rota? O cadastro local será removido desta lista."))return;state.stops=[];state.distKm=null;state.timeMin=null;render();status("Lista de rota limpa.");});
$("btnNewCompany")?.addEventListener("click",()=>openCompany());
$("btnManualVisit")?.addEventListener("click",()=>openCompany());
$("btnCloseModal")?.addEventListener("click",closeCompany);
companyForm?.addEventListener("submit",saveCompany);
$("btnPickMap")?.addEventListener("click",()=>{
 closeCompany();
 $("embeddedMapPanel")?.classList.add("open");
 $("mapPickHint")?.classList.add("visible");
 $("routeMap")?.classList.add("map-picking");
 $("embeddedMapPanel")?.scrollIntoView({behavior:"smooth",block:"center"});
 invalidateMap();
 chooseOnMap(({lat,lng})=>{
  $("mapPickHint")?.classList.remove("visible");
  $("routeMap")?.classList.remove("map-picking");
  openCompany();
  pickedCoords={lat,lon:lng};
  status("Localização selecionada. Complete os dados da empresa e salve.");
 });
});
$("btnCancelMapPick")?.addEventListener("click",()=>{
 cancelMapPick();
 $("mapPickHint")?.classList.remove("visible");
 $("routeMap")?.classList.remove("map-picking");
 openCompany();
 status("Seleção no mapa cancelada.");
});
$("btnGroupCity")?.addEventListener("click",()=>{groupByCity=!groupByCity;status(groupByCity?"Agrupado por cidade.":"Agrupamento por cidade desativado.");render();});
$("stopsList")?.addEventListener("input",e=>{const el=e.target;if(!el.dataset.id||!el.dataset.field)return;const s=state.stops.find(x=>x.id===el.dataset.id);if(s){s[el.dataset.field]=el.value;persist();}});
$("stopsList")?.addEventListener("change",e=>{const el=e.target;if(el.dataset.id&&el.dataset.field){const s=state.stops.find(x=>x.id===el.dataset.id);if(s){s[el.dataset.field]=el.value;persist();render();}}});
$("stopsList")?.addEventListener("click",e=>{
 const toggleBtn=e.target.closest("[data-city-toggle]");
 if(toggleBtn){
   const cityName=toggleBtn.dataset.cityToggle;
   openCityAccordion=(openCityAccordion===cityName)?null:cityName;
   render();
   return;
 }
 const b=e.target.closest("[data-action]");if(!b)return;const i=state.stops.findIndex(s=>s.id===b.dataset.id);if(i<0)return;const act=b.dataset.action;if(act==="status"){const s=state.stops[i];s.status=nextStatus(s.status);if(s.status==="visited")s.visitedAt=new Date().toLocaleString("pt-BR");else if(s.status==="pending")s.visitedAt="";render();}else if(act==="gmaps"){window.open(mapsUrl(state.stops[i]),"_blank","noopener");}else if(act==="focus"){$("embeddedMapPanel")?.classList.add("open");$("embeddedMapPanel")?.scrollIntoView({behavior:"smooth",block:"nearest"});focusStop(state.stops[i]);}else openCompany(state.stops[i]);});
$("btnCitySortAlpha")?.addEventListener("click",()=>{
 citySortMode="alpha";
 render();
});
$("btnCitySortDist")?.addEventListener("click",()=>{
 citySortMode="dist";
 if(!getReferencePoint() && navigator.geolocation){
   status("Obtendo GPS para ordenar municípios por distância...");
   navigator.geolocation.getCurrentPosition(p=>{userLocation={lat:p.coords.latitude,lon:p.coords.longitude};render();},()=>render(),{enableHighAccuracy:true,timeout:15000});
 } else {
   render();
 }
});
$("cityQuickChips")?.addEventListener("click",e=>{
 const btn=e.target.closest("[data-city-chip]");
 if(!btn)return;
 const chosen=btn.dataset.cityChip||"";
 activeCityChip=(activeCityChip===chosen && chosen!=="")?"":chosen;
 openCityAccordion=activeCityChip||null;
 render();
});
$("filterText")?.addEventListener("input",render);
document.querySelectorAll("#statusFilters .chip").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("#statusFilters .chip").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeStatusFilter=b.dataset.status;render();}));
if($("responsibleInput"))$("responsibleInput").value=state.responsible||"";
if($("originTagInput"))$("originTagInput").value=state.originTag||"Visita de Campo";
$("responsibleInput")?.addEventListener("input",e=>{state.responsible=e.target.value;persist();});
$("originTagInput")?.addEventListener("input",e=>{state.originTag=e.target.value;persist();});
$("btnExportAgendorCsv")?.addEventListener("click",()=>download(`agendor-empresas-visitas-${new Date().toISOString().slice(0,10)}.csv`,buildAgendorCsv(state.stops,state.responsible,state.originTag),"text/csv;charset=utf-8"));
$("btnToggleSummary")?.addEventListener("click",()=>{$("summaryPanel")?.classList.toggle("open");if($("summaryText"))$("summaryText").value=makeSummary(state.stops);});
$("btnCopySummary")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("summaryText")?.value||"");status("Resumo copiado.");}catch{ $("summaryText")?.select();document.execCommand("copy");status("Resumo selecionado para cópia.");}});
$("btnDownloadTxt")?.addEventListener("click",()=>download(`resumo-visitas-${new Date().toISOString().slice(0,10)}.txt`,makeSummary(state.stops),"text/plain;charset=utf-8"));
$("btnBackup")?.addEventListener("click",()=>download(`backup-supraverso-rotas-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(makeBackup(state),null,2),"application/json"));
$("restoreInput")?.addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const data=restoreBackup(JSON.parse(await f.text()));if(!confirm(`Restaurar backup com ${data.stops.length} registros? Os dados atuais serão substituídos.`))return;state=data;render();status("Backup restaurado.");}catch(err){status("Não foi possível restaurar: "+err.message);}e.target.value="";});
document.querySelectorAll("[data-theme-choice]").forEach(b=>b.addEventListener("click",()=>{document.documentElement.dataset.theme=b.dataset.themeChoice;localStorage.setItem("supraverso_rotas_theme",b.dataset.themeChoice);document.querySelectorAll("[data-theme-choice]").forEach(x=>x.classList.toggle("active",x===b));}));
document.documentElement.dataset.theme=localStorage.getItem("supraverso_rotas_theme")||"dark";
try{initMap();}catch(e){status(e.message);}
if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();invalidateMap();

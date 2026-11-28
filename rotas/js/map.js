
let map, cluster, routeLine, pickHandler;
export function initMap(onPick){
  if(!window.L) throw new Error("Biblioteca de mapa não carregada. Verifique a conexão.");
  map=L.map("routeMap").setView([-27.5,-48.5],8);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
  cluster=L.markerClusterGroup({showCoverageOnHover:false,spiderfyOnMaxZoom:true,disableClusteringAtZoom:15});
  map.addLayer(cluster);
  map.on("click",e=>{if(pickHandler){pickHandler(e.latlng);pickHandler=null;}});
  pickHandler=null;
  window.addEventListener("resize",()=>setTimeout(()=>map.invalidateSize(),100));
  return map;
}
export function showStops(stops){
  if(!map) return;
  cluster.clearLayers();
  const bounds=[];
  stops.forEach((s,i)=>{
    if(!Number.isFinite(+s.lat)||!Number.isFinite(+s.lon)||(!s.lat&&!s.lon))return;
    const marker=L.marker([s.lat,s.lon]);
    marker.bindPopup(`<strong>${escapeHtml(s.name)}</strong><br>${escapeHtml(s.address||s.city||"")}`);
    marker.addTo(cluster); bounds.push([s.lat,s.lon]);
  });
  if(routeLine){map.removeLayer(routeLine);routeLine=null;}
  if(bounds.length){map.fitBounds(bounds,{padding:[28,28],maxZoom:14});}
}
export function drawRoute(coords){
  if(routeLine)map.removeLayer(routeLine);
  if(coords?.length>1){routeLine=L.polyline(coords,{color:"#0ea5e9",weight:4,opacity:.8}).addTo(map);}
}
export function chooseOnMap(callback){
  pickHandler=callback;
  alert("Clique no mapa para definir a localização da empresa.");
}
export function invalidateMap(){setTimeout(()=>map?.invalidateSize(),150);}
function escapeHtml(v){return String(v||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}

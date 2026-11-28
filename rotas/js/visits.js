
export function nextStatus(status){return ({pending:"visited",visited:"return",return:"pending"})[status||"pending"];}
export function makeSummary(stops){
  const lines=[`RELATÓRIO DE VISITAS — SUPRAVERSO ROTAS`,`Data: ${new Date().toLocaleString("pt-BR")}`,
  `Total: ${stops.length} | Visitados: ${stops.filter(s=>s.status==="visited").length}`, "----------------------------------------"];
  stops.forEach((s,i)=>{lines.push(`${i+1}. ${s.name} [${(s.status||"pending").toUpperCase()}]`);
    if(s.contactName)lines.push(`   Contato: ${s.contactName}${s.phone?" ("+s.phone+")":""}`);
    if(s.interest)lines.push(`   Interesse: ${s.interest}`);if(s.note)lines.push(`   Anotação: ${s.note}`);
    if(s.address)lines.push(`   Endereço: ${s.address}`);lines.push(`   GPS: ${s.lat}, ${s.lon}`);});
  return lines.join("\n");
}
export function dashboard(stops){
 return [{label:"Empresas cadastradas",value:stops.length},{label:"Visitadas",value:stops.filter(s=>s.status==="visited").length},
 {label:"Pendentes",value:stops.filter(s=>(s.status||"pending")==="pending").length},{label:"Retornar",value:stops.filter(s=>s.status==="return").length}];
}

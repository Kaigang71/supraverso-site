export const STORAGE_KEY = "supraverso_rotas_v3";
const BACKUP_VERSION = 1;
const emptyState = () => ({stops:[], companies:[], distKm:null, timeMin:null, responsible:"", originTag:"Visita de Campo", updatedAt:new Date().toISOString()});
export function loadState(){
  try {
    const old = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    const state = old && typeof old === "object" ? {...emptyState(), ...old} : emptyState();
    state.stops = Array.isArray(state.stops) ? state.stops.map(normalizeStop) : [];
    state.companies = Array.isArray(state.companies) ? state.companies : [];
    return state;
  } catch { return emptyState(); }
}
export function normalizeStop(s){
  const cleanName = String(s?.name ?? "").trim() || "Ponto sem nome";
  const cleanPhone = String(s?.phone ?? "").trim();
  const cleanMobile = String(s?.mobile ?? s?.phone ?? "").trim();
  const cleanCity = String(s?.city ?? "").trim();
  const cleanState = String(s?.state ?? "").trim().toUpperCase();
  const cleanZip = String(s?.zip ?? "").trim();
  return {id:s?.id || crypto.randomUUID(), name:cleanName, desc:s?.desc||"", contactName:s?.contactName||"",
    phone:cleanPhone, interest:s?.interest||"", note:s?.note||"", visitedAt:s?.visitedAt||"", status:s?.status||"pending",
    lat:Number(s?.lat)||0, lon:Number(s?.lon)||0, address:s?.address||"", cnpj:s?.cnpj||"", legalName:s?.legalName||"",
    category:s?.category||"", origin:s?.origin||"", sector:s?.sector||"", email:s?.email||"", website:s?.website||"",
    zip:cleanZip, country:s?.country||"Brasil", state:cleanState, city:cleanCity, district:s?.district||"",
    street:s?.street||"", number:s?.number||"", complement:s?.complement||"", product:s?.product||s?.interest||"",
    facebook:s?.facebook||"", twitter:s?.twitter||"", linkedin:s?.linkedin||"", skype:s?.skype||"", instagram:s?.instagram||"",
    ranking:s?.ranking??1, fax:s?.fax||"", extension:s?.extension||"", landline:s?.landline||"", mobile:cleanMobile};
}
export function saveState(state){
  state.updatedAt = new Date().toISOString();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true; } catch { return false; }
}
export function makeBackup(state){
  return {app:"Supraverso Rotas", backupVersion:BACKUP_VERSION, createdAt:new Date().toISOString(), state};
}
export function restoreBackup(data){
  if(!data || data.app!=="Supraverso Rotas" || !data.state || !Array.isArray(data.state.stops)) throw new Error("Arquivo de backup inválido.");
  return {...emptyState(),...data.state,stops:data.state.stops.map(normalizeStop),companies:Array.isArray(data.state.companies)?data.state.companies:[]};
}

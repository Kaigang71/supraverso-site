export const STORAGE_KEY = "supraverso_rotas_v4";
const BACKUP_VERSION = 2;

const emptyState = () => ({
  stops: [],
  companies: [],
  cityRoutes: {}, // { [cityKey]: { distKm, timeMin, geometry, updatedAt } }
  openCities: [],
  activeCity: "",
  responsible: "",
  originTag: "Visita de Campo",
  updatedAt: new Date().toISOString()
});

export function cleanCnpj(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits.length === 14 ? digits : digits;
}

export function formatCnpj(value) {
  const d = String(value ?? "").replace(/\D/g, "");
  if (d.length !== 14) return String(value ?? "").trim();
  return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function cityLabel(stop) {
  const c = String(stop?.city ?? "").trim();
  const uf = String(stop?.state ?? "").trim().toUpperCase();
  if (c && uf) return `${c} - ${uf}`;
  if (c) return c;
  return "Município não identificado";
}

export function cityKey(stop) {
  return normalizeText(cityLabel(stop)) || "municipio-nao-identificado";
}

export function haversineMeters(lat1, lon1, lat2, lon2) {
  if (![lat1, lon1, lat2, lon2].every(Number.isFinite)) return Infinity;
  const R = 6371000;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function isDuplicateStop(existing, candidate) {
  if (!existing || !candidate) return false;
  if (existing.id && candidate.id && existing.id === candidate.id) return false;

  // 1. Chave forte: CNPJ de 14 dígitos idêntico
  const cnpjA = cleanCnpj(existing.cnpj);
  const cnpjB = cleanCnpj(candidate.cnpj);
  if (cnpjA.length === 14 && cnpjB.length === 14) {
    return cnpjA === cnpjB;
  }

  // 2. Nome normalizado + proximidade geográfica (<= 45m) ou mesmo endereço/cidade
  const nameA = normalizeText(existing.name);
  const nameB = normalizeText(candidate.name);
  if (!nameA || !nameB) return false;

  const sameName = nameA === nameB;
  if (!sameName) return false;

  const dist = haversineMeters(existing.lat, existing.lon, candidate.lat, candidate.lon);
  if (dist <= 45) return true;

  const addrA = normalizeText(existing.address);
  const addrB = normalizeText(candidate.address);
  if (addrA && addrB && addrA === addrB) return true;

  const cityA = normalizeText(existing.city);
  const cityB = normalizeText(candidate.city);
  if (cityA && cityB && cityA === cityB && dist <= 120) return true;

  return false;
}

export function mergeStopData(base, incoming) {
  const merged = { ...base };
  const fillIfEmpty = [
    "cnpj", "legalName", "category", "sector", "email", "phone", "landline",
    "mobile", "website", "zip", "state", "city", "district", "street",
    "number", "complement", "address", "desc", "contactName", "interest", "note"
  ];
  for (const key of fillIfEmpty) {
    if (!String(merged[key] || "").trim() && String(incoming[key] || "").trim()) {
      merged[key] = incoming[key];
    }
  }
  return normalizeStop(merged);
}

export function deduplicateAndMerge(currentStops, incomingStops) {
  const result = currentStops.map(normalizeStop);
  let added = 0;
  let mergedCount = 0;
  let skipped = 0;

  for (const raw of incomingStops) {
    const item = normalizeStop(raw);
    const matchIdx = result.findIndex(ex => isDuplicateStop(ex, item));
    if (matchIdx >= 0) {
      const before = JSON.stringify(result[matchIdx]);
      result[matchIdx] = mergeStopData(result[matchIdx], item);
      const after = JSON.stringify(result[matchIdx]);
      if (before !== after) mergedCount++;
      else skipped++;
    } else {
      result.push(item);
      added++;
    }
  }

  return { stops: result, added, mergedCount, skipped };
}

export function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    const state = raw && typeof raw === "object" ? { ...emptyState(), ...raw } : emptyState();
    state.stops = Array.isArray(state.stops) ? state.stops.map(normalizeStop) : [];
    state.companies = Array.isArray(state.companies) ? state.companies : [];
    state.cityRoutes = state.cityRoutes && typeof state.cityRoutes === "object" ? state.cityRoutes : {};
    state.openCities = Array.isArray(state.openCities) ? state.openCities : [];
    return state;
  } catch {
    return emptyState();
  }
}

export function normalizeStop(s) {
  const cleanName = String(s?.name ?? "").trim() || "Ponto sem nome";
  const cleanPhone = String(s?.phone ?? "").trim();
  const cleanMobile = String(s?.mobile ?? s?.phone ?? "").trim();
  const rawCnpj = cleanCnpj(s?.cnpj || "");
  return {
    id: s?.id || crypto.randomUUID(),
    name: cleanName,
    desc: s?.desc || "",
    contactName: s?.contactName || "",
    phone: cleanPhone,
    interest: s?.interest || "",
    note: s?.note || "",
    visitedAt: s?.visitedAt || "",
    status: s?.status || "pending",
    lat: Number(s?.lat) || 0,
    lon: Number(s?.lon) || 0,
    address: s?.address || "",
    cnpj: rawCnpj ? formatCnpj(rawCnpj) : "",
    legalName: s?.legalName || "",
    category: s?.category || "",
    origin: s?.origin || "",
    sector: s?.sector || "",
    email: s?.email || "",
    website: s?.website || "",
    zip: s?.zip || "",
    country: s?.country || "Brasil",
    state: String(s?.state || "").trim().toUpperCase(),
    city: String(s?.city || "").trim(),
    district: s?.district || "",
    street: s?.street || "",
    number: s?.number || "",
    complement: s?.complement || "",
    product: s?.product || s?.interest || "",
    facebook: s?.facebook || "",
    twitter: s?.twitter || "",
    linkedin: s?.linkedin || "",
    skype: s?.skype || "",
    instagram: s?.instagram || "",
    ranking: s?.ranking ?? 1,
    fax: s?.fax || "",
    extension: s?.extension || "",
    landline: s?.landline || "",
    mobile: cleanMobile
  };
}

export function saveState(state) {
  state.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function makeBackup(state) {
  return {
    app: "Supraverso Rotas",
    backupVersion: BACKUP_VERSION,
    createdAt: new Date().toISOString(),
    state
  };
}

export function restoreBackup(data) {
  if (!data || data.app !== "Supraverso Rotas" || !data.state || !Array.isArray(data.state.stops)) {
    throw new Error("Arquivo de backup JSON inválido.");
  }
  return {
    ...emptyState(),
    ...data.state,
    stops: data.state.stops.map(normalizeStop),
    companies: Array.isArray(data.state.companies) ? data.state.companies : [],
    cityRoutes: data.state.cityRoutes && typeof data.state.cityRoutes === "object" ? data.state.cityRoutes : {},
    openCities: Array.isArray(data.state.openCities) ? data.state.openCities : []
  };
}

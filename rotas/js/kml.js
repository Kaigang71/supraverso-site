import { normalizeStop, cleanCnpj, haversineMeters } from "./storage.js";

const REGIONAL_ANCHORS = [
  { city: "Imbituba", state: "SC", lat: -28.2400, lon: -48.6703, maxKm: 18 },
  { city: "Garopaba", state: "SC", lat: -28.0186, lon: -48.6164, maxKm: 16 },
  { city: "Paulo Lopes", state: "SC", lat: -27.9647, lon: -48.7114, maxKm: 16 },
  { city: "Imaruí", state: "SC", lat: -28.3436, lon: -48.8211, maxKm: 18 },
  { city: "Laguna", state: "SC", lat: -28.4825, lon: -48.7808, maxKm: 18 },
  { city: "Jaguaruna", state: "SC", lat: -28.6131, lon: -49.0258, maxKm: 18 },
  { city: "Tubarão", state: "SC", lat: -28.4667, lon: -49.0069, maxKm: 16 },
  { city: "Capivari de Baixo", state: "SC", lat: -28.4453, lon: -48.9589, maxKm: 12 },
  { city: "Gravatal", state: "SC", lat: -28.3322, lon: -49.0358, maxKm: 14 },
  { city: "Braço do Norte", state: "SC", lat: -28.2756, lon: -49.1642, maxKm: 15 },
  { city: "Morro da Fumaça", state: "SC", lat: -28.6531, lon: -49.2108, maxKm: 12 },
  { city: "Criciúma", state: "SC", lat: -28.6775, lon: -49.3697, maxKm: 16 },
  { city: "Içara", state: "SC", lat: -28.7133, lon: -49.2983, maxKm: 13 },
  { city: "Urussanga", state: "SC", lat: -28.5186, lon: -49.3214, maxKm: 14 },
  { city: "Cocal do Sul", state: "SC", lat: -28.5989, lon: -49.3247, maxKm: 11 },
  { city: "Araranguá", state: "SC", lat: -28.9358, lon: -49.4900, maxKm: 18 },
  { city: "Balneário Rincão", state: "SC", lat: -28.8342, lon: -49.2336, maxKm: 13 },
  { city: "Palhoça", state: "SC", lat: -27.6456, lon: -48.6678, maxKm: 16 },
  { city: "São José", state: "SC", lat: -27.6136, lon: -48.6364, maxKm: 14 },
  { city: "Florianópolis", state: "SC", lat: -27.5954, lon: -48.5480, maxKm: 24 }
];

function inferCityFromCoords(lat, lon) {
  let best = null;
  let bestKm = Infinity;
  for (const a of REGIONAL_ANCHORS) {
    const km = haversineMeters(lat, lon, a.lat, a.lon) / 1000;
    if (km <= a.maxKm && km < bestKm) {
      best = a;
      bestKm = km;
    }
  }
  return best ? { city: best.city, state: best.state, inferred: true } : { city: "", state: "", inferred: false };
}

function getAllTextByLocalName(parent, localName) {
  const out = [];
  const walk = node => {
    for (const child of node.childNodes || []) {
      if (child.nodeType === 1) {
        const name = (child.localName || child.nodeName || "").split(":").pop();
        if (name.toLowerCase() === localName.toLowerCase()) {
          const txt = (child.textContent || "").trim();
          if (txt) out.push(txt);
        }
        walk(child);
      }
    }
  };
  walk(parent);
  return out;
}

function cleanDescription(rawDesc) {
  if (!rawDesc) return "";
  if (/window\.location\.href|google\.com\/earth\/rpc\/entity|<script/i.test(rawDesc)) {
    return "";
  }
  const stripped = rawDesc.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (/^https?:\/\/www\.google\.com\/earth\/rpc\/entity/i.test(stripped)) {
    return "";
  }
  return stripped;
}

function extractPlacepageCoords(rawDesc, ext) {
  const candidates = [rawDesc || "", ext?.placepageuri || ext?.placepageUri || ""];
  for (const src of candidates) {
    const mLat = src.match(/[?&]lat=(-?\d+(?:\.\d+)?)/i);
    const mLng = src.match(/[?&](?:lng|lon)=(-?\d+(?:\.\d+)?)/i);
    if (mLat && mLng) {
      return { lat: Number(mLat[1]), lon: Number(mLng[1]) };
    }
  }
  return null;
}

export function parseBrazilianAddress(rawAddress) {
  const addr = String(rawAddress || "").replace(/\s+/g, " ").trim();
  const out = {
    address: addr,
    street: "",
    number: "",
    district: "",
    city: "",
    state: "",
    zip: ""
  };
  if (!addr) return out;

  const cepMatch = addr.match(/(\d{5})-?(\d{3})/);
  if (cepMatch) {
    out.zip = `${cepMatch[1]}-${cepMatch[2]}`;
  }

  const withoutCep = addr.replace(/,?\s*\d{5}-?\d{3}\s*$/, "").trim();
  const parts = withoutCep.split(",").map(p => p.trim()).filter(Boolean);

  for (let i = parts.length - 1; i >= 0; i--) {
    const cityUf = parts[i].match(/^(.+?)\s+[-–—]\s+([A-Z]{2})(?:\s*,\s*Brasil)?$/i);
    if (cityUf) {
      out.city = cityUf[1].trim();
      out.state = cityUf[2].toUpperCase();
      parts.splice(i, 1);
      break;
    }
  }

  if (!out.city) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const slashUf = parts[i].match(/^(.+?)\s*\/\s*([A-Z]{2})$/i);
      if (slashUf) {
        out.city = slashUf[1].trim();
        out.state = slashUf[2].toUpperCase();
        parts.splice(i, 1);
        break;
      }
    }
  }

  if (!out.city && withoutCep) {
    const fallbackCityUf = withoutCep.match(/([A-Za-zÀ-ÿ\s']+?)\s*[-–—\/]\s*([A-Z]{2})/);
    if (fallbackCityUf) {
      out.city = fallbackCityUf[1].replace(/^.*?[-–—]\s*/, "").trim();
      out.state = fallbackCityUf[2].toUpperCase();
    }
  }

  if (parts.length >= 1) out.street = parts[0];
  if (parts.length >= 2) {
    const numDistrict = parts[1].match(/^([\w\d\/\-]+)\s+[-–—]\s+(.+)$/);
    if (numDistrict) {
      out.number = numDistrict[1].trim();
      out.district = numDistrict[2].trim();
    } else if (/^\d+[\w\-]*$/.test(parts[1])) {
      out.number = parts[1];
    } else {
      out.district = parts[1];
    }
  }
  if (parts.length >= 3 && !out.district) {
    out.district = parts.slice(2).join(", ");
  }

  return out;
}

export function parseKmlString(text, defaultOrigin = "Visita de Campo") {
  const doc = new DOMParser().parseFromString(text, "text/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("Arquivo KML inválido ou corrompido.");
  }

  const allPlacemarks = [...doc.getElementsByTagName("Placemark")];
  const parsed = [];

  for (const pm of allPlacemarks) {
    const coordsList = getAllTextByLocalName(pm, "coordinates");
    if (!coordsList.length) continue;

    const firstTuple = coordsList[0].trim().split(/[\s;]+/)[0].split(",");
    const lon = Number(firstTuple[0]);
    const lat = Number(firstTuple[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || (!lat && !lon)) continue;

    const names = getAllTextByLocalName(pm, "name");
    const addresses = getAllTextByLocalName(pm, "address");
    const snippets = getAllTextByLocalName(pm, "snippet");
    const phones = getAllTextByLocalName(pm, "phoneNumber");
    const descriptions = getAllTextByLocalName(pm, "description");

    const rawName = names[0] || "Ponto sem nome";
    const rawAddress = addresses[0] || snippets[0] || "";
    const rawPhone = phones[0] || "";
    const rawDesc = descriptions[0] || "";
    const desc = cleanDescription(rawDesc);

    const ext = {};
    for (const dataEl of pm.getElementsByTagName("*")) {
      const tag = (dataEl.localName || dataEl.nodeName || "").toLowerCase();
      if (tag === "data") {
        const key = (dataEl.getAttribute("name") || "").toLowerCase().trim();
        const val = getAllTextByLocalName(dataEl, "value")[0] ?? (dataEl.textContent || "").trim();
        if (key && val) ext[key] = val;
      } else if (tag === "simpledata") {
        const key = (dataEl.getAttribute("name") || "").toLowerCase().trim();
        const val = (dataEl.textContent || "").trim();
        if (key && val) ext[key] = val;
      }
    }

    const addrParts = parseBrazilianAddress(rawAddress || ext.endereco || ext.address || ext.logradouro || "");
    let city = (ext.cidade || ext.city || ext.municipio || ext.município || addrParts.city || "").trim();
    let state = (ext.estado || ext.state || ext.uf || addrParts.state || "").trim().toUpperCase();

    if (!city) {
      const inferred = inferCityFromCoords(lat, lon);
      if (inferred.city) {
        city = inferred.city;
        state = state || inferred.state;
      }
    }

    const placeCoords = extractPlacepageCoords(rawDesc, ext);
    const cnpj = cleanCnpj(ext.cnpj || "");
    const phone = (rawPhone || ext.telefone || ext.whatsapp || ext.phone || "").trim();

    parsed.push(
      normalizeStop({
        name: rawName,
        cnpj,
        phone,
        mobile: phone,
        email: (ext.email || "").trim(),
        website: (ext.website || ext.site || "").trim(),
        sector: (ext.segmento || ext.setor || ext.categoria || "").trim(),
        desc,
        address: addrParts.address || rawAddress,
        street: addrParts.street,
        number: addrParts.number,
        district: addrParts.district,
        city,
        state: state || "SC",
        zip: addrParts.zip,
        lat,
        lon,
        placepageLat: placeCoords?.lat ?? null,
        placepageLon: placeCoords?.lon ?? null,
        origin: defaultOrigin,
        status: "pending"
      })
    );
  }

  if (!parsed.length) {
    throw new Error("Nenhum ponto com coordenadas válidas encontrado no arquivo.");
  }

  return parsed;
}

export async function parseKmlFile(file, defaultOrigin = "Visita de Campo") {
  let text = "";
  if (file.name.toLowerCase().endsWith(".kmz")) {
    if (!window.JSZip) throw new Error("Biblioteca JSZip não carregada.");
    const zip = await JSZip.loadAsync(file);
    const kmlName = Object.keys(zip.files).find(n => n.toLowerCase().endsWith(".kml"));
    if (!kmlName) throw new Error("Nenhum arquivo .KML encontrado dentro do .KMZ.");
    text = await zip.files[kmlName].async("string");
  } else {
    text = await file.text();
  }
  return parseKmlString(text, defaultOrigin);
}

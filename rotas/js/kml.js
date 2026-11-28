import { normalizeStop, cleanCnpj, normalizeText } from "./storage.js";

function getTagText(parent, tagName) {
  const el = parent.getElementsByTagName(tagName)[0];
  return el ? (el.textContent || "").trim() : "";
}

function cleanDescription(rawDesc) {
  if (!rawDesc) return "";
  // Remove scripts e redirects internos do Google Earth Pro
  if (/window\.location\.href|google\.com\/earth\/rpc\/entity|<script/i.test(rawDesc)) {
    return "";
  }
  const stripped = rawDesc.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (/^https?:\/\/www\.google\.com\/earth\/rpc\/entity/i.test(stripped)) {
    return "";
  }
  return stripped;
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

  const cepMatch = addr.match(/\b(\d{5}-?\d{3})\b/);
  if (cepMatch) {
    out.zip = cepMatch[1];
  }

  // Exemplos do KML:
  // "Jaguaruna - SC, 88715-000"
  // "Av. Celeste Reco, 970 - Jussara, Morro da Fumaça - SC, 88830-000"
  // "Av. Jorge Elias de Lucca, 677 - Nossa Sra. da Salete, Criciúma - SC, 88813-390"
  const withoutCep = addr.replace(/,?\s*\d{5}-?\d{3}\s*$/, "").trim();
  const parts = withoutCep.split(",").map(p => p.trim()).filter(Boolean);

  // Procura segmento final com "Cidade - UF"
  for (let i = parts.length - 1; i >= 0; i--) {
    const cityUf = parts[i].match(/^(.+?)\s+-\s+([A-Z]{2})$/i);
    if (cityUf) {
      out.city = cityUf[1].trim();
      out.state = cityUf[2].toUpperCase();
      parts.splice(i, 1);
      break;
    }
  }

  if (parts.length >= 1) {
    out.street = parts[0];
  }
  if (parts.length >= 2) {
    // Ex: "970 - Jussara" ou "677 - Nossa Sra. da Salete"
    const numDistrict = parts[1].match(/^([\w\d\/\-]+)\s+-\s+(.+)$/);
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

  const doc = new DOMParser().parseFromString(text, "text/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("Arquivo KML inválido ou corrompido.");
  }

  const placemarks = [...doc.getElementsByTagName("Placemark")];
  const parsed = [];

  for (const pm of placemarks) {
    const coordsEl = pm.getElementsByTagName("coordinates")[0];
    if (!coordsEl) continue;

    const firstTuple = coordsEl.textContent.trim().split(/\s+/)[0].split(",");
    const lon = Number(firstTuple[0]);
    const lat = Number(firstTuple[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || (!lat && !lon)) continue;

    const rawName = getTagText(pm, "name") || "Ponto sem nome";
    const rawAddress = getTagText(pm, "address") || getTagText(pm, "snippet");
    const rawPhone = getTagText(pm, "phoneNumber");
    const desc = cleanDescription(getTagText(pm, "description"));

    // Tenta ler ExtendedData se existir (cnpj, telefone, cidade, etc.)
    const ext = {};
    for (const dataEl of pm.getElementsByTagName("Data")) {
      const key = (dataEl.getAttribute("name") || "").toLowerCase();
      const val = getTagText(dataEl, "value");
      if (key && val) ext[key] = val;
    }

    const addrParts = parseBrazilianAddress(rawAddress || ext.endereco || ext.address || "");
    const city = (ext.cidade || ext.city || addrParts.city || "").trim();
    const state = (ext.estado || ext.state || addrParts.state || "").trim().toUpperCase();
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
        sector: (ext.segmento || ext.setor || "").trim(),
        desc,
        address: addrParts.address,
        street: addrParts.street,
        number: addrParts.number,
        district: addrParts.district,
        city,
        state,
        zip: addrParts.zip,
        lat,
        lon,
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

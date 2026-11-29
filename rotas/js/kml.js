import { normalizeStop } from "./storage.js";

/**
 * Extrai município, UF e CEP a partir de <address> ou <snippet>.
 * Ancora de trás para a esquerda (ex.: "Jaguaruna - SC, 88715-000" -> { city: "Jaguaruna", state: "SC", zip: "88715-000" }).
 */
function cityAfterFirstCommaLeft(prefixBeforeUf) {
  const cleanPrefix = String(prefixBeforeUf || "").trim();
  if (!cleanPrefix) return "";
  const lastCommaIdx = cleanPrefix.lastIndexOf(",");
  if (lastCommaIdx !== -1) {
    return cleanPrefix.slice(lastCommaIdx + 1).trim();
  }
  const lastDashIdx = cleanPrefix.lastIndexOf("-");
  if (lastDashIdx !== -1) {
    return cleanPrefix.slice(lastDashIdx + 1).trim();
  }
  return cleanPrefix;
}

export function parseAddressLocation(rawText) {
  const txt = String(rawText || "").replace(/\s+/g, " ").trim();
  if (!txt) return { city: "", state: "", zip: "" };

  // Padrão de trás para frente: "... , <Município> - <UF>, <CEP>" ou "... - <Município> - <UF>, <CEP>"
  const rightAnchorMatch = txt.match(/^(.*?)\s*-\s*([A-Za-z]{2}),\s*(\d{5}-?\d{3})\s*$/);
  if (rightAnchorMatch) {
    return {
      city: cityAfterFirstCommaLeft(rightAnchorMatch[1]),
      state: rightAnchorMatch[2].toUpperCase(),
      zip: rightAnchorMatch[3].trim()
    };
  }

  // Fallback 1: "... , <Município> - <UF>" sem CEP no fim
  const cityUfDashMatch = txt.match(/^(.*?)\s*-\s*([A-Za-z]{2})\s*$/);
  if (cityUfDashMatch) {
    return {
      city: cityAfterFirstCommaLeft(cityUfDashMatch[1]),
      state: cityUfDashMatch[2].toUpperCase(),
      zip: ""
    };
  }

  // Fallback 2: busca "<...>, <Município> - <UF>" antes de vírgula/CEP/complemento
  const embeddedDashMatch = txt.match(/(.*?)\s*-\s*([A-Za-z]{2})(?:\s*,|\s+\d{5}-?\d{3}|$)/);
  if (embeddedDashMatch) {
    return {
      city: cityAfterFirstCommaLeft(embeddedDashMatch[1]),
      state: embeddedDashMatch[2].toUpperCase(),
      zip: (txt.match(/\b\d{5}-?\d{3}\b/)?.[0] || "")
    };
  }

  // Fallback 3: "<...>, <Município>, <UF>"
  const commaUfMatch = txt.match(/(.*?)\s*,\s*([A-Za-z]{2})(?:\s*,|\s+\d{5}-?\d{3}|$)/);
  if (commaUfMatch) {
    return {
      city: cityAfterFirstCommaLeft(commaUfMatch[1]),
      state: commaUfMatch[2].toUpperCase(),
      zip: (txt.match(/\b\d{5}-?\d{3}\b/)?.[0] || "")
    };
  }

  return {
    city: "",
    state: (txt.match(/\b([A-Za-z]{2})\b/)?.[1] || "").toUpperCase(),
    zip: (txt.match(/\b\d{5}-?\d{3}\b/)?.[0] || "")
  };
}

function normalizeKeyPart(val) {
  return String(val || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function cleanPhoneDigits(phone) {
  return String(phone || "").replace(/\D+/g, "");
}

export function isDuplicateStop(existingStops, candidate) {
  const candPhone = cleanPhoneDigits(candidate.phone || candidate.mobile);
  const candName = normalizeKeyPart(candidate.name);
  const candCity = normalizeKeyPart(candidate.city);
  const candLat = Number(candidate.lat);
  const candLon = Number(candidate.lon);

  return existingStops.some((s) => {
    const exPhone = cleanPhoneDigits(s.phone || s.mobile);
    const exName = normalizeKeyPart(s.name);
    const exCity = normalizeKeyPart(s.city);
    const exLat = Number(s.lat);
    const exLon = Number(s.lon);

    const sameCoord =
      Number.isFinite(candLat) && Number.isFinite(candLon) &&
      Number.isFinite(exLat) && Number.isFinite(exLon) &&
      Math.abs(candLat - exLat) < 0.00015 &&
      Math.abs(candLon - exLon) < 0.00015;

    if (candPhone && exPhone && candPhone === exPhone && (sameCoord || candName === exName)) {
      return true;
    }
    if (candName && exName && candName === exName && (sameCoord || (candCity && exCity && candCity === exCity))) {
      return true;
    }
    if (sameCoord && candName && exName && (candName.includes(exName) || exName.includes(candName))) {
      return true;
    }
    return false;
  });
}

function extractFallbackCoordsFromDescription(descHtml) {
  if (!descHtml) return null;
  const m = descHtml.match(/[?&]lat=(-?\d+(?:\.\d+)?)&(?:amp;)?lng=(-?\d+(?:\.\d+)?)/i);
  if (!m) return null;
  const lat = Number(m[1]);
  const lon = Number(m[2]);
  return Number.isFinite(lat) && Number.isFinite(lon) ? { lat, lon } : null;
}

export async function parseKmlOrKmzFile(file) {
  let xmlText = "";
  if (file.name.toLowerCase().endsWith(".kmz")) {
    if (!window.JSZip) throw new Error("JSZip não carregado.");
    const zip = await JSZip.loadAsync(file);
    const kmlEntryName = Object.keys(zip.files).find((n) => n.toLowerCase().endsWith(".kml"));
    if (!kmlEntryName) throw new Error("Arquivo .kml não encontrado dentro do .kmz.");
    xmlText = await zip.files[kmlEntryName].async("string");
  } else {
    xmlText = await file.text();
  }

  const doc = new DOMParser().parseFromString(xmlText, "text/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("Arquivo KML/XML inválido ou mal formatado.");
  }

  const placemarks = [...doc.getElementsByTagName("Placemark")];
  const parsed = [];

  for (const pm of placemarks) {
    const coordEl = pm.getElementsByTagName("coordinates")[0];
    let lat = NaN;
    let lon = NaN;

    if (coordEl && coordEl.textContent) {
      const parts = coordEl.textContent.trim().split(/\s+/)[0].split(",");
      lon = Number(parts[0]);
      lat = Number(parts[1]);
    }

    const rawDesc = pm.getElementsByTagName("description")[0]?.textContent || "";
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      const fallback = extractFallbackCoordsFromDescription(rawDesc);
      if (fallback) {
        lat = fallback.lat;
        lon = fallback.lon;
      }
    }

    if (!Number.isFinite(lat) || !Number.isFinite(lon) || (!lat && !lon)) continue;

    const rawName = (pm.getElementsByTagName("name")[0]?.textContent || "").trim();
    const rawAddress = (pm.getElementsByTagName("address")[0]?.textContent || "").trim();
    const rawSnippet = (pm.getElementsByTagName("snippet")[0]?.textContent ||
      pm.getElementsByTagName("Snippet")[0]?.textContent || "").trim();

    const locFromAddress = parseAddressLocation(rawAddress);
    const locFromSnippet = parseAddressLocation(rawSnippet);
    const city = locFromAddress.city || locFromSnippet.city || "";
    const state = locFromAddress.state || locFromSnippet.state || "";
    const zip = locFromAddress.zip || locFromSnippet.zip || "";

    const cleanDesc = rawDesc.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const isScriptOnlyDesc = /window\.location\.href\s*=/.test(cleanDesc);
    const safeDesc = isScriptOnlyDesc ? "" : cleanDesc;
    const addressLine = rawAddress || rawSnippet || "";

    parsed.push(
      normalizeStop({
        id: crypto.randomUUID(),
        name: rawName || "Ponto sem nome",
        address: addressLine,
        city,
        state,
        zip,
        desc: safeDesc,
        lat,
        lon,
        status: "pending"
      })
    );
  }

  return parsed;
}

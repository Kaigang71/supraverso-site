import {
  loadState,
  saveState,
  normalizeStop,
  makeBackup,
  restoreBackup,
  deduplicateAndMerge,
  isDuplicateStop,
  cityLabel,
  cityKey,
  normalizeText,
  haversineMeters
} from "./storage.js";
import { parseKmlFile } from "./kml.js";
import { buildAgendorCsv } from "./agendor.js";
import { initMap, showStops, chooseOnMap, invalidateMap, cancelMapPick } from "./map.js";
import { optimizeStops, nearestNeighbor, filterStopsWithinRadius } from "./routes.js";
import { renderCompanyFields, readCompanyForm, geocodeAddress } from "./companies.js";
import { nextStatus, makeSummary, dashboard } from "./visits.js";

const $ = id => document.getElementById(id);
let state = loadState();
let userLocation = null;
let radiusRoute = null;
let activeVisitPlan = null;
let activeStatusFilter = "all";
let editingId = null;
let pickedCoords = null;

const statusMsg = $("statusMsg");
const topStatusMsg = $("topStatusMsg");
const companyModal = $("companyModal");
const companyForm = $("companyForm");

function status(msg) {
  if (statusMsg) statusMsg.textContent = msg;
  if (topStatusMsg) topStatusMsg.textContent = msg;
}

function persist() {
  if (!saveState(state)) {
    status("Armazenamento cheio. Faça um backup JSON e libere espaço no navegador.");
  }
}

function esc(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function mapsUrl(s) {
  return `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}`;
}

function displayName(s) {
  return String(s?.name ?? "").trim() || "Ponto sem nome";
}

function requestCurrentGps(timeoutMs = 12000) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("GPS não disponível neste dispositivo."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      p => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }),
      () => reject(new Error("Não foi possível obter sua localização GPS.")),
      { enableHighAccuracy: true, timeout: timeoutMs }
    );
  });
}

function openGoogleEarth() {
  const webUrl = "https://earth.google.com/web/";
  const isMobile = Boolean(navigator.userAgentData?.mobile) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (!isMobile) {
    window.open(webUrl, "_blank", "noopener");
    status("Google Earth Web aberto. Após salvar seu KML/KMZ, importe-o aqui no Rotas.");
    return;
  }
  const fallbackTimer = setTimeout(() => {
    window.open(webUrl, "_blank", "noopener");
  }, 1200);
  const clearFallback = () => clearTimeout(fallbackTimer);
  window.addEventListener("pagehide", clearFallback, { once: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) clearFallback(); }, { once: true });
  status("Tentando abrir o aplicativo do Google Earth...");
  window.location.href = "googleearth://";
}

function groupStopsByCity(stops) {
  const map = new Map();
  for (const s of stops) {
    const key = cityKey(s);
    const label = cityLabel(s);
    if (!map.has(key)) {
      map.set(key, { key, label, items: [] });
    }
    map.get(key).items.push(s);
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
}

function syncMapWithActiveView() {
  const stops = state.stops;
  const groups = groupStopsByCity(stops);

  if (radiusRoute && radiusRoute.orderedIds?.length) {
    const idOrder = new Map(radiusRoute.orderedIds.map((id, idx) => [id, idx]));
    const radiusStops = stops
      .filter(s => idOrder.has(s.id))
      .sort((a, b) => idOrder.get(a.id) - idOrder.get(b.id));

    showStops(radiusStops, radiusRoute.geometry || null);
    if ($("embeddedMapTitle")) {
      $("embeddedMapTitle").textContent = `Rota no Raio (${radiusRoute.radiusKm} km)`;
    }
    if ($("embeddedMapSummary")) {
      const info = radiusRoute.distKm
        ? `${radiusStops.length} ponto(s) • ${radiusRoute.distKm} km (~${radiusRoute.timeMin} min)`
        : `${radiusStops.length} ponto(s) próximos à sua posição`;
      $("embeddedMapSummary").textContent = info;
    }
    if ($("statActiveRoute")) {
      $("statActiveRoute").textContent = `${radiusRoute.radiusKm}km (${radiusStops.length})`;
    }
    return;
  }

  const activeKey = state.activeCity;
  const activeGroup = groups.find(g => g.key === activeKey);

  if (activeGroup && activeGroup.items.length) {
    const routeMeta = state.cityRoutes?.[activeKey] || null;
    showStops(activeGroup.items, routeMeta?.geometry || null);
    if ($("embeddedMapTitle")) {
      $("embeddedMapTitle").textContent = `Mapa • ${activeGroup.label}`;
    }
    if ($("embeddedMapSummary")) {
      const routeInfo = routeMeta?.distKm
        ? ` • Rota otimizada: ${routeMeta.distKm} km (~${routeMeta.timeMin} min)`
        : " • Clique em 'Otimizar rota' no município para traçar o trajeto.";
      $("embeddedMapSummary").textContent = `${activeGroup.items.length} ponto(s) em ${activeGroup.label}${routeInfo}`;
    }
    if ($("statActiveRoute")) {
      $("statActiveRoute").textContent = routeMeta?.distKm
        ? `${routeMeta.distKm} km · ${routeMeta.timeMin}m`
        : activeGroup.label;
    }
  } else {
    showStops(stops, null);
    if ($("embeddedMapTitle")) {
      $("embeddedMapTitle").textContent = "Mapa Operacional Geral";
    }
    if ($("embeddedMapSummary")) {
      $("embeddedMapSummary").textContent = stops.length
        ? `${stops.length} ponto(s) em ${groups.length} município(s). Abra um município abaixo ou use o Raio GPS.`
        : "Importe pontos para visualizar o mapa e os municípios.";
    }
    if ($("statActiveRoute")) {
      $("statActiveRoute").textContent = "—";
    }
  }
}

function renderStopCard(s, indexInCity, originForDist = null) {
  const name = displayName(s);
  const stLabel = s.status === "visited" ? "Visitado" : s.status === "return" ? "Retornar" : "Pendente";
  const distMeters = originForDist ? haversineMeters(originForDist.lat, originForDist.lon, s.lat, s.lon) : null;
  const distLabel = Number.isFinite(distMeters)
    ? distMeters < 1000
      ? `${Math.round(distMeters)} m de você`
      : `${(distMeters / 1000).toFixed(1)} km de você`
    : "";
  const meta = [s.address, distLabel, s.desc].filter(Boolean).join(" • ");
  const cnpjTag = s.cnpj ? `<span class="stop-cnpj-pill">CNPJ: ${esc(s.cnpj)}</span>` : "";

  return `<article class="frosted stop-card ${s.status === "visited" ? "visited" : s.status === "return" ? "return-later" : ""}">
    <div class="stop-head">
      <div class="stop-num">${indexInCity + 1}</div>
      <div class="stop-info">
        <div class="stop-name-row">
          <span class="stop-eyebrow">EMPRESA</span>
          <span class="stop-status-pill">${esc(stLabel)}</span>
          ${cnpjTag}
        </div>
        <div class="stop-name">${esc(name)}</div>
        <div class="stop-desc">${meta ? esc(meta) + " • " : ""}${Number(s.lat).toFixed(5)}, ${Number(s.lon).toFixed(5)}${s.visitedAt ? " • Visita: " + esc(s.visitedAt) : ""}</div>
      </div>
    </div>
    <div class="visit-grid">
      <input placeholder="Contato / responsável" value="${esc(s.contactName)}" data-field="contactName" data-id="${s.id}"/>
      <input placeholder="Telefone / WhatsApp" value="${esc(s.phone)}" data-field="phone" data-id="${s.id}"/>
      <select data-field="interest" data-id="${s.id}">
        <option value="">Interesse / foco...</option>
        ${["Display Balcão", "Programa Vínculo (54 kits)", "Display + Vínculo", "Retornar depois", "Sem interesse"]
          .map(v => `<option ${s.interest === v ? "selected" : ""}>${v}</option>`)
          .join("")}
      </select>
    </div>
    <input placeholder="Anotação da visita / próximo passo..." value="${esc(s.note)}" data-field="note" data-id="${s.id}"/>
    <div class="stop-actions">
      <a class="btn btn-maps" href="${mapsUrl(s)}" target="_blank" rel="noopener">Maps</a>
      <a class="btn btn-waze" href="https://waze.com/ul?ll=${s.lat},${s.lon}&navigate=yes" target="_blank" rel="noopener">Waze</a>
      <button type="button" class="btn btn-secondary" data-action="status" data-id="${s.id}">${
        s.status === "visited" ? "Visitado" : s.status === "return" ? "Retornar" : "Marcar feito"
      }</button>
      <button type="button" class="btn btn-secondary" data-action="edit" data-id="${s.id}">Editar / CNPJ</button>
    </div>
  </article>`;
}

function render() {
  persist();
  const stops = state.stops;
  const total = stops.length;
  const done = stops.filter(s => s.status === "visited").length;
  const allGroups = groupStopsByCity(stops);
  renderCityIndexBar(allGroups);

  if ($("statTotal")) $("statTotal").textContent = total;
  if ($("statCities")) $("statCities").textContent = allGroups.length;
  if ($("statDone")) $("statDone").textContent = done;
  if ($("btnExportAgendorCsv")) $("btnExportAgendorCsv").disabled = !total;
  if ($("btnToggleSummary")) $("btnToggleSummary").disabled = !total;

  if ($("dashboardGrid")) {
    $("dashboardGrid").innerHTML = dashboard(stops)
      .map(x => `<div class="dashboard-card"><strong>${x.value}</strong><span>${x.label}</span></div>`)
      .join("");
  }

  if ($("embeddedMapPanel")) {
    $("embeddedMapPanel").classList.toggle("open", total > 0);
  }

  const q = normalizeText($("filterText")?.value || "");
  const openSet = new Set(state.openCities || []);
  const radiusIdSet = radiusRoute ? new Set(radiusRoute.orderedIds) : null;
  const radiusOrderMap = radiusRoute ? new Map(radiusRoute.orderedIds.map((id, i) => [id, i])) : null;

  const filteredGroups = allGroups
    .map(group => {
      const cityMatches = q && normalizeText(group.label).includes(q);
      const filteredItems = group.items
        .filter(s => {
          if (radiusIdSet && !radiusIdSet.has(s.id)) return false;
          const statusOk = activeStatusFilter === "all" || (s.status || "pending") === activeStatusFilter;
          if (!statusOk) return false;
          if (!q || cityMatches) return true;
          const haystack = normalizeText(
            [displayName(s), s.cnpj, s.desc, s.contactName, s.phone, s.interest, s.note, s.address, s.city].join(" ")
          );
          return haystack.includes(q);
        })
        .sort((a, b) => {
          if (radiusOrderMap && radiusOrderMap.has(a.id) && radiusOrderMap.has(b.id)) {
            return radiusOrderMap.get(a.id) - radiusOrderMap.get(b.id);
          }
          return 0;
        });
      return { ...group, filteredItems, cityMatches };
    })
    .filter(g => g.filteredItems.length > 0);

  const container = $("cityAccordionList");
  if (container) {
    if (!filteredGroups.length) {
      container.innerHTML = empty(Boolean(radiusIdSet));
    } else {
      container.innerHTML = filteredGroups
        .map(group => {
          const isOpen = openSet.has(group.key) || Boolean(q) || Boolean(radiusIdSet);
          const isActive = state.activeCity === group.key;
          const visitedCount = group.items.filter(s => s.status === "visited").length;
          const pendingCount = group.items.length - visitedCount;
          const routeMeta = state.cityRoutes?.[group.key];
          const routeBadge = routeMeta?.distKm
            ? `<span class="city-route-pill">${routeMeta.distKm} km • ${routeMeta.timeMin} min</span>`
            : "";

          return `<section class="frosted city-accordion ${isOpen ? "open" : ""} ${isActive ? "is-active-city" : ""}" data-city-key="${esc(group.key)}">
            <div class="city-accordion-header" data-action="toggle-city" data-city-key="${esc(group.key)}" role="button" tabindex="0" aria-expanded="${isOpen}">
              <div class="city-header-main">
                <span class="city-chevron">${isOpen ? "▼" : "▶"}</span>
                <div>
                  <div class="city-title-line">
                    <span class="city-title">${esc(group.label)}</span>
                    ${routeBadge}
                  </div>
                  <div class="city-meta">${group.filteredItems.length} empresa(s) • ${visitedCount} visitada(s) • ${pendingCount} pendente(s)</div>
                </div>
              </div>
              <div class="city-header-actions">
                <button type="button" class="btn btn-primary btn-sm" data-action="optimize-city" data-city-key="${esc(group.key)}" ${
                  group.items.length < 2 ? "disabled" : ""
                }>Otimizar rota</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="focus-city" data-city-key="${esc(group.key)}">Ver no mapa</button>
              </div>
            </div>
            <div class="city-accordion-body">
              ${group.filteredItems.map((s, idx) => renderStopCard(s, idx, userLocation)).join("")}
            </div>
          </section>`;
        })
        .join("");
    }
  }

  syncMapWithActiveView();

  if ($("summaryPanel")?.classList.contains("open") && $("summaryText")) {
    $("summaryText").value = makeSummary(stops);
  }
}

function empty(fromRadius = false) {
  return `<div class="frosted empty-state">
    <strong>${fromRadius ? "Nenhuma empresa dentro do raio selecionado" : "Nenhuma empresa ou município exibido"}</strong>
    <p style="margin-top:6px">${
      fromRadius
        ? "Aumente o raio (ex.: 10 km ou 15 km) ou clique em 'Limpar filtro de raio'."
        : "Importe o .KML / .KMZ cru do Google Earth ou cadastre uma empresa manualmente."
    }</p>
  </div>`;
}

async function optimizeCityRoute(key) {
  const cityStops = state.stops.filter(s => cityKey(s) === key);
  if (cityStops.length < 2) {
    status("Este município precisa de pelo menos 2 pontos para otimizar rota.");
    return;
  }

  radiusRoute = null;
  const label = cityLabel(cityStops[0]);
  status(`Calculando rota viária otimizada em ${label} (${cityStops.length} pontos)...`);

  let orderedStops = cityStops;
  let distKm = null;
  let timeMin = null;
  let geometry = null;

  try {
    const result = await optimizeStops(cityStops, userLocation);
    orderedStops = result.stops;
    distKm = result.distKm;
    timeMin = result.timeMin;
    geometry = result.geometry;
    status(
      result.fallbackReason
        ? `${label}: ${result.fallbackReason}`
        : `Rota otimizada em ${label}: ${distKm} km (~${timeMin} min).`
    );
  } catch (err) {
    orderedStops = nearestNeighbor(cityStops, userLocation);
    geometry = orderedStops.map(p => [p.lat, p.lon]);
    status(`OSRM indisponível para ${label}; sequência ordenada por proximidade. ${err.message}`);
  }

  const queue = [...orderedStops];
  state.stops = state.stops.map(s => (cityKey(s) === key ? queue.shift() : s));

  state.cityRoutes = state.cityRoutes || {};
  activeVisitPlan = {
    title: `Plano de Visitas • ${label}`,
    stops: orderedStops,
    distKm,
    timeMin
  };
  state.cityRoutes[key] = {
    distKm,
    timeMin,
    geometry,
    updatedAt: new Date().toISOString()
  };

  state.activeCity = key;
  if (!state.openCities.includes(key)) {
    state.openCities.push(key);
  }

  render();
  $("embeddedMapPanel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function calculateRadiusRouteFromPosition() {
  const radiusKm = Number($("radiusKmSelect")?.value || 5);
  if (!state.stops.length) {
    status("Importe ou cadastre empresas antes de calcular a rota por raio.");
    return;
  }

  try {
    if (!userLocation) {
      status("Capturando sua posição GPS atual para calcular o raio...");
      userLocation = await requestCurrentGps();
    }
  } catch (err) {
    status(err.message + " Toque em 'Atualizar Meu GPS' e tente novamente.");
    return;
  }

  const nearby = filterStopsWithinRadius(state.stops, userLocation, radiusKm);
  if (!nearby.length) {
    activeVisitPlan = {
    title: `Plano de Visitas no Raio (${radiusKm} km)`,
    stops: ordered,
    distKm,
    timeMin
  };
  radiusRoute = {
      radiusKm,
      orderedIds: [],
      distKm: null,
      timeMin: null,
      geometry: null,
      center: userLocation
    };
    if ($("radiusStatusHint")) {
      $("radiusStatusHint").textContent = `Nenhum ponto encontrado dentro de ${radiusKm} km da sua posição atual.`;
    }
    status(`Nenhum ponto dentro de ${radiusKm} km da sua posição atual.`);
    render();
    return;
  }

  status(`Calculando rota dentro de ${radiusKm} km (${nearby.length} ponto(s) próximos)...`);

  let ordered = nearby;
  let distKm = null;
  let timeMin = null;
  let geometry = null;

  try {
    const res = await optimizeStops(nearby, userLocation);
    ordered = res.stops;
    distKm = res.distKm;
    timeMin = res.timeMin;
    geometry = res.geometry;
  } catch {
    ordered = nearestNeighbor(nearby, userLocation);
    geometry = [[userLocation.lat, userLocation.lon], ...ordered.map(p => [p.lat, p.lon])];
  }

  activeVisitPlan = {
    title: `Plano de Visitas no Raio (${radiusKm} km)`,
    stops: ordered,
    distKm,
    timeMin
  };
  radiusRoute = {
    radiusKm,
    orderedIds: ordered.map(s => s.id),
    distKm,
    timeMin,
    geometry,
    center: userLocation
  };

  const orderIndex = new Map(ordered.map((s, idx) => [s.id, idx]));
  const inRadius = ordered;
  const outsideRadius = state.stops.filter(s => !orderIndex.has(s.id));
  state.stops = [...inRadius, ...outsideRadius];
  state.openCities = [...new Set([...state.openCities, ...inRadius.map(cityKey)])];

  const msg = distKm
    ? `Rota no raio de ${radiusKm} km: ${ordered.length} parada(s), ${distKm} km (~${timeMin} min) a partir de você.`
    : `Sequência no raio de ${radiusKm} km: ${ordered.length} parada(s) mais próximas de você.`;

  if ($("radiusStatusHint")) $("radiusStatusHint").textContent = msg;
  status(msg);
  render();
  $("embeddedMapPanel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function openCompany(stop = null) {
  editingId = stop?.id || null;
  pickedCoords = stop ? { lat: stop.lat, lon: stop.lon } : null;
  companyForm?.reset();
  if ($("companyId")) $("companyId").value = stop?.id || "";
  if ($("companyFields")) renderCompanyFields($("companyFields"), stop || {});
  if ($("companyModalTitle")) {
    $("companyModalTitle").textContent = stop ? "Editar empresa / CNPJ" : "Cadastrar empresa / visita";
  }
  companyModal?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCompany() {
  companyModal?.classList.remove("open");
  document.body.style.overflow = "";
}

function getFullAddress(d) {
  return [d.street, d.number, d.complement, d.district, d.city, d.state, d.zip, d.country].filter(Boolean).join(", ");
}

async function saveCompany(ev) {
  ev.preventDefault();
  const d = readCompanyForm(companyForm);
  if (!d.name) {
    status("O campo Nome da empresa é obrigatório.");
    $("f_name")?.focus();
    return;
  }

  const address = getFullAddress(d);
  let coords = pickedCoords;
  if (!coords && address) {
    status("Localizando endereço...");
    try {
      coords = await geocodeAddress(address);
    } catch (e) {
      status(e.message);
      return;
    }
  }
  if (!coords) {
    status("Informe um endereço localizável ou escolha o ponto no mapa.");
    return;
  }

  const old = state.stops.find(s => s.id === editingId) || {};
  const record = normalizeStop({
    ...old,
    ...d,
    name: d.name,
    id: editingId || crypto.randomUUID(),
    address,
    lat: coords.lat,
    lon: coords.lon,
    status: old.status || "pending",
    desc: old.desc || "",
    visitedAt: old.visitedAt || "",
    origin: d.origin || state.originTag || "Visita de Campo"
  });

  const duplicate = state.stops.find(s => s.id !== record.id && isDuplicateStop(s, record));
  if (duplicate) {
    const overwrite = confirm(
      `Já existe um cadastro compatível com "${duplicate.name}" (${duplicate.cnpj || duplicate.address || "mesma localização"}).

Deseja atualizar/mesclar com o registro existente em vez de duplicar?`
    );
    if (overwrite) {
      const idx = state.stops.findIndex(s => s.id === duplicate.id);
      state.stops[idx] = normalizeStop({ ...duplicate, ...record, id: duplicate.id });
      if (editingId && editingId !== duplicate.id) {
        state.stops = state.stops.filter(s => s.id !== editingId);
      }
      closeCompany();
      status(`Cadastro mesclado em "${state.stops[idx].name}" sem duplicar.`);
      render();
      return;
    }
  }

  const idx = state.stops.findIndex(s => s.id === record.id);
  if (idx >= 0) state.stops[idx] = record;
  else state.stops.push(record);

  const cKey = cityKey(record);
  if (!state.openCities.includes(cKey)) state.openCities.push(cKey);
  state.activeCity = cKey;

  closeCompany();
  status(`Empresa "${record.name}" salva em ${cityLabel(record)}.`);
  render();
}

async function handleKmlImport(file) {
  status("Lendo KML/KMZ cru, identificando municípios e removendo duplicados...");
  const parsed = await parseKmlFile(file, state.originTag || "Visita de Campo");
  const replaceMode = Boolean($("chkReplaceOnImport")?.checked);
  const baseList = replaceMode ? [] : state.stops;

  const { stops, added, mergedCount, skipped } = deduplicateAndMerge(baseList, parsed);
  state.stops = stops;
  radiusRoute = null;

  const groups = groupStopsByCity(stops);
  if (replaceMode || !state.openCities.length) {
    state.openCities = groups.length ? [groups[0].key] : [];
    state.activeCity = groups.length ? groups[0].key : "";
  }

  status(
    `Importação concluída: ${added} novo(s), ${mergedCount} enriquecido(s), ${skipped} duplicado(s) ignorado(s) • ${stops.length} empresa(s) em ${groups.length} município(s).`
  );
  render();
}

$("fileInput")?.addEventListener("change", async e => {
  const f = e.target.files[0];
  if (f) {
    try {
      await handleKmlImport(f);
    } catch (err) {
      status("Erro na importação: " + err.message);
    }
  }
  e.target.value = "";
});

$("btnOpenGoogleEarth")?.addEventListener("click", openGoogleEarth);
$("btnCalcRadiusRoute")?.addEventListener("click", calculateRadiusRouteFromPosition);

$("btnClearRadiusRoute")?.addEventListener("click", () => {
  radiusRoute = null;
  if ($("radiusStatusHint")) {
    $("radiusStatusHint").textContent = "Filtro de raio limpo. Exibindo agrupamento completo por município.";
  }
  status("Filtro de raio removido.");
  render();
});

$("btnStartGps")?.addEventListener("click", async () => {
  status("Obtendo GPS atual...");
  try {
    userLocation = await requestCurrentGps();
    status(`GPS atualizado (${userLocation.lat.toFixed(5)}, ${userLocation.lon.toFixed(5)}). Pronto para calcular rota no raio ou por município.`);
    render();
  } catch (err) {
    status(err.message + " Verifique a permissão de localização.");
  }
});

$("btnExpandAll")?.addEventListener("click", () => {
  state.openCities = groupStopsByCity(state.stops).map(g => g.key);
  render();
});

$("btnCollapseAll")?.addEventListener("click", () => {
  state.openCities = [];
  render();
});

$("btnShowAllMap")?.addEventListener("click", () => {
  radiusRoute = null;
  state.activeCity = "";
  render();
});

$("btnClear")?.addEventListener("click", () => {
  if (!confirm("Limpar toda a base de empresas e rotas deste navegador?")) return;
  state.stops = [];
  state.cityRoutes = {};
  state.openCities = [];
  state.activeCity = "";
  radiusRoute = null;
  render();
  status("Base limpa.");
});

$("btnNewCompany")?.addEventListener("click", () => openCompany());
$("btnManualVisit")?.addEventListener("click", () => openCompany());
$("btnCloseModal")?.addEventListener("click", closeCompany);
companyForm?.addEventListener("submit", saveCompany);

$("btnPickMap")?.addEventListener("click", () => {
  closeCompany();
  $("embeddedMapPanel")?.classList.add("open");
  $("mapPickHint")?.classList.add("visible");
  $("routeMap")?.classList.add("map-picking");
  $("embeddedMapPanel")?.scrollIntoView({ behavior: "smooth", block: "center" });
  invalidateMap();
  chooseOnMap(({ lat, lng }) => {
    $("mapPickHint")?.classList.remove("visible");
    $("routeMap")?.classList.remove("map-picking");
    openCompany();
    pickedCoords = { lat, lon: lng };
    status("Localização selecionada no mapa. Preencha os dados e salve.");
  });
});

$("btnCancelMapPick")?.addEventListener("click", () => {
  cancelMapPick();
  $("mapPickHint")?.classList.remove("visible");
  $("routeMap")?.classList.remove("map-picking");
  openCompany();
  status("Seleção no mapa cancelada.");
});

$("cityAccordionList")?.addEventListener("input", e => {
  const el = e.target;
  if (!el.dataset.id || !el.dataset.field) return;
  const s = state.stops.find(x => x.id === el.dataset.id);
  if (s) {
    s[el.dataset.field] = el.value;
    persist();
  }
});

$("cityAccordionList")?.addEventListener("change", e => {
  const el = e.target;
  if (el.dataset.id && el.dataset.field) {
    const s = state.stops.find(x => x.id === el.dataset.id);
    if (s) {
      s[el.dataset.field] = el.value;
      persist();
      render();
    }
  }
});

$("cityAccordionList")?.addEventListener("click", async e => {
  const actionBtn = e.target.closest("[data-action]");
  if (!actionBtn) return;

  const action = actionBtn.dataset.action;

  if (action === "optimize-city") {
    e.stopPropagation();
    await optimizeCityRoute(actionBtn.dataset.cityKey);
    return;
  }

  if (action === "focus-city") {
    e.stopPropagation();
    radiusRoute = null;
    const key = actionBtn.dataset.cityKey;
    state.activeCity = key;
    if (!state.openCities.includes(key)) state.openCities.push(key);
    render();
    $("embeddedMapPanel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  if (action === "toggle-city") {
    const key = actionBtn.dataset.cityKey;
    const set = new Set(state.openCities || []);
    if (set.has(key)) {
      set.delete(key);
    } else {
      set.add(key);
      state.activeCity = key;
    }
    state.openCities = [...set];
    render();
    return;
  }

  if (action === "status") {
    const idx = state.stops.findIndex(s => s.id === actionBtn.dataset.id);
    if (idx < 0) return;
    const s = state.stops[idx];
    s.status = nextStatus(s.status);
    if (s.status === "visited") s.visitedAt = new Date().toLocaleString("pt-BR");
    else if (s.status === "pending") s.visitedAt = "";
    render();
    return;
  }

  if (action === "edit") {
    const stop = state.stops.find(s => s.id === actionBtn.dataset.id);
    if (stop) openCompany(stop);
  }
});

$("filterText")?.addEventListener("input", render);

document.querySelectorAll("#statusFilters .chip").forEach(b =>
  b.addEventListener("click", () => {
    document.querySelectorAll("#statusFilters .chip").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    activeStatusFilter = b.dataset.status;
    render();
  })
);

if ($("responsibleInput")) $("responsibleInput").value = state.responsible || "";
if ($("originTagInput")) $("originTagInput").value = state.originTag || "Visita de Campo";
$("responsibleInput")?.addEventListener("input", e => {
  state.responsible = e.target.value;
  persist();
});
$("originTagInput")?.addEventListener("input", e => {
  state.originTag = e.target.value;
  persist();
});

$("btnExportAgendorCsv")?.addEventListener("click", () =>
  download(
    `agendor-empresas-visitas-${new Date().toISOString().slice(0, 10)}.csv`,
    buildAgendorCsv(state.stops, state.responsible, state.originTag),
    "text/csv;charset=utf-8"
  )
);

$("btnToggleSummary")?.addEventListener("click", () => {
  $("summaryPanel")?.classList.toggle("open");
  if ($("summaryText")) $("summaryText").value = makeSummary(state.stops);
});

$("btnCopySummary")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("summaryText")?.value || "");
    status("Resumo copiado.");
  } catch {
    $("summaryText")?.select();
    document.execCommand("copy");
    status("Resumo selecionado para cópia.");
  }
});

$("btnDownloadTxt")?.addEventListener("click", () =>
  download(
    `resumo-visitas-${new Date().toISOString().slice(0, 10)}.txt`,
    makeSummary(state.stops),
    "text/plain;charset=utf-8"
  )
);

$("btnBackup")?.addEventListener("click", () =>
  download(
    `backup-supraverso-rotas-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(makeBackup(state), null, 2),
    "application/json"
  )
);

$("restoreInput")?.addEventListener("change", async e => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const data = restoreBackup(JSON.parse(await f.text()));
    if (!confirm(`Restaurar backup JSON com ${data.stops.length} registros? Os dados atuais serão substituídos.`)) return;
    state = data;
    radiusRoute = null;
    render();
    status("Backup JSON restaurado com sucesso.");
  } catch (err) {
    status("Não foi possível restaurar: " + err.message);
  }
  e.target.value = "";
});

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("supraverso_rotas_theme", theme);
  document.querySelectorAll("[data-theme-choice]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.themeChoice === theme);
  });
}

document.querySelectorAll("[data-theme-choice]").forEach(b =>
  b.addEventListener("click", () => applyTheme(b.dataset.themeChoice))
);
applyTheme(localStorage.getItem("supraverso_rotas_theme") || "dark");

try {
  initMap();
} catch (e) {
  status(e.message);
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

render();
invalidateMap();


let activeVisitPlan = null;

function renderCityIndexBar(allGroups) {
  const bar = $("cityIndexBar");
  if (!bar) return;

  if (!allGroups.length) {
    bar.innerHTML = '<span class="small-note">Nenhum município carregado ainda. Importe um .KML/.KMZ ou cadastre uma empresa.</span>';
    return;
  }

  const allBtn = `<button type="button" class="city-pill-btn ${!state.activeCity && !radiusRoute ? "active" : ""}" data-city-pill="__ALL__">
    <span>Todos</span>
    <span class="city-pill-count">${state.stops.length}</span>
  </button>`;

  const cityBtns = allGroups
    .map(g => {
      const isSelected = state.activeCity === g.key;
      return `<button type="button" class="city-pill-btn ${isSelected ? "active" : ""}" data-city-pill="${esc(g.key)}" data-city-label="${esc(g.label)}">
        <span>${esc(g.label)}</span>
        <span class="city-pill-count">${g.items.length}</span>
      </button>`;
    })
    .join("");

  bar.innerHTML = allBtn + cityBtns;
}

function renderVisitPlanPanel() {
  const panel = $("visitPlanPanel");
  const listEl = $("visitPlanList");
  if (!panel || !listEl) return;

  if (!activeVisitPlan || !activeVisitPlan.stops?.length) {
    panel.classList.remove("open");
    listEl.innerHTML = "";
    return;
  }

  panel.classList.add("open");
  if ($("visitPlanTitle")) {
    $("visitPlanTitle").textContent = activeVisitPlan.title || "Plano de Visitas Gerado";
  }
  if ($("visitPlanSubtitle")) {
    const stats = [
      `${activeVisitPlan.stops.length} parada(s)`,
      activeVisitPlan.distKm ? `${activeVisitPlan.distKm} km` : "",
      activeVisitPlan.timeMin ? `~${activeVisitPlan.timeMin} min` : ""
    ].filter(Boolean).join(" • ");
    $("visitPlanSubtitle").textContent = stats;
  }

  listEl.innerHTML = activeVisitPlan.stops
    .map((s, idx) => {
      const distPart = s._distFromOriginKm != null ? ` • ${s._distFromOriginKm} km de você` : "";
      const cityPart = cityLabel(s);
      return `<div class="visit-plan-item">
        <div class="visit-plan-left">
          <span class="visit-plan-order">${idx + 1}</span>
          <div>
            <strong>${esc(displayName(s))}</strong>
            <div class="visit-plan-meta">${esc(cityPart)}${s.address ? " • " + esc(s.address) : ""}${esc(distPart)}</div>
          </div>
        </div>
        <div class="visit-plan-actions">
          <a class="btn btn-maps btn-sm" href="${mapsUrl(s)}" target="_blank" rel="noopener">Maps</a>
          <a class="btn btn-waze btn-sm" href="https://waze.com/ul?ll=${s.lat},${s.lon}&navigate=yes" target="_blank" rel="noopener">Waze</a>
        </div>
      </div>`;
    })
    .join("");
}

$("cityIndexBar")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-city-pill]");
  if (!btn) return;
  const val = btn.dataset.cityPill;
  radiusRoute = null;
  activeVisitPlan = null;

  if (val === "__ALL__") {
    state.activeCity = "";
    if ($("filterText")) $("filterText").value = "";
    render();
    return;
  }

  state.activeCity = val;
  if (!state.openCities.includes(val)) {
    state.openCities.push(val);
  }
  const label = btn.dataset.cityLabel || "";
  if ($("filterText") && label) {
    $("filterText").value = label.replace(/\s*-\s*[A-Z]{2}$/i, "");
  }
  render();
});

$("btnCloseVisitPlan")?.addEventListener("click", () => {
  activeVisitPlan = null;
  renderVisitPlanPanel();
});

$("btnCopyVisitPlan")?.addEventListener("click", async () => {
  if (!activeVisitPlan?.stops?.length) return;
  const text = [
    activeVisitPlan.title,
    ...activeVisitPlan.stops.map((s, i) =>
      `${i + 1}. ${displayName(s)} — ${cityLabel(s)}${s.address ? " (" + s.address + ")" : ""}`
    )
  ].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    status("Plano de visitas copiado.");
  } catch {
    status("Não foi possível copiar automaticamente.");
  }
});

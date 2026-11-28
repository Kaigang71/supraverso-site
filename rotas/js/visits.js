import { cityLabel } from "./storage.js";

export function nextStatus(status) {
  return ({ pending: "visited", visited: "return", return: "pending" })[status || "pending"];
}

export function makeSummary(stops) {
  const lines = [
    `RELATÓRIO DE VISITAS — SUPRAVERSO ROTAS`,
    `Data: ${new Date().toLocaleString("pt-BR")}`,
    `Total: ${stops.length} | Visitados: ${stops.filter(s => s.status === "visited").length}`,
    "----------------------------------------"
  ];

  // Agrupa por município no resumo
  const byCity = new Map();
  for (const s of stops) {
    const label = cityLabel(s);
    if (!byCity.has(label)) byCity.set(label, []);
    byCity.get(label).push(s);
  }

  for (const [city, items] of [...byCity.entries()].sort((a, b) => a[0].localeCompare(b[0], "pt-BR"))) {
    lines.push(`
=== ${city.toUpperCase()} (${items.length}) ===`);
    items.forEach((s, i) => {
      lines.push(`${i + 1}. ${s.name} [${(s.status || "pending").toUpperCase()}]`);
      if (s.cnpj) lines.push(`   CNPJ: ${s.cnpj}`);
      if (s.contactName) lines.push(`   Contato: ${s.contactName}${s.phone ? " (" + s.phone + ")" : ""}`);
      if (s.interest) lines.push(`   Interesse: ${s.interest}`);
      if (s.note) lines.push(`   Anotação: ${s.note}`);
      if (s.address) lines.push(`   Endereço: ${s.address}`);
      lines.push(`   GPS: ${s.lat}, ${s.lon}`);
    });
  }

  return lines.join("\n");
}

export function dashboard(stops) {
  const uniqueCities = new Set(stops.map(s => cityLabel(s)));
  return [
    { label: "Empresas únicas", value: stops.length },
    { label: "Municípios", value: uniqueCities.size },
    { label: "Visitadas", value: stops.filter(s => s.status === "visited").length },
    { label: "Pendentes / Retornar", value: stops.filter(s => s.status !== "visited").length }
  ];
}

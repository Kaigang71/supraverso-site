export const fields = [
  ["name", "Nome da empresa", "text", true],
  ["cnpj", "CNPJ (evita duplicidade e identifica no Agendor)", "text"],
  ["legalName", "Razão social", "text"],
  ["category", "Categoria Agendor", "text"],
  ["sector", "Setor", "text"],
  ["email", "E-mail", "email"],
  ["phone", "WhatsApp / telefone", "tel"],
  ["landline", "Telefone fixo", "tel"],
  ["mobile", "Celular", "tel"],
  ["fax", "Fax", "text"],
  ["extension", "Ramal", "text"],
  ["website", "Website", "url"],
  ["zip", "CEP", "text"],
  ["country", "País", "text"],
  ["state", "Estado (UF)", "text"],
  ["city", "Cidade / Município", "text"],
  ["district", "Bairro", "text"],
  ["street", "Rua / logradouro", "text"],
  ["number", "Número", "text"],
  ["complement", "Complemento", "text"],
  ["product", "Produto / interesse", "text"],
  ["facebook", "Facebook", "url"],
  ["twitter", "Twitter / X", "url"],
  ["linkedin", "LinkedIn", "url"],
  ["skype", "Skype", "text"],
  ["instagram", "Instagram", "url"],
  ["ranking", "Ranking (1 a 5)", "number"],
  ["contactName", "Contato / responsável", "text"],
  ["note", "Anotação / próximo passo", "textarea"]
];

export function renderCompanyFields(container, values = {}) {
  container.innerHTML = fields
    .map(
      ([key, label, type, required]) => `<div class="field-group ${type === "textarea" || key === "name" ? "full" : ""}">
    <label for="f_${key}">${label}${required ? " *" : ""}</label>
    ${
      type === "textarea"
        ? `<textarea id="f_${key}" name="${key}">${esc(values[key] || "")}</textarea>`
        : `<input id="f_${key}" name="${key}" type="${type}" value="${esc(
            values[key] ?? (key === "country" ? "Brasil" : key === "ranking" ? 1 : "")
          )}" ${required ? "required" : ""} ${key === "ranking" ? 'min="1" max="5"' : ""} ${
            key === "cnpj" ? 'placeholder="00.000.000/0000-00"' : ""
          }/>`
    }
  </div>`
    )
    .join("");
}

export function readCompanyForm(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  data.name = String(data.name || "").trim();
  data.cnpj = String(data.cnpj || "").trim();
  data.city = String(data.city || "").trim();
  data.state = String(data.state || "").trim().toUpperCase();
  data.ranking = Number(data.ranking || 1);
  return data;
}

export async function geocodeAddress(address) {
  const r = await fetch(
    `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(address)}`,
    { headers: { Accept: "application/json" } }
  );
  if (!r.ok) throw new Error("Falha na consulta de endereço.");
  const data = await r.json();
  if (!data.length) throw new Error("Endereço não localizado. Ajuste o endereço ou marque no mapa.");
  return { lat: Number(data[0].lat), lon: Number(data[0].lon), label: data[0].display_name };
}

const esc = v =>
  String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

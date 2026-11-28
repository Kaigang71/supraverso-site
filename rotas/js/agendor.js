export const HEADERS = ["Nome ","CNPJ","Razão Social","Categoria","Origem","Usuário responsável","Setor","Descrição","E-mail","WhatsApp","Telefone","Celular","Fax","Ramal","Website","CEP","País","Estado","Cidade","Bairro","Rua","Número","Complemento","Produto","Facebook","Twitter","LinkedIn","Skype","Instagram","Ranking"];
const csv = v => `"${String(v ?? "").replace(/"/g, '""')}"`;

export function buildAgendorCsv(stops, responsible, origin) {
  const rows = stops.map(s => {
    const details = [
      s.status ? `Status visita: ${s.status}` : "",
      s.contactName ? `Contato: ${s.contactName}` : "",
      s.interest ? `Interesse: ${s.interest}` : "",
      s.note ? `Obs: ${s.note}` : "",
      s.desc ? `Info: ${s.desc}` : "",
      s.lat && s.lon ? `Coords: ${s.lat.toFixed(6)}, ${s.lon.toFixed(6)}` : "",
      s.visitedAt ? `Data: ${s.visitedAt}` : ""
    ]
      .filter(Boolean)
      .join(" | ");

    const m = {
      "Nome ": s.name,
      "CNPJ": s.cnpj,
      "Razão Social": s.legalName,
      "Categoria":
        s.category ||
        (s.status === "visited" ? "Cliente em potencial" : s.status === "return" ? "Retornar" : "A visitar"),
      "Origem": s.origin || origin,
      "Usuário responsável": responsible,
      "Setor": s.sector,
      "Descrição": details,
      "E-mail": s.email,
      "WhatsApp": s.phone,
      "Telefone": s.landline,
      "Celular": s.mobile || s.phone,
      "Fax": s.fax,
      "Ramal": s.extension,
      "Website": s.website,
      "CEP": s.zip,
      "País": s.country || "Brasil",
      "Estado": s.state,
      "Cidade": s.city,
      "Bairro": s.district,
      "Rua": s.street,
      "Número": s.number,
      "Complemento": s.complement,
      "Produto": s.product || s.interest,
      "Facebook": s.facebook,
      "Twitter": s.twitter,
      "LinkedIn": s.linkedin,
      "Skype": s.skype,
      "Instagram": s.instagram,
      "Ranking": s.ranking ?? 1
    };
    return HEADERS.map(h => csv(m[h])).join(";");
  });
  return "\ufeff" + [HEADERS.map(csv).join(";"), ...rows].join("\r\n");
}

(function (global) {
  "use strict";

  const STORAGE_KEYS = {
    CONFIG: "supraverso_pcp_config_v1",
    SESSION: "supraverso_pcp_session_v1",
    UNLOCKED: "supraverso_pcp_unlocked_v1",
    AUDIT_LOCAL: "supraverso_pcp_audit_log_v1"
  };

  const DEFAULT_CONFIG = {
    url: "https://rtgcghxajmgqyvnlcarr.supabase.co",
    anonKey: "sb_publishable_n7ZAcxaJkmK0kH6hgMH6Rw_Bvy96jyG",
    email: ""
  };

  const AUDIT_TABLE = "pcp_audit_log";

  function escaparHtml(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch];
    });
  }

  function formatarMoeda(valor) {
    const num = Number(valor);
    if (!Number.isFinite(num)) return "R$ 0,00";
    return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function formatarNumero(valor, decimais) {
    const num = Number(valor);
    const dec = typeof decimais === "number" ? decimais : 2;
    if (!Number.isFinite(num)) {
      return (0).toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }
    return num.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function salvarConfig(url, anonKey, email) {
    const cfgGlobal = global.SUPRAVERSO_PCP_CONFIG || {};
    const payload = {
      url: String(url || cfgGlobal.url || cfgGlobal.supabaseUrl || DEFAULT_CONFIG.url).trim(),
      anonKey: String(anonKey || cfgGlobal.anonKey || cfgGlobal.supabaseAnonKey || DEFAULT_CONFIG.anonKey).trim(),
      email: String(email ?? "").trim()
    };
    try {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(payload));
    } catch (_) {}
    return payload;
  }

  function lerConfigSalva() {
    const cfgGlobal = global.SUPRAVERSO_PCP_CONFIG || {};
    let salvo = {};
    try {
      salvo = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONFIG) || "{}") || {};
    } catch (_) {}
    return {
      url: String(salvo.url || cfgGlobal.url || cfgGlobal.supabaseUrl || DEFAULT_CONFIG.url).trim(),
      anonKey: String(salvo.anonKey || cfgGlobal.anonKey || cfgGlobal.supabaseAnonKey || DEFAULT_CONFIG.anonKey).trim(),
      email: String(salvo.email || cfgGlobal.email || "").trim()
    };
  }

  function lerSessaoSupabaseSalva() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEYS.SESSION) || localStorage.getItem(STORAGE_KEYS.SESSION);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.url || !parsed.anonKey) return null;
      if (parsed.expires_at && Date.now() >= Number(parsed.expires_at) * 1000 - 15000) {
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function salvarSessaoSupabase(sessao) {
    if (!sessao) return;
    try {
      const serialized = JSON.stringify(sessao);
      sessionStorage.setItem(STORAGE_KEYS.SESSION, serialized);
      localStorage.setItem(STORAGE_KEYS.SESSION, serialized);
    } catch (_) {}
  }

  function limparSessaoSupabase() {
    try {
      sessionStorage.removeItem(STORAGE_KEYS.SESSION);
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    } catch (_) {}
  }

  function marcarDesbloqueado(flag) {
    const ativo = Boolean(flag);
    try {
      if (ativo) {
        sessionStorage.setItem(STORAGE_KEYS.UNLOCKED, "1");
        localStorage.setItem(STORAGE_KEYS.UNLOCKED, "1");
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.UNLOCKED);
        localStorage.removeItem(STORAGE_KEYS.UNLOCKED);
      }
    } catch (_) {}
  }

  function estaDesbloqueado() {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.UNLOCKED) === "1" ||
        localStorage.getItem(STORAGE_KEYS.UNLOCKED) === "1";
    } catch (_) {
      return false;
    }
  }

  async function autenticarSupabase(url, anonKey, email, password) {
    const baseUrl = String(url || "").trim().replace(/\/+$/, "");
    const key = String(anonKey || "").trim();
    const userEmail = String(email || "").trim();
    const userPassword = String(password || "");

    if (!baseUrl || !key) {
      throw new Error("URL e Anon Key do Supabase são obrigatórias.");
    }
    if (!userEmail || !userPassword) {
      throw new Error("Informe e-mail e senha da conta Supabase.");
    }

    const resp = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({
        email: userEmail,
        password: userPassword
      })
    });

    const data = await resp.json().catch(function () { return {}; });
    if (!resp.ok || !data.access_token) {
      throw new Error(data.error_description || data.msg || data.message || "Falha na autenticação com o Supabase.");
    }

    const sessao = {
      url: baseUrl,
      anonKey: key,
      access_token: data.access_token,
      refresh_token: data.refresh_token || "",
      expires_at: data.expires_at || Math.floor(Date.now() / 1000) + Number(data.expires_in || 3600),
      user_id: data.user && data.user.id ? data.user.id : "",
      email: (data.user && data.user.email) || userEmail
    };

    salvarConfig(baseUrl, key, sessao.email);
    salvarSessaoSupabase(sessao);
    return sessao;
  }

  function buildHeaders(sessao, extra) {
    const token = sessao && sessao.access_token ? sessao.access_token : sessao.anonKey;
    return Object.assign({
      "Content-Type": "application/json",
      apikey: sessao.anonKey,
      Authorization: `Bearer ${token}`
    }, extra || {});
  }

  async function chamarRpcPcp(sessao, fnName, params) {
    const baseUrl = String(sessao.url || "").trim().replace(/\/+$/, "");
    const resp = await fetch(`${baseUrl}/rest/v1/rpc/${encodeURIComponent(fnName)}`, {
      method: "POST",
      headers: buildHeaders(sessao),
      body: JSON.stringify(params || {})
    });

    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok) {
      throw new Error((data && (data.message || data.error)) || `Erro ao executar RPC ${fnName}.`);
    }
    return data;
  }

  async function buscarTabelaPcp(sessao, tabela, queryString) {
    const baseUrl = String(sessao.url || "").trim().replace(/\/+$/, "");
    const qs = queryString ? (String(queryString).startsWith("?") ? String(queryString) : `?${String(queryString)}`) : "";
    const resp = await fetch(`${baseUrl}/rest/v1/${encodeURIComponent(tabela)}${qs}`, {
      method: "GET",
      headers: buildHeaders(sessao)
    });

    const data = await resp.json().catch(function () { return []; });
    if (!resp.ok) {
      throw new Error((data && (data.message || data.error)) || `Erro ao consultar ${tabela}.`);
    }
    return Array.isArray(data) ? data : [];
  }

  async function inserirRegistroPcp(sessao, tabela, payload) {
    const baseUrl = String(sessao.url || "").trim().replace(/\/+$/, "");
    const resp = await fetch(`${baseUrl}/rest/v1/${encodeURIComponent(tabela)}`, {
      method: "POST",
      headers: buildHeaders(sessao, { Prefer: "return=representation" }),
      body: JSON.stringify(payload)
    });

    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok) {
      throw new Error((data && (data.message || data.error)) || `Erro ao inserir em ${tabela}.`);
    }
    return data;
  }

  async function atualizarRegistroPcp(sessao, tabela, id, payload) {
    const baseUrl = String(sessao.url || "").trim().replace(/\/+$/, "");
    const resp = await fetch(`${baseUrl}/rest/v1/${encodeURIComponent(tabela)}?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: buildHeaders(sessao, { Prefer: "return=representation" }),
      body: JSON.stringify(payload)
    });

    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok) {
      throw new Error((data && (data.message || data.error)) || `Erro ao atualizar ${tabela}.`);
    }
    return data;
  }

  async function excluirRegistroPcp(sessao, tabela, id) {
    const baseUrl = String(sessao.url || "").trim().replace(/\/+$/, "");
    const resp = await fetch(`${baseUrl}/rest/v1/${encodeURIComponent(tabela)}?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: buildHeaders(sessao, { Prefer: "return=representation" })
    });

    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok) {
      throw new Error((data && (data.message || data.error)) || `Erro ao excluir de ${tabela}.`);
    }
    return data;
  }

  function normalizarValorDiff(val) {
    if (val === undefined || val === null) return null;
    if (typeof val === "object") return JSON.stringify(val);
    return val;
  }

  function calcularDiffCampos(dadosAnteriores, dadosNovos) {
    const ant = dadosAnteriores && typeof dadosAnteriores === "object" ? dadosAnteriores : {};
    const nov = dadosNovos && typeof dadosNovos === "object" ? dadosNovos : {};
    const ignorar = new Set(["id", "criado_em", "atualizado_em", "created_at", "updated_at"]);
    const chaves = Array.from(new Set(Object.keys(ant).concat(Object.keys(nov)))).filter(function (k) {
      return !ignorar.has(k);
    });

    const diff = {};
    chaves.forEach(function (campo) {
      const a = normalizarValorDiff(ant[campo]);
      const n = normalizarValorDiff(nov[campo]);
      if (a !== n) {
        diff[campo] = {
          antes: a,
          depois: n
        };
      }
    });
    return diff;
  }

  function lerLogsLocais() {
    try {
      const raw = localStorage.getItem(AUDIT_TABLE) || localStorage.getItem(STORAGE_KEYS.AUDIT_LOCAL);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function salvarLogLocal(entrada) {
    try {
      const atual = lerLogsLocais();
      atual.unshift(entrada);
      const recortado = atual.slice(0, 300);
      const serialized = JSON.stringify(recortado);
      localStorage.setItem(AUDIT_TABLE, serialized);
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOCAL, serialized);
    } catch (_) {}
  }

  async function registrarLogModificacao(sessao, evento) {
    const ev = evento && typeof evento === "object" ? evento : {};
    const diffCalculado = ev.alteracoes && Object.keys(ev.alteracoes).length
      ? ev.alteracoes
      : calcularDiffCampos(ev.dados_anteriores || {}, ev.dados_novos || {});

    const registro = {
      id: ev.id || ("aud_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7)),
      criado_em: ev.criado_em || new Date().toISOString(),
      usuario_id: (sessao && sessao.user_id) || ev.usuario_id || "",
      usuario_email: (sessao && sessao.email) || ev.usuario_email || "desconhecido",
      tabela: String(ev.tabela || "").trim(),
      registro_id: String(ev.registro_id || "").trim(),
      acao: String(ev.acao || "ATUALIZAR").trim().toUpperCase(),
      pagina: String(ev.pagina || (global.document && global.document.body && global.document.body.dataset.pcpPage) || "").trim(),
      resumo: String(ev.resumo || "").trim(),
      alteracoes: diffCalculado,
      dados_anteriores: ev.dados_anteriores || null,
      dados_novos: ev.dados_novos || null
    };

    salvarLogLocal(registro);

    if (sessao && sessao.url && sessao.anonKey) {
      try {
        await inserirRegistroPcp(sessao, AUDIT_TABLE, {
          criado_em: registro.criado_em,
          usuario_id: registro.usuario_id || null,
          usuario_email: registro.usuario_email,
          tabela: registro.tabela,
          registro_id: registro.registro_id || null,
          acao: registro.acao,
          pagina: registro.pagina || null,
          resumo: registro.resumo || null,
          alteracoes: registro.alteracoes,
          dados_anteriores: registro.dados_anteriores,
          dados_novos: registro.dados_novos
        });
      } catch (_) {
        // Mantém o registro local caso a tabela pcp_audit_log ainda não exista ou não permita INSERT direto
      }
    }

    return registro;
  }

  async function buscarLogsAuditoria(sessao, filtros) {
    const f = filtros && typeof filtros === "object" ? filtros : {};
    let logs = lerLogsLocais();

    if (sessao && sessao.url && sessao.anonKey) {
      try {
        const partes = ["order=criado_em.desc", "limit=150"];
        if (f.tabela) {
          partes.push(`tabela=eq.${encodeURIComponent(f.tabela)}`);
        }
        const remotos = await buscarTabelaPcp(sessao, AUDIT_TABLE, partes.join("&"));
        if (Array.isArray(remotos) && remotos.length) {
          const mapa = new Map();
          remotos.concat(logs).forEach(function (item) {
            const chave = item.id || `${item.criado_em}_${item.tabela}_${item.registro_id}_${item.acao}`;
            if (!mapa.has(chave)) {
              mapa.set(chave, item);
            }
          });
          logs = Array.from(mapa.values()).sort(function (a, b) {
            return String(b.criado_em || "").localeCompare(String(a.criado_em || ""));
          });
        }
      } catch (_) {
        // Fallback para logs locais em memória/localStorage
      }
    }

    if (f.usuario) {
      const termo = String(f.usuario).trim().toLowerCase();
      logs = logs.filter(function (l) {
        return String(l.usuario_email || "").toLowerCase().includes(termo) ||
          String(l.usuario_id || "").toLowerCase().includes(termo);
      });
    }

    if (f.tabela) {
      logs = logs.filter(function (l) {
        return String(l.tabela || "") === String(f.tabela);
      });
    }

    if (f.acao) {
      const ac = String(f.acao).trim().toUpperCase();
      logs = logs.filter(function (l) {
        return String(l.acao || "").toUpperCase() === ac;
      });
    }

    return logs;
  }

  global.SupraversoPCP = Object.assign({}, global.SupraversoPCP || {}, {
    escaparHtml: escaparHtml,
    formatarMoeda: formatarMoeda,
    formatarNumero: formatarNumero,
    salvarConfig: salvarConfig,
    lerConfigSalva: lerConfigSalva,
    lerSessaoSupabaseSalva: lerSessaoSupabaseSalva,
    salvarSessaoSupabase: salvarSessaoSupabase,
    limparSessaoSupabase: limparSessaoSupabase,
    marcarDesbloqueado: marcarDesbloqueado,
    estaDesbloqueado: estaDesbloqueado,
    autenticarSupabase: autenticarSupabase,
    chamarRpcPcp: chamarRpcPcp,
    buscarTabelaPcp: buscarTabelaPcp,
    inserirRegistroPcp: inserirRegistroPcp,
    atualizarRegistroPcp: atualizarRegistroPcp,
    excluirRegistroPcp: excluirRegistroPcp,
    calcularDiffCampos: calcularDiffCampos,
    registrarLogModificacao: registrarLogModificacao,
    buscarLogsAuditoria: buscarLogsAuditoria
  });
})(window);
(function (window) {
  "use strict";

  const STORAGE_CFG = "supraverso_pcp_cfg_v1";
  const STORAGE_PCP_UNLOCK = "supraverso_pcp_unlocked_v1";
  const STORAGE_TEMA = "supraverso_pcp_tema";
  const LEGACY_TEMA = "supraverso_crm_tema";
  const STORAGE_AUDIT_LOG = "supraverso_pcp_audit_log_v1";

  // Chaves compatíveis com a sessão autenticada do CRM e identificação do usuário
  const CRM_URL_KEY = "supraverso_sb_url";
  const CRM_ANON_KEY = "supraverso_sb_key";
  const CRM_TOKEN_KEY = "supraverso_access_token";
  const CRM_SESSION_KEY = "supraverso_auth_session";
  const CRM_EMAIL_KEY = "supraverso_auth_email";
  const CRM_USER_ID_KEY = "supraverso_user_id";
  const CRM_PERFIL_KEY = "supraverso_perfil";

  let sessaoMemoria = null;
  let logRemotoDisponivel = null;

  function setCookie(name, value, days = 30) {
    try {
      const exp = new Date(Date.now() + days * 86400000).UTCString();
      document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${exp}; path=/; SameSite=Lax`;
    } catch (_) {}
  }

  function getCookie(name) {
    try {
      const prefix = encodeURIComponent(name) + "=";
      const found = (document.cookie || "")
        .split(";")
        .map((s) => s.trim())
        .find((s) => s.startsWith(prefix));
      return found ? decodeURIComponent(found.slice(prefix.length)) : "";
    } catch (_) {
      return "";
    }
  }

  function deleteCookie(name) {
    try {
      document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    } catch (_) {}
  }

  function aplicarTema(tema, botaoEl) {
    const isLight = tema === "light";
    if (document.body) {
      document.body.classList.toggle("light-theme", isLight);
    }
    if (document.documentElement) {
      document.documentElement.dataset.theme = isLight ? "light" : "dark";
    }
    if (botaoEl) {
      botaoEl.textContent = isLight ? "Tema: Claro" : "Tema: Escuro";
      botaoEl.setAttribute("aria-pressed", String(isLight));
    }
  }

  function aplicarTemaSalvo(botaoEl) {
    const temaSalvo =
      localStorage.getItem(STORAGE_TEMA) ||
      getCookie(STORAGE_TEMA) ||
      localStorage.getItem(LEGACY_TEMA) ||
      getCookie(LEGACY_TEMA) ||
      "dark";
    const normalizado = temaSalvo === "light" ? "light" : "dark";
    localStorage.setItem(STORAGE_TEMA, normalizado);
    setCookie(STORAGE_TEMA, normalizado, 90);
    aplicarTema(normalizado, botaoEl);
    return normalizado;
  }

  function alternarTema(botaoEl) {
    const nextIsLight = document.body ? !document.body.classList.contains("light-theme") : false;
    const novoTema = nextIsLight ? "light" : "dark";
    localStorage.setItem(STORAGE_TEMA, novoTema);
    setCookie(STORAGE_TEMA, novoTema, 90);
    aplicarTema(novoTema, botaoEl);
    return novoTema;
  }

  function lerConfigSalva() {
    let salva = {};
    try {
      salva = JSON.parse(localStorage.getItem(STORAGE_CFG) || "{}");
    } catch (_) {
      salva = {};
    }
    const globalCfg = window.SUPRAVERSO_CONFIG || window.SUPRAVERSO_PCP_CONFIG || {};
    const url = (
      salva.url ||
      localStorage.getItem(CRM_URL_KEY) ||
      getCookie(CRM_URL_KEY) ||
      globalCfg.SUPABASE_URL ||
      globalCfg.supabaseUrl ||
      globalCfg.url ||
      ""
    ).trim().replace(/\/+$/, "");

    const anonKey = (
      salva.anonKey ||
      localStorage.getItem(CRM_ANON_KEY) ||
      getCookie(CRM_ANON_KEY) ||
      globalCfg.SUPABASE_ANON_KEY ||
      globalCfg.supabaseAnonKey ||
      globalCfg.anonKey ||
      ""
    ).trim();

    const email = (
      salva.email ||
      localStorage.getItem(CRM_EMAIL_KEY) ||
      getCookie(CRM_EMAIL_KEY) ||
      ""
    ).trim();

    const userId = (
      salva.userId ||
      localStorage.getItem(CRM_USER_ID_KEY) ||
      getCookie(CRM_USER_ID_KEY) ||
      ""
    ).trim();

    const perfil = (
      salva.perfil ||
      localStorage.getItem(CRM_PERFIL_KEY) ||
      getCookie(CRM_PERFIL_KEY) ||
      ""
    ).trim();

    return { url, anonKey, email, userId, perfil };
  }

  function salvarConfig(url, anonKey, email, userId = "", perfil = "") {
    const limpaUrl = String(url || "").trim().replace(/\/+$/, "");
    const limpaKey = String(anonKey || "").trim();
    const limpaEmail = String(email || "").trim();
    const limpaUserId = String(userId || localStorage.getItem(CRM_USER_ID_KEY) || getCookie(CRM_USER_ID_KEY) || "").trim();
    const limpaPerfil = String(perfil || localStorage.getItem(CRM_PERFIL_KEY) || getCookie(CRM_PERFIL_KEY) || "").trim();

    localStorage.setItem(
      STORAGE_CFG,
      JSON.stringify({
        url: limpaUrl,
        anonKey: limpaKey,
        email: limpaEmail,
        userId: limpaUserId,
        perfil: limpaPerfil
      })
    );
    if (limpaUrl) {
      localStorage.setItem(CRM_URL_KEY, limpaUrl);
      setCookie(CRM_URL_KEY, limpaUrl, 90);
    }
    if (limpaKey) {
      localStorage.setItem(CRM_ANON_KEY, limpaKey);
      setCookie(CRM_ANON_KEY, limpaKey, 90);
    }
    if (limpaEmail) {
      localStorage.setItem(CRM_EMAIL_KEY, limpaEmail);
      setCookie(CRM_EMAIL_KEY, limpaEmail, 90);
    }
    if (limpaUserId) {
      localStorage.setItem(CRM_USER_ID_KEY, limpaUserId);
      setCookie(CRM_USER_ID_KEY, limpaUserId, 90);
    }
    if (limpaPerfil) {
      localStorage.setItem(CRM_PERFIL_KEY, limpaPerfil);
      setCookie(CRM_PERFIL_KEY, limpaPerfil, 90);
    }
  }

  function lerSessaoSupabaseSalva() {
    if (sessaoMemoria && sessaoMemoria.accessToken) {
      return sessaoMemoria;
    }

    const cfg = lerConfigSalva();
    let token = "";
    let email = cfg.email;
    let userId = cfg.userId;
    let perfil = cfg.perfil;
    let expiresAt = 0;

    if (window.SupraversoAuth && typeof window.SupraversoAuth.getAccessToken === "function") {
      token = window.SupraversoAuth.getAccessToken() || "";
    }

    const sessaoRaw =
      localStorage.getItem(CRM_SESSION_KEY) ||
      getCookie(CRM_SESSION_KEY) ||
      "";
    if (sessaoRaw) {
      try {
        const parsed = JSON.parse(sessaoRaw);
        if (parsed) {
          token = token || parsed.access_token || "";
          email = parsed.email || email;
          userId = parsed.user_id || parsed.userId || userId;
          perfil = parsed.perfil || perfil;
          expiresAt = Number(parsed.expires_at || 0);
        }
      } catch (_) {}
    }

    token =
      token ||
      localStorage.getItem(CRM_TOKEN_KEY) ||
      getCookie(CRM_TOKEN_KEY) ||
      sessionStorage.getItem(CRM_TOKEN_KEY) ||
      "";

    const agoraSeg = Math.floor(Date.now() / 1000);
    if (expiresAt && agoraSeg >= expiresAt - 30) {
      return null;
    }

    if (!cfg.url || !cfg.anonKey || !token) {
      return null;
    }

    sessaoMemoria = {
      baseUrl: cfg.url,
      url: cfg.url,
      anonKey: cfg.anonKey,
      accessToken: token,
      email,
      userId,
      perfil
    };
    return sessaoMemoria;
  }

  function salvarSessaoSupabase(sessao) {
    if (!sessao) return;
    const baseUrl = String(sessao.baseUrl || sessao.url || lerConfigSalva().url || "").trim().replace(/\/+$/, "");
    const anonKey = String(sessao.anonKey || lerConfigSalva().anonKey || "").trim();
    sessaoMemoria = {
      ...sessao,
      baseUrl,
      url: baseUrl,
      anonKey
    };
    if (baseUrl || anonKey || sessao.email || sessao.userId || sessao.perfil) {
      salvarConfig(
        baseUrl || lerConfigSalva().url,
        anonKey || lerConfigSalva().anonKey,
        sessao.email || lerConfigSalva().email,
        sessao.userId || lerConfigSalva().userId,
        sessao.perfil || lerConfigSalva().perfil
      );
    }
    if (sessao.accessToken) {
      localStorage.setItem(CRM_TOKEN_KEY, sessao.accessToken);
      setCookie(CRM_TOKEN_KEY, sessao.accessToken, 7);
    }
    if (sessao.email) {
      localStorage.setItem(CRM_EMAIL_KEY, sessao.email);
      setCookie(CRM_EMAIL_KEY, sessao.email, 90);
    }
    if (sessao.userId) {
      localStorage.setItem(CRM_USER_ID_KEY, sessao.userId);
      setCookie(CRM_USER_ID_KEY, sessao.userId, 90);
    }
    if (sessao.perfil) {
      localStorage.setItem(CRM_PERFIL_KEY, sessao.perfil);
      setCookie(CRM_PERFIL_KEY, sessao.perfil, 90);
    }
    const payloadSessao = {
      access_token: sessao.accessToken || "",
      email: sessao.email || "",
      user_id: sessao.userId || "",
      perfil: sessao.perfil || "",
      expires_at: Number(sessao.expiresAt || sessao.expires_at || 0)
    };
    localStorage.setItem(CRM_SESSION_KEY, JSON.stringify(payloadSessao));
    setCookie(CRM_SESSION_KEY, JSON.stringify(payloadSessao), 7);
  }

  function limparSessaoSupabase() {
    sessaoMemoria = null;
    try {
      localStorage.removeItem(CRM_TOKEN_KEY);
      localStorage.removeItem(CRM_SESSION_KEY);
      sessionStorage.removeItem(CRM_TOKEN_KEY);
      deleteCookie(CRM_TOKEN_KEY);
      deleteCookie(CRM_SESSION_KEY);
    } catch (_) {}
  }

  function estaDesbloqueado() {
    return (
      localStorage.getItem(STORAGE_PCP_UNLOCK) === "1" ||
      getCookie(STORAGE_PCP_UNLOCK) === "1" ||
      sessionStorage.getItem(STORAGE_PCP_UNLOCK) === "1"
    );
  }

  function marcarDesbloqueado(ativo) {
    if (ativo) {
      localStorage.setItem(STORAGE_PCP_UNLOCK, "1");
      setCookie(STORAGE_PCP_UNLOCK, "1", 7);
      sessionStorage.setItem(STORAGE_PCP_UNLOCK, "1");
    } else {
      marcarDesbloqueadoLimpo();
    }
  }

  function marcarDesbloqueadoLimpo() {
    sessaoMemoria = null;
    try {
      localStorage.removeItem(STORAGE_PCP_UNLOCK);
      sessionStorage.removeItem(STORAGE_PCP_UNLOCK);
      deleteCookie(STORAGE_PCP_UNLOCK);
      localStorage.removeItem(CRM_TOKEN_KEY);
      localStorage.removeItem(CRM_SESSION_KEY);
      sessionStorage.removeItem(CRM_TOKEN_KEY);
      deleteCookie(CRM_TOKEN_KEY);
      deleteCookie(CRM_SESSION_KEY);
    } catch (_) {}
  }

  function exigirAcessoPcp(redirectUrl = "index.html") {
    const sessao = lerSessaoSupabaseSalva();
    if (!estaDesbloqueado() || !sessao || !sessao.accessToken) {
      marcarDesbloqueadoLimpo();
      window.location.replace(redirectUrl);
      return null;
    }
    return sessao;
  }

  function formatarMoeda(valor) {
    const num = Number(valor || 0);
    return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function formatarNumero(valor, decimais = 2) {
    const num = Number(valor || 0);
    return num.toLocaleString("pt-BR", {
      minimumFractionDigits: decimais,
      maximumFractionDigits: decimais
    });
  }

  function escaparHtml(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function montarHeadersAuth(apiKey, bearerToken = "") {
    const headers = {
      "Content-Type": "application/json",
      "apikey": apiKey
    };
    const token = String(bearerToken || "").trim();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    } else if (apiKey && !String(apiKey).startsWith("sb_publishable_")) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }
    return headers;
  }

  function resolverContextoRest(cfg) {
    const salva = lerConfigSalva();
    const sessao = sessaoMemoria || {};
    const fonte = cfg || sessao;
    const baseUrl = String(fonte.baseUrl || fonte.url || sessao.baseUrl || salva.url || "").trim().replace(/\/+$/, "");
    const anonKey = String(fonte.anonKey || sessao.anonKey || salva.anonKey || "").trim();
    const accessToken = String(fonte.accessToken || sessao.accessToken || "").trim();
    if (!baseUrl || !anonKey) {
      throw new Error("Configuração Supabase (URL / chave pública) ausente para operação no PCP.");
    }
    return { baseUrl, anonKey, accessToken };
  }

  async function autenticarSupabase(url, anonKey, email, password, extraMeta = {}) {
    const baseUrl = String(url || "").trim().replace(/\/+$/, "");
    const resp = await fetch(`${baseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: montarHeadersAuth(anonKey, anonKey),
      body: JSON.stringify({ email, password })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.access_token) {
      throw new Error(data.error_description || data.msg || "Falha no login do Supabase.");
    }
    const sessao = {
      baseUrl,
      url: baseUrl,
      anonKey,
      accessToken: data.access_token,
      email: data.user?.email || email,
      userId: data.user?.id || extraMeta.userId || "",
      perfil: extraMeta.perfil || localStorage.getItem(CRM_PERFIL_KEY) || getCookie(CRM_PERFIL_KEY) || "",
      expiresAt: Number(data.expires_at || 0)
    };
    salvarSessaoSupabase(sessao);
    return sessao;
  }

  function decodificarJwtPayload(token) {
    try {
      const partes = String(token || "").split(".");
      if (partes.length < 2) return null;
      const base64 = partes[1].replace(/-/g, "+").replace(/_/g, "/");
      const pad = base64.length % 4 ? "=".repeat(4 - (base64.length % 4)) : "";
      const jsonStr = atob(base64 + pad);
      return JSON.parse(jsonStr);
    } catch (_) {
      return null;
    }
  }

  function identificarAutorAtual(cfg) {
    const salva = lerConfigSalva();
    const sessao = lerSessaoSupabaseSalva() || sessaoMemoria || {};
    const fonte = cfg || sessao;
    const token = fonte.accessToken || sessao.accessToken || "";
    const jwt = decodificarJwtPayload(token) || {};
    const email = (
      fonte.email ||
      sessao.email ||
      salva.email ||
      jwt.email ||
      localStorage.getItem(CRM_EMAIL_KEY) ||
      getCookie(CRM_EMAIL_KEY) ||
      ""
    ).trim();
    const userId = (
      fonte.userId ||
      sessao.userId ||
      salva.userId ||
      jwt.sub ||
      localStorage.getItem(CRM_USER_ID_KEY) ||
      getCookie(CRM_USER_ID_KEY) ||
      ""
    ).trim();
    const perfil = (
      fonte.perfil ||
      sessao.perfil ||
      salva.perfil ||
      jwt.role ||
      localStorage.getItem(CRM_PERFIL_KEY) ||
      getCookie(CRM_PERFIL_KEY) ||
      ""
    ).trim();

    return {
      usuario_email: email || (userId ? `user:${userId}` : "desconhecido"),
      usuario_id: userId || "",
      perfil: perfil || "pcp"
    };
  }

  function normalizarValorAudit(val) {
    if (val === undefined) return null;
    if (val === null) return null;
    if (typeof val === "object") {
      try {
        return JSON.parse(JSON.stringify(val));
      } catch (_) {
        return String(val);
      }
    }
    return val;
  }

  function calcularDiffCampos(antesObj, depoisObj) {
    const diff = {};
    if (!antesObj || typeof antesObj !== "object" || !depoisObj || typeof depoisObj !== "object") {
      return diff;
    }
    const chaves = new Set([...Object.keys(antesObj), ...Object.keys(depoisObj)]);
    chaves.forEach((k) => {
      if (k === "atualizado_em" || k === "updated_at") return;
      const a = normalizarValorAudit(antesObj[k]);
      const d = normalizarValorAudit(depoisObj[k]);
      if (JSON.stringify(a) !== JSON.stringify(d)) {
        diff[k] = { antes: a, depois: d };
      }
    });
    return diff;
  }

  function lerLogsAuditoriaLocais() {
    try {
      const raw = localStorage.getItem(STORAGE_AUDIT_LOG);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function salvarLogAuditoriaLocal(entrada) {
    try {
      const atuais = lerLogsAuditoriaLocais();
      atuais.unshift(entrada);
      const limitado = atuais.slice(0, 500);
      localStorage.setItem(STORAGE_AUDIT_LOG, JSON.stringify(limitado));
    } catch (_) {}
  }

  async function registrarLogModificacao(cfg, evento = {}) {
    const autor = identificarAutorAtual(cfg);
    const agoraIso = new Date().toISOString();
    const pagina =
      evento.pagina ||
      (typeof document !== "undefined" && document.body ? document.body.dataset.pcpPage : "") ||
      (typeof window !== "undefined" && window.location ? window.location.pathname.split("/").pop() : "") ||
      "pcp";

    const entrada = {
      id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      criado_em: agoraIso,
      pagina,
      tabela: String(evento.tabela || ""),
      registro_id: evento.registro_id !== undefined && evento.registro_id !== null ? String(evento.registro_id) : "",
      acao: String(evento.acao || "MODIFICACAO").toUpperCase(),
      usuario_email: evento.usuario_email || autor.usuario_email,
      usuario_id: evento.usuario_id || autor.usuario_id,
      perfil: evento.perfil || autor.perfil,
      resumo: evento.resumo || "",
      alteracoes: evento.alteracoes || {},
      dados_anteriores: evento.dados_anteriores !== undefined ? normalizarValorAudit(evento.dados_anteriores) : null,
      dados_novos: evento.dados_novos !== undefined ? normalizarValorAudit(evento.dados_novos) : null
    };

    salvarLogAuditoriaLocal(entrada);

    if (logRemotoDisponivel === false) {
      return entrada;
    }

    try {
      const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
      if (!accessToken) {
        return entrada;
      }
      const resp = await fetch(`${baseUrl}/rest/v1/pcp_logs_auditoria`, {
        method: "POST",
        headers: {
          ...montarHeadersAuth(anonKey, accessToken),
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          criado_em: entrada.criado_em,
          pagina: entrada.pagina,
          tabela: entrada.tabela,
          registro_id: entrada.registro_id,
          acao: entrada.acao,
          usuario_email: entrada.usuario_email,
          usuario_id: entrada.usuario_id,
          perfil: entrada.perfil,
          resumo: entrada.resumo,
          alteracoes: entrada.alteracoes,
          dados_anteriores: entrada.dados_anteriores,
          dados_novos: entrada.dados_novos
        })
      });
      if (resp.ok) {
        logRemotoDisponivel = true;
      } else if (resp.status === 404) {
        logRemotoDisponivel = false;
      }
    } catch (_) {
      // Mantém registro local com segurança caso a tabela remota ainda não exista
    }

    return entrada;
  }

  async function buscarLogsAuditoria(cfg, filtros = {}) {
    const locais = lerLogsAuditoriaLocais();
    let remotos = [];

    if (logRemotoDisponivel !== false) {
      try {
        const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
        if (accessToken) {
          const params = ["order=criado_em.desc", "limit=200"];
          if (filtros.tabela) params.push(`tabela=eq.${encodeURIComponent(filtros.tabela)}`);
          if (filtros.registro_id) params.push(`registro_id=eq.${encodeURIComponent(filtros.registro_id)}`);
          const resp = await fetch(`${baseUrl}/rest/v1/pcp_logs_auditoria?${params.join("&")}`, {
            method: "GET",
            headers: {
              "apikey": anonKey,
              "Authorization": `Bearer ${accessToken}`
            }
          });
          if (resp.ok) {
            logRemotoDisponivel = true;
            const dados = await resp.json().catch(() => []);
            if (Array.isArray(dados)) remotos = dados;
          } else if (resp.status === 404) {
            logRemotoDisponivel = false;
          }
        }
      } catch (_) {}
    }

    const mapa = new Map();
    [...remotos, ...locais].forEach((item) => {
      const chave = item.id || `${item.criado_em}_${item.tabela}_${item.registro_id}_${item.acao}`;
      if (!mapa.has(chave)) mapa.set(chave, item);
    });

    let lista = Array.from(mapa.values()).sort((a, b) =>
      String(b.criado_em || "").localeCompare(String(a.criado_em || ""))
    );

    if (filtros.tabela) {
      lista = lista.filter((x) => String(x.tabela || "") === String(filtros.tabela));
    }
    if (filtros.registro_id) {
      lista = lista.filter((x) => String(x.registro_id || "") === String(filtros.registro_id));
    }
    if (filtros.usuario) {
      const u = String(filtros.usuario).toLowerCase();
      lista = lista.filter((x) => String(x.usuario_email || "").toLowerCase().includes(u));
    }
    return lista;
  }

  async function chamarRpcPcp(cfg, fnName, params = {}) {
    const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
    const resp = await fetch(`${baseUrl}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: montarHeadersAuth(anonKey, accessToken),
      body: JSON.stringify(params || {})
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(errText || `Erro ao executar ${fnName}`);
    }
    const text = await resp.text().catch(() => "");
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch (_) {
      return text;
    }
  }

  async function buscarTabelaPcp(cfg, tabela, queryParams = "") {
    const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
    const sufixo = queryParams ? `?${queryParams}` : "";
    const headers = {
      "apikey": anonKey
    };
    if (accessToken) {
      headers["Authorization"] = `Bearer ${accessToken}`;
    } else if (anonKey && !String(anonKey).startsWith("sb_publishable_")) {
      headers["Authorization"] = `Bearer ${anonKey}`;
    }
    const resp = await fetch(`${baseUrl}/rest/v1/${tabela}${sufixo}`, {
      method: "GET",
      headers
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`Falha ao ler ${tabela}: ${errText || resp.status}`);
    }
    return resp.json();
  }

  async function buscarRegistroAtualPorId(cfg, tabela, id) {
    try {
      const rows = await buscarTabelaPcp(cfg, tabela, `id=eq.${encodeURIComponent(id)}&limit=1`);
      return Array.isArray(rows) && rows.length ? rows[0] : null;
    } catch (_) {
      return null;
    }
  }

  async function inserirRegistroPcp(cfg, tabela, payload, meta = {}) {
    const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
    const resp = await fetch(`${baseUrl}/rest/v1/${tabela}`, {
      method: "POST",
      headers: {
        ...montarHeadersAuth(anonKey, accessToken),
        "Prefer": "return=representation"
      },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`Falha ao inserir em ${tabela}: ${errText || resp.status}`);
    }
    const resultado = await resp.json();
    const criado = Array.isArray(resultado) ? resultado[0] : resultado;
    const regId = criado && criado.id !== undefined ? criado.id : (meta.registro_id || "");

    if (tabela !== "pcp_logs_auditoria") {
      await registrarLogModificacao(cfg, {
        pagina: meta.pagina,
        tabela,
        registro_id: regId,
        acao: "CRIAR",
        resumo: meta.resumo || `Criado registro em ${tabela}`,
        alteracoes: {},
        dados_anteriores: null,
        dados_novos: criado || payload
      });
    }

    return resultado;
  }

  async function atualizarRegistroPcp(cfg, tabela, id, payload, meta = {}) {
    const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
    const registroAnterior = meta.dados_anteriores !== undefined
      ? meta.dados_anteriores
      : (tabela !== "pcp_logs_auditoria" ? await buscarRegistroAtualPorId(cfg, tabela, id) : null);

    const resp = await fetch(`${baseUrl}/rest/v1/${tabela}?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        ...montarHeadersAuth(anonKey, accessToken),
        "Prefer": "return=representation"
      },
      body: JSON.stringify(payload)
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`Falha ao atualizar ${tabela}: ${errText || resp.status}`);
    }
    const resultado = await resp.json();
    const atualizado = Array.isArray(resultado) ? resultado[0] : resultado;

    if (tabela !== "pcp_logs_auditoria") {
      const alterado = calcularDiffCampos(registroAnterior || {}, atualizado || payload);
      await registrarLogModificacao(cfg, {
        pagina: meta.pagina,
        tabela,
        registro_id: id,
        acao: "ATUALIZAR",
        resumo: meta.resumo || `Atualizado registro ${id} em ${tabela}`,
        alteracoes: alterado,
        dados_anteriores: registroAnterior,
        dados_novos: atualizado || payload
      });
    }

    return resultado;
  }

  async function excluirRegistroPcp(cfg, tabela, id, meta = {}) {
    const { baseUrl, anonKey, accessToken } = resolverContextoRest(cfg);
    const registroAnterior = meta.dados_anteriores !== undefined
      ? meta.dados_anteriores
      : (tabela !== "pcp_logs_auditoria" ? await buscarRegistroAtualPorId(cfg, tabela, id) : null);

    const resp = await fetch(`${baseUrl}/rest/v1/${tabela}?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: montarHeadersAuth(anonKey, accessToken)
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`Falha ao excluir de ${tabela}: ${errText || resp.status}`);
    }

    if (tabela !== "pcp_logs_auditoria") {
      await registrarLogModificacao(cfg, {
        pagina: meta.pagina,
        tabela,
        registro_id: id,
        acao: "EXCLUIR",
        resumo: meta.resumo || `Excluído registro ${id} de ${tabela}`,
        alteracoes: {},
        dados_anteriores: registroAnterior,
        dados_novos: null
      });
    }

    return true;
  }

  window.SupraversoPCP = {
    STORAGE_CFG,
    STORAGE_PCP_UNLOCK,
    STORAGE_TEMA,
    STORAGE_AUDIT_LOG,
    aplicarTema,
    aplicarTemaSalvo,
    alternarTema,
    lerConfigSalva,
    salvarConfig,
    lerSessaoSupabaseSalva,
    salvarSessaoSupabase,
    limparSessaoSupabase,
    estaDesbloqueado,
    marcarDesbloqueado,
    exigirAcessoPcp,
    formatarMoeda,
    formatarNumero,
    escaparHtml,
    identificarAutorAtual,
    calcularDiffCampos,
    registrarLogModificacao,
    buscarLogsAuditoria,
    autenticarSupabase,
    chamarRpcPcp,
    buscarTabelaPcp,
    inserirRegistroPcp,
    atualizarRegistroPcp,
    excluirRegistroPcp
  };
})(window);

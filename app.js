// =========================================================
// Financeiro JBC ELETRO — Regras de Negocio e Dashboard
// =========================================================

const DEFAULT_USERS = ["Allyson", "Jeremias", "Izabela", "Johnathan"];

const DEFAULT_PLATFORMS = [
  { name: "Facebook", user: "", bg: "#2f5597", color: "#ffffff" },
  { name: "Mercado Livre JBC", user: "Allyson", bg: "#fff200", color: "#111111" },
  { name: "Mercado Livre Jeremias", user: "Jeremias", bg: "#f2c94c", color: "#111111" },
  { name: "Mercado Livre Izabela", user: "Izabela", bg: "#f7dc6f", color: "#111111" },
  { name: "Shopee JBC", user: "Allyson", bg: "#f44336", color: "#ffffff" },
  { name: "Shopee Allyson", user: "Allyson", bg: "#ff6d00", color: "#ffffff" },
  { name: "Shopee Izabela", user: "Izabela", bg: "#ff6d00", color: "#ffffff" },
  { name: "Shopee Jeremias", user: "Jeremias", bg: "#994d00", color: "#ffffff" },
  { name: "Shopee Johnathan", user: "Johnathan", bg: "#d96b6b", color: "#ffffff" },
  { name: "Amazon JBC", user: "Allyson", bg: "#424242", color: "#ffffff" },
  { name: "Amazon Allyson", user: "Allyson", bg: "#1a1446", color: "#ffffff" },
  { name: "Amazon Jeremias", user: "Jeremias", bg: "#1a1a1a", color: "#ffffff" },
  { name: "TikTok JBC", user: "Allyson", bg: "#010101", color: "#ffffff" }
];

// Dados iniciais de demonstracao (iguais a foto de referencia)
const DEMO_SUMMARY = [
  { name: "Facebook", faturamento: 17637.0, descontos: 0, recebido: 3891.3, lucroBruto: 3891.3, comissao: 0, lucroLiq: 3891.3, qtd: 0 },
  { name: "Mercado Livre JBC", faturamento: 14996.82, descontos: 897.29, recebido: 9326.73, lucroBruto: 1049.91, comissao: 262.48, lucroLiq: 787.43, qtd: 103 },
  { name: "Mercado Livre Jeremias", faturamento: 24191.82, descontos: 304.8, recebido: 17387.01, lucroBruto: 2479.29, comissao: 619.82, lucroLiq: 1859.47, qtd: 37 },
  { name: "Mercado Livre Izabela", faturamento: 11369.5, descontos: 268.96, recebido: 7028.27, lucroBruto: -133.46, comissao: -33.36, lucroLiq: -100.09, qtd: 42 },
  { name: "Shopee JBC", faturamento: 66576.67, descontos: 2070.83, recebido: 51635.44, lucroBruto: 9606.81, comissao: 2401.7, lucroLiq: 7205.11, qtd: 242 },
  { name: "Shopee Allyson", faturamento: 1304.3, descontos: 32.02, recebido: 1009.51, lucroBruto: 323.99, comissao: 81.0, lucroLiq: 242.99, qtd: 5 },
  { name: "Shopee Izabela", faturamento: 10661.65, descontos: 394.47, recebido: 8011.84, lucroBruto: 1246.58, comissao: 311.64, lucroLiq: 934.93, qtd: 46 },
  { name: "Shopee Jeremias", faturamento: 11188.34, descontos: 187.25, recebido: 8286.02, lucroBruto: 878.77, comissao: 219.69, lucroLiq: 659.08, qtd: 23 },
  { name: "Shopee Johnathan", faturamento: 5359.09, descontos: 172.9, recebido: 3915.66, lucroBruto: 725.07, comissao: 181.27, lucroLiq: 543.8, qtd: 27 },
  { name: "Amazon JBC", faturamento: 39709.79, descontos: 723.62, recebido: 28785.04, lucroBruto: 4739.67, comissao: 1184.92, lucroLiq: 3554.75, qtd: 113 },
  { name: "Amazon Allyson", faturamento: 8265.0, descontos: 294.57, recebido: 5666.64, lucroBruto: 656.07, comissao: 164.02, lucroLiq: 492.05, qtd: 46 },
  { name: "Amazon Jeremias", faturamento: 34812.59, descontos: 518.7, recebido: 23630.3, lucroBruto: 4260.38, comissao: 1065.09, lucroLiq: 3195.28, qtd: 81 },
  { name: "TikTok JBC", faturamento: 0, descontos: 0, recebido: 0, lucroBruto: 0, comissao: 0, lucroLiq: 0, qtd: 0 }
];

const DEFAULT_COLUMNS = [
  { key: "name", label: "Plataforma", type: "text" },
  { key: "qtd", label: "Qtd", type: "number" },
  { key: "faturamento", label: "Faturamento", type: "currency" },
  { key: "taxas", label: "Taxas", type: "currency" },
  { key: "recebido", label: "Recebido", type: "currency" },
  { key: "custo", label: "Custo", type: "currency" },
  { key: "descontos", label: "Imposto", type: "currency" },
  { key: "custosOp", label: "Logística", type: "currency" },
  { key: "juros", label: "Juros", type: "currency" },
  { key: "totalDescontos", label: "Descontos", type: "currency" },
  { key: "lucroBruto", label: "Lucro Bruto", type: "currency" },
  { key: "comissao", label: "Comissão", type: "currency" },
  { key: "lucroLiq", label: "Lucro Líquido", type: "currency" },
  { key: "margem", label: "Margem", type: "percent" }
];

const DEFAULT_DETAIL_COLUMNS = [
  { key: "unid", label: "Unid" },
  { key: "produto", label: "Produto (SKU)" },
  { key: "preco", label: "Preço" },
  { key: "taxaVal", label: "Taxa R$" },
  { key: "recebido", label: "Recebido" },
  { key: "lucroBruto", label: "Lucro Bruto" },
  { key: "imposto", label: "Imposto" },
  { key: "logistica", label: "Logística" },
  { key: "juros", label: "Juros" },
  { key: "lucroBrReal", label: "Lucro Bruto" },
  { key: "comissao", label: "Comissão" },
  { key: "lucroLiq", label: "Lucro Liq" },
  { key: "p", label: "P" },
  { key: "pedido", label: "Pedido" },
  { key: "situacao", label: "Situação" },
  { key: "entrega", label: "Entrega" },
  { key: "vendedor", label: "Vendedor" },
  { key: "data", label: "Data" },
  { key: "rastreio", label: "Rastreio" },
  { key: "margem", label: "Margem" }
];

const MONTH_MAP = {
  Dez26: 12,
  Jan: 1, Fev: 2, Mar: 3, Abr: 4, Mai: 5, Jun: 6,
  Jul: 7, Ago: 8, Set: 9, Out: 10, Nov: 11, Dez: 12
};

// Estado da aplicacao
const state = {
  activeMonth: "Jan",
  monthsSummary: [],
  users: [...DEFAULT_USERS],
  platforms: DEFAULT_PLATFORMS.map(p => ({ ...p })),
  columnOrder: DEFAULT_COLUMNS.map(c => c.key),
  detailColumnOrder: DEFAULT_DETAIL_COLUMNS.map(c => c.key),
  detailHiddenCols: [],
  sortKey: null,
  sortDir: null, // 'desc' | 'asc' | null
  activePlatform: null,
  detailSortKey: null,
  detailSortDir: null,
  saveQueue: Promise.resolve(),
  pendingSaves: 0,
  gasUrl: "https://script.google.com/macros/s/AKfycbx_T4Hc7kJIviJGTrEO-FbzZrd_l8JSLndrImOy44I6NZbuaFemDz8dazpRfwhAYHon/exec",
  costMap: {},        // { sku_normalizado: custo }
  skuList: [],        // SKUs validos da Coluna S (JBC_ELETRO_2027)
  existingOrders: new Set(),
  incomeRows: [],
  bulkQueue: [],      // [{ id, fileName, type, platform, rows, count }]
  salesMap: {},       // { cod_pedido: { sku, loja, liqMkt } }
  upsellerMap: {},    // { cod_pedido: metodo_envio }
  upsellerSkuMap: {}, // { cod_pedido: sku_armazem }
  upsellerQtyMap: {}, // { cod_pedido: quantidade }
  upsellerRowCountMap: {}, // { cod_pedido: qtd_linhas_no_upseller }
  upsellerPriceMap: {}, // { cod_pedido: valor_total_produtos }
  returnsMap: {},     // { cod_pedido: { pedido, plataforma, status, solucao, motivo, sku, valorFinal } }
  amazonRefundFeeMap: {}, // { cod_pedido: estorno_tarifa_amazon }
  importChecklist: {}, // { [month]: { _oquesobra, _upseller, [platform]: { sales, returns } } }
  noteData: { notes: [], envioProprioMap: {} },
  envioProprioApplied: {}, // { [pedido]: { originalRecebido, fretePago } }
  platformSkuHints: {}, // { cod_pedido: sku_da_plataforma }
  userEditedFields: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_user_edited_fields_v1") || "{}"); } catch { return {}; }
  })(),
  qtySuggestionDismissed: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_qty_dismissed_v1") || "{}"); } catch { return {}; }
  })(),
  hiddenHomeCols: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_home_hidden_cols_v1") || "[]"); } catch { return []; }
  })(),
  shopeeAceleraMap: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_shopee_acelera_v1") || "{}"); } catch { return {}; }
  })(),
  upsellerTrackToOrderMap: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_upseller_track_map_v1") || "{}"); } catch { return {}; }
  })(),
  orderToTrackMap: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_order_to_track_map_v1") || "{}"); } catch { return {}; }
  })(),
  m10AppliedMap: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_m10_applied_v1") || "{}"); } catch { return {}; }
  })(),
  m10Avulsos: (() => {
    try { return JSON.parse(localStorage.getItem("jbc_m10_avulsos_v1") || "[]"); } catch { return []; }
  })(),
  processedOrders: [],
  usingDemo: true
};

// Regra de cores da Margem (Foto 2):
// < 5%: Vermelho | ate 9,99%: Laranja | ate 11,99%: Amarelo | ate 19,99%: Verde | >= 20%: Azul
function getMarginColorClass(margemDecimal) {
  const pct = (Number(margemDecimal) || 0) * 100;
  if (Math.abs(pct) < 0.005) return "";
  if (pct < 5) return "margin-red";
  if (pct < 10) return "margin-orange";
  if (pct < 12) return "margin-yellow";
  if (pct < 20) return "margin-green";
  return "margin-blue";
}

const COPY_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

// Pop-up de conclusao de tarefa e confirmacao (mesmo padrao visual)
let popupConfirmResolver = null;

function showPopup(title, message, isError = false) {
  const overlay = document.getElementById("app-popup-overlay");
  const iconEl = document.getElementById("popup-icon");
  const titleEl = document.getElementById("popup-title");
  const msgEl = document.getElementById("popup-message");
  const cancelBtn = document.getElementById("popup-cancel-btn");
  const okBtn = document.getElementById("popup-close-btn");
  if (!overlay) return;

  popupConfirmResolver = null;
  iconEl.textContent = isError ? "!" : "✓";
  iconEl.classList.toggle("error", isError);
  titleEl.textContent = title;
  msgEl.textContent = message;
  if (cancelBtn) cancelBtn.hidden = true;
  if (okBtn) okBtn.textContent = "OK";
  overlay.hidden = false;
}

function showConfirmPopup(title, message, confirmLabel = "Confirmar") {
  return new Promise(resolve => {
    const overlay = document.getElementById("app-popup-overlay");
    const iconEl = document.getElementById("popup-icon");
    const titleEl = document.getElementById("popup-title");
    const msgEl = document.getElementById("popup-message");
    const cancelBtn = document.getElementById("popup-cancel-btn");
    const okBtn = document.getElementById("popup-close-btn");
    if (!overlay) {
      resolve(true);
      return;
    }

    popupConfirmResolver = resolve;
    iconEl.textContent = "?";
    iconEl.classList.remove("error");
    titleEl.textContent = title;
    msgEl.textContent = message;
    if (cancelBtn) cancelBtn.hidden = false;
    if (okBtn) okBtn.textContent = confirmLabel;
    overlay.hidden = false;
  });
}

function closePopupWithResult(result) {
  document.getElementById("app-popup-overlay").hidden = true;
  if (popupConfirmResolver) {
    const fn = popupConfirmResolver;
    popupConfirmResolver = null;
    fn(result);
  }
}

document.getElementById("popup-close-btn").addEventListener("click", () => closePopupWithResult(true));
document.getElementById("popup-cancel-btn")?.addEventListener("click", () => closePopupWithResult(false));

document.getElementById("app-popup-overlay").addEventListener("click", e => {
  if (e.target.id === "app-popup-overlay") {
    closePopupWithResult(false);
  }
});

// Formatadores BR
function formatBRL(value, showDashIfZero = false) {
  if (showDashIfZero && (!value || Math.abs(value) < 0.005)) return "-";
  const num = Number(value) || 0;
  const abs = Math.abs(num).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return num < 0 ? `-R$ ${abs}` : `R$ ${abs}`;
}

function formatPct(value) {
  const num = Number(value) || 0;
  return `${(num * 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}%`;
}

function normalizeHeader(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function cleanOrderId(val) {
  return String(val || "")
    .replace(/^="?|"?$/g, "")
    .replace(/="/g, "")
    .replace(/"/g, "")
    .trim();
}

function normalizeDeliveryName(env) {
  const raw = String(env || "").trim();
  if (!raw) return "";
  const norm = normalizeHeader(raw);
  if (norm.includes("mercado") && norm.includes("agencia")) return "Agência";
  if (norm.includes("mercado") && (norm.includes("fufillment") || norm.includes("fulfillment"))) return "Full";
  if (norm.includes("mercado") && norm.includes("flex")) return "Flex";
  return raw;
}

function parseNumber(val) {
  if (typeof val === "number") return val;
  if (val === null || val === undefined || val === "") return 0;
  let s = String(val).replace(/R\$/g, "").replace(/\s+/g, "").trim();
  if (s.includes(",") && s.includes(".")) {
    if (s.lastIndexOf(".") > s.lastIndexOf(",")) {
      // Formato americano: 1,234.56
      s = s.replace(/,/g, "");
    } else {
      // Formato brasileiro: 1.234,56
      s = s.replace(/\./g, "").replace(",", ".");
    }
  } else if (s.includes(",")) {
    // Formato brasileiro: 35,28
    s = s.replace(",", ".");
  }
  const n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

// =========================================================
// RENDERIZACAO DA TABELA MARKETPLACES
// =========================================================
function buildSummaryFromOrders(orders) {
  const map = {};
  state.platforms.forEach(p => {
    map[p.name] = {
      name: p.name,
      faturamento: 0,
      fatEfetivado: 0,
      taxas: 0,
      recebido: 0,
      custo: 0,
      descontos: 0,
      custosOp: 0,
      lucroBruto: 0,
      comissao: 0,
      lucroLiq: 0,
      qtd: 0
    };
  });

  const rates = computeGlobalRates(orders);
  const { taxRate } = rates;

  orders.forEach(o => {
    if (isGhostEmptyOrder(o)) return;
    const key = map[o.marketplace] ? o.marketplace : (state.platforms[0]?.name || "Shopee JBC");
    const row = map[key];
    if (!row) return;
    const preco = Number(o.preco || 0);
    const rec = Number(o.recebido || 0);
    const retInfo = state.returnsMap ? state.returnsMap[o.pedido] : null;
    const isCanceled = rec <= 0 || (retInfo && /aprovada|autorizada|reembolso/i.test(String(retInfo.status || "")));

    // Custo dos produtos e Custo logistico (Entrega Direta/Flex nao paga Entrega Local)
    const skuK = String(o.produto || "").trim().toLowerCase();
    const unitC = Number(o.custoUnit || 0) || (skuK ? Number(state.costMap[skuK] || 0) : 0);
    const custoPedido = unitC * (Number(o.unid || 1) || 1);
    const isFacebook = String(o.marketplace || "").trim().toLowerCase() === "facebook";
    const custoLog = isFacebook ? 0 : getOrderLogisticsCost(o, custoPedido, isCanceled, rates);
    const jurosPedido = (!isCanceled && !isFacebook && custoPedido > 0) ? (custoPedido * (rates.jurosRate || 0)) : 0;
    const taxPedido = (!isCanceled && !isFacebook && preco > 0) ? (preco * taxRate) : 0;
    const lbReal = Number(o.lucroBruto || 0) - taxPedido - custoLog - jurosPedido;
    const comAjustada = lbReal * 0.25;
    const llAjustado = lbReal - comAjustada;

    const m10 = state.m10AppliedMap ? state.m10AppliedMap[o.pedido] : null;
    const ep = state.envioProprioApplied ? state.envioProprioApplied[o.pedido] : null;
    const freteM10Ep = m10 ? Number(m10.freteM10 || 0) : (ep ? Number(ep.fretePago || 0) : 0);
    const recPlataforma = (m10 && m10.originalRecebido !== undefined)
      ? Number(m10.originalRecebido)
      : ((ep && ep.originalRecebido !== undefined) ? Number(ep.originalRecebido) : rec);

    row.faturamento += preco;
    if (!isCanceled && !isFacebook && preco > 0) row.fatEfetivado += preco;
    row.recebido += recPlataforma;
    row.custo += custoPedido;
    row.custosOp += custoLog;
    row.juros = (row.juros || 0) + jurosPedido;
    row.m10Ep = (row.m10Ep || 0) + freteM10Ep;
    row.lucroBruto += lbReal;
    row.comissao += comAjustada;
    row.lucroLiq += llAjustado;
    row.qtd += o.unid;
  });

  // Taxas = Faturamento - Recebido | Imposto (descontos) = Imposto proporcional ao Faturamento Efetivado (sem Facebook)
  const rows = state.platforms.map(p => map[p.name]);
  rows.forEach(r => {
    const isFb = String(r.name || "").trim().toLowerCase() === "facebook";
    r.taxas = Math.max(0, r.faturamento - r.recebido);
    r.descontos = isFb ? 0 : Number((r.fatEfetivado * taxRate).toFixed(2));
    r.custosOp = Number(r.custosOp.toFixed(2));
    r.juros = Number((r.juros || 0).toFixed(2));
    r.m10Ep = Number((r.m10Ep || 0).toFixed(2));
    r.totalDescontos = Number((r.descontos + r.custosOp + r.juros + r.m10Ep).toFixed(2));
  });

  return rows;
}

function getDemoSummaryRows() {
  const demoMap = {};
  DEMO_SUMMARY.forEach(d => {
    demoMap[d.name] = d;
  });
  return state.platforms.map(p => {
    if (demoMap[p.name]) return demoMap[p.name];
    return {
      name: p.name,
      faturamento: 0,
      descontos: 0,
      recebido: 0,
      lucroBruto: 0,
      comissao: 0,
      lucroLiq: 0,
      qtd: 0
    };
  });
}

function renderMarketplacesTable(summaryRows) {
  const theadRow = document.getElementById("marketplaces-thead-row");
  const tbody = document.getElementById("marketplaces-tbody");
  const tfoot = document.getElementById("marketplaces-tfoot");

  const colDefMap = {};
  DEFAULT_COLUMNS.forEach(c => { colDefMap[c.key] = c; });
  // Garante que novas colunas (taxas, custo, custosOp, juros, totalDescontos) entrem na ordem padrao caso nao existam no localStorage antigo
  if (!state.columnOrder.includes("taxas") || !state.columnOrder.includes("custo") || !state.columnOrder.includes("custosOp") || !state.columnOrder.includes("juros") || !state.columnOrder.includes("totalDescontos")) {
    state.columnOrder = DEFAULT_COLUMNS.map(c => c.key);
  }
  const hiddenSet = new Set(state.hiddenHomeCols || []);
  const orderedCols = state.columnOrder
    .map(k => colDefMap[k])
    .filter(c => c && (c.key === "name" || !hiddenSet.has(c.key)));
  const titleTh = document.getElementById("marketplaces-title-th");
  if (titleTh) titleTh.colSpan = Math.max(1, orderedCols.length);
  renderHomeColumnMenu();

  // Renderiza cabecalho arrastavel e clicavel para ordenar
  theadRow.innerHTML = "";
  let draggedKey = null;

  orderedCols.forEach(col => {
    const th = document.createElement("th");
    th.draggable = true;
    th.dataset.colKey = col.key;
    th.title = "Clique para ordenar (maior/menor) ou arraste para mover a coluna";

    let arrow = "⇅";
    if (state.sortKey === col.key) {
      arrow = state.sortDir === "desc" ? "▼" : "▲";
    }
    th.innerHTML = `${col.label}<span class="sort-icon">${arrow}</span>`;

    // Clique para ordenar: desc (maior->menor) -> asc (menor->maior) -> padrao
    th.addEventListener("click", () => {
      if (state.sortKey !== col.key) {
        state.sortKey = col.key;
        state.sortDir = "desc";
      } else if (state.sortDir === "desc") {
        state.sortDir = "asc";
      } else {
        state.sortKey = null;
        state.sortDir = null;
      }
      refreshUI();
    });

    // Drag & Drop para reordenar colunas
    th.addEventListener("dragstart", e => {
      draggedKey = col.key;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", col.key);
    });
    th.addEventListener("dragover", e => {
      e.preventDefault();
      th.classList.add("drag-over");
    });
    th.addEventListener("dragleave", () => {
      th.classList.remove("drag-over");
    });
    th.addEventListener("drop", e => {
      e.preventDefault();
      th.classList.remove("drag-over");
      const fromKey = draggedKey || e.dataTransfer.getData("text/plain");
      const toKey = col.key;
      if (!fromKey || fromKey === toKey) return;
      const fromIdx = state.columnOrder.indexOf(fromKey);
      const toIdx = state.columnOrder.indexOf(toKey);
      if (fromIdx === -1 || toIdx === -1) return;
      state.columnOrder.splice(fromIdx, 1);
      state.columnOrder.splice(toIdx, 0, fromKey);
      saveToLocalStorage();
      refreshUI();
    });

    theadRow.appendChild(th);
  });

  // Prepara linhas com margem calculada e cor da plataforma
  const styleByName = {};
  state.platforms.forEach(p => { styleByName[p.name] = p; });

  const totals = {
    faturamento: 0,
    taxas: 0,
    recebido: 0,
    custo: 0,
    descontos: 0,
    custosOp: 0,
    juros: 0,
    m10Ep: 0,
    totalDescontos: 0,
    lucroBruto: 0,
    comissao: 0,
    lucroLiq: 0,
    qtd: 0
  };

  const enriched = summaryRows.map(row => {
    const taxas = row.taxas !== undefined ? row.taxas : Math.max(0, (row.faturamento || 0) - (row.recebido || 0));
    const custo = row.custo || 0;
    const custosOp = row.custosOp || 0;
    const juros = row.juros || 0;
    const m10Ep = row.m10Ep || 0;
    const totalDescontos = row.totalDescontos !== undefined ? row.totalDescontos : (row.descontos + custosOp + juros + m10Ep);
    const margem = row.faturamento > 0 ? row.lucroLiq / row.faturamento : 0;
    totals.faturamento += row.faturamento;
    totals.taxas += taxas;
    totals.recebido += row.recebido;
    totals.custo += custo;
    totals.descontos += row.descontos;
    totals.custosOp += custosOp;
    totals.juros += juros;
    totals.m10Ep += m10Ep;
    totals.totalDescontos += totalDescontos;
    totals.lucroBruto += row.lucroBruto;
    totals.comissao += row.comissao;
    totals.lucroLiq += row.lucroLiq;
    totals.qtd += row.qtd;
    return { ...row, taxas, custo, custosOp, juros, m10Ep, totalDescontos, margem };
  });

  // Ordenacao por maior / menor
  if (state.sortKey && state.sortDir) {
    const dir = state.sortDir === "desc" ? -1 : 1;
    enriched.sort((a, b) => {
      if (state.sortKey === "name") {
        return a.name.localeCompare(b.name, "pt-BR") * dir;
      }
      return ((a[state.sortKey] || 0) - (b[state.sortKey] || 0)) * dir;
    });
  }

  // Renderiza corpo na ordem atual das colunas
  tbody.innerHTML = "";
  enriched.forEach(row => {
    const style = styleByName[row.name] || { bg: "#374151", color: "#ffffff" };
    const tr = document.createElement("tr");
    tr.dataset.rowPlatform = row.name;

    tr.innerHTML = orderedCols
      .map(col => {
        if (col.key === "name") {
          return `<td class="cell-platform" data-open-platform="${row.name}" style="background:${style.bg};color:${style.color}">${row.name}</td>`;
        }
        if (col.key === "margem") {
          const mClass = getMarginColorClass(row.margem);
          return `<td class="cell-margin ${mClass}">${formatPct(row.margem)}</td>`;
        }
        if (col.key === "faturamento") {
          return `<td>${formatBRL(row.faturamento)}</td>`;
        }
        if (col.key === "taxas") {
          const pct = row.faturamento > 0 ? (row.taxas / row.faturamento) * 100 : 0;
          return `<td>${formatBRL(row.taxas)} <span style="opacity:0.7;font-size:11px">(${pct.toFixed(1).replace(".", ",")}%)</span></td>`;
        }
        if (col.key === "custo") {
          return `<td>${formatBRL(row.custo)}</td>`;
        }
        if (col.key === "descontos") {
          return `<td>${formatBRL(row.descontos, true)}</td>`;
        }
        if (col.key === "custosOp") {
          return `<td>${formatBRL(row.custosOp, true)}</td>`;
        }
        if (col.key === "juros") {
          return `<td>${formatBRL(row.juros, true)}</td>`;
        }
        if (col.key === "totalDescontos") {
          const m10Row = row.m10Ep > 0
            ? `<div class="recebido-pop-row"><span>M10 / Envio Próprio:</span><strong style="color:#fb923c">${formatBRL(row.m10Ep)}</strong></div>`
            : "";
          const descPop = `<div class="recebido-popover">
            <div class="recebido-pop-title">Detalhamento de Descontos</div>
            <div class="recebido-pop-row"><span>Imposto:</span><strong>${formatBRL(row.descontos)}</strong></div>
            <div class="recebido-pop-row"><span>Logística:</span><strong>${formatBRL(row.custosOp)}</strong></div>
            <div class="recebido-pop-row"><span>Juros:</span><strong>${formatBRL(row.juros)}</strong></div>
            ${m10Row}
            <div class="recebido-pop-row recebido-pop-total"><span>Total Descontos:</span><strong>${formatBRL(row.totalDescontos)}</strong></div>
          </div>`;
          return `<td><div class="recebido-cell-wrap"><span>${formatBRL(row.totalDescontos, true)}</span>${descPop}</div></td>`;
        }
        if (col.key === "recebido") {
          return `<td>${formatBRL(row.recebido)}</td>`;
        }
        if (col.key === "lucroBruto") {
          return `<td class="${row.lucroBruto < 0 ? "num-neg" : ""}">${formatBRL(row.lucroBruto)}</td>`;
        }
        if (col.key === "comissao") {
          return `<td class="${row.comissao < 0 ? "num-neg" : ""}">${formatBRL(row.comissao, row.name === "Facebook")}</td>`;
        }
        if (col.key === "lucroLiq") {
          return `<td class="${row.lucroLiq < 0 ? "num-neg" : ""}">${formatBRL(row.lucroLiq)}</td>`;
        }
        if (col.key === "qtd") {
          return `<td>${row.qtd}</td>`;
        }
        return `<td>-</td>`;
      })
      .join("");

    tbody.appendChild(tr);
  });

  // Renderiza rodape TOTAL na mesma ordem das colunas
  const totalMargem = totals.faturamento > 0 ? totals.lucroLiq / totals.faturamento : 0;
  tfoot.innerHTML = orderedCols
    .map(col => {
      if (col.key === "name") return `<td>TOTAL</td>`;
      if (col.key === "margem") return `<td>${formatPct(totalMargem)}</td>`;
      if (col.key === "faturamento") return `<td>${formatBRL(totals.faturamento)}</td>`;
      if (col.key === "taxas") {
        const totTaxPct = totals.faturamento > 0 ? (totals.taxas / totals.faturamento) * 100 : 0;
        return `<td>${formatBRL(totals.taxas)} <span style="opacity:0.8;font-size:11px">(${totTaxPct.toFixed(1).replace(".", ",")}%)</span></td>`;
      }
      if (col.key === "custo") return `<td>${formatBRL(totals.custo)}</td>`;
      if (col.key === "descontos") return `<td>${formatBRL(totals.descontos)}</td>`;
      if (col.key === "custosOp") return `<td>${formatBRL(totals.custosOp)}</td>`;
      if (col.key === "juros") return `<td>${formatBRL(totals.juros)}</td>`;
      if (col.key === "totalDescontos") return `<td>${formatBRL(totals.totalDescontos)}</td>`;
      if (col.key === "recebido") return `<td>${formatBRL(totals.recebido)}</td>`;
      if (col.key === "lucroBruto") return `<td>${formatBRL(totals.lucroBruto)}</td>`;
      if (col.key === "comissao") return `<td>${formatBRL(totals.comissao)}</td>`;
      if (col.key === "lucroLiq") return `<td>${formatBRL(totals.lucroLiq)}</td>`;
      if (col.key === "qtd") return `<td>${totals.qtd}</td>`;
      return `<td>-</td>`;
    })
    .join("");
}

// =========================================================
// LEITURA DE PLANILHAS (REFERENCIA POR CABECALHO)
// =========================================================
function parseCsvTextToAoa(text, delimiter) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const cleanText = text.replace(/^\uFEFF+/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleanText[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"' && field.length === 0) {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field);
        field = "";
      } else if (ch === "\r") {
        // ignora CR antes de LF
      } else if (ch === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function readWorkbook(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = new Uint8Array(e.target.result);
        const isCsv = /\.csv$/i.test(file.name || "");
        if (isCsv) {
          const text = new TextDecoder("utf-8").decode(data);
          // Detecta delimitador (; no Oquesobra BR vs , na Amazon/ML)
          const firstLine = (text.split(/\r?\n/).find(l => l.trim().length > 0) || "");
          const semiCount = (firstLine.match(/;/g) || []).length;
          const commaCount = (firstLine.match(/,/g) || []).length;
          const delimiter = semiCount > commaCount ? ";" : ",";
          const aoa = parseCsvTextToAoa(text, delimiter);
          const ws = XLSX.utils.aoa_to_sheet(aoa);
          const wb = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(wb, ws, "CSV");
          resolve(wb);
        } else {
          const wb = XLSX.read(data, { type: "array" });
          resolve(wb);
        }
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

function findHeaderRow(rows, requiredKeywords) {
  for (let i = 0; i < Math.min(rows.length, 200); i++) {
    const normalized = (rows[i] || []).map(normalizeHeader);
    const hits = requiredKeywords.filter(k => normalized.some(h => h.includes(k)));
    if (hits.length === requiredKeywords.length) {
      return { rowIndex: i, headers: normalized };
    }
  }
  return null;
}

function colIndexByHeader(headers, candidates) {
  for (const cand of candidates) {
    const idx = headers.findIndex(h => h === cand || h.includes(cand));
    if (idx !== -1) return idx;
  }
  return -1;
}

// 1. Devolucao (preparado para regras especificas de devolucao)
const fileReturnsEl = document.getElementById("file-returns");
if (fileReturnsEl) {
  fileReturnsEl.addEventListener("change", async e => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const statusEl = document.getElementById("status-returns");
    statusEl.textContent = `${files.length} arquivo(s) de devolução pronto(s): ${files.map(f => f.name).join(", ")}`;
    statusEl.classList.add("ok");
    appendLog(`[Devolução] ${files.length} arquivo(s) carregado(s) na fila.`);
  });
}

// 1.5. UpSeller (Export_Order... -> PROCV Metodo de Envio)
document.getElementById("file-upseller").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById("status-upseller");
  try {
    const wb = await readWorkbook(file);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
    const headerInfo = findHeaderRow(rows, ["ndepedidodaplataforma", "metododeenvio"]);
    if (!headerInfo) {
      throw new Error("Cabeçalhos 'Nº de Pedido da Plataforma' e 'Método de Envio' não encontrados.");
    }
    const h = headerInfo.headers;
    const idxPed = colIndexByHeader(h, ["ndepedidodaplataforma"]);
    const idxSubPed = colIndexByHeader(h, ["ndosubpedido", "subpedido"]);
    const idxPlatCol = colIndexByHeader(h, ["plataformas", "plataforma"]);
    const idxEnv = colIndexByHeader(h, ["metododeenvio"]);
    const idxSkuArm = colIndexByHeader(h, ["skuarmazem", "skuarmaz"]);
    const idxQtyUp = colIndexByHeader(h, ["quantidadedeprodutos", "qtd", "quantidade"]);
    const idxValProd = colIndexByHeader(h, ["valortotaldeprodutos", "valortotaldosprodutos"]);
    const idxTrack = colIndexByHeader(h, ["nderastreio", "rastreio", "codigoderastreio"]);
    state.upsellerMap = {};
    state.upsellerSkuMap = {};
    state.upsellerQtyMap = {};
    state.upsellerRowCountMap = {};
    state.upsellerPriceMap = {};
    state.upsellerTrackToOrderMap = {};
    let count = 0;
    let skuCount = 0;
    for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
      const ped = cleanOrderId(rows[r][idxPed]);
      const subPed = idxSubPed !== -1 ? cleanOrderId(rows[r][idxSubPed]) : "";
      const platRow = idxPlatCol !== -1 ? normalizeHeader(rows[r][idxPlatCol]) : "";
      const isMl = platRow.includes("mercadolivre");
      // Para Mercado Livre usa Nº do Subpedido como chave principal (e tambem indexa ped)
      const keys = [];
      if (isMl && subPed) keys.push(subPed);
      if (ped && !keys.includes(ped)) keys.push(ped);
      if (!isMl && subPed && !keys.includes(subPed)) keys.push(subPed);
      if (!keys.length) continue;

      const env = normalizeDeliveryName(rows[r][idxEnv]);
      const skuArm = idxSkuArm !== -1 ? String(rows[r][idxSkuArm] || "").trim() : "";
      const qtyUp = idxQtyUp !== -1 ? parseNumber(rows[r][idxQtyUp]) : 0;
      const valProd = idxValProd !== -1 ? parseNumber(rows[r][idxValProd]) : 0;
      const trackCode = idxTrack !== -1 ? String(rows[r][idxTrack] || "").trim().toUpperCase() : "";

      if (trackCode && trackCode !== "-" && keys[0]) {
        state.upsellerTrackToOrderMap[trackCode] = keys[0];
        // Para Shopee/Amazon (e nao-ML), UpSeller e a fonte principal do Rastreio
        if (!isMl) {
          if (!state.orderToTrackMap) state.orderToTrackMap = {};
          keys.forEach(k => { state.orderToTrackMap[k] = trackCode; });
        }
      }

      keys.forEach(k => {
        if (env) state.upsellerMap[k] = env;
        if (skuArm && !state.upsellerSkuMap[k]) state.upsellerSkuMap[k] = skuArm;
        if (qtyUp > 0 && !state.upsellerQtyMap[k]) state.upsellerQtyMap[k] = Math.round(qtyUp);
        if (valProd > 0 && !state.upsellerPriceMap[k]) state.upsellerPriceMap[k] = valProd;
        state.upsellerRowCountMap[k] = (state.upsellerRowCountMap[k] || 0) + 1;
      });
      if (env) count++;
      if (skuArm) skuCount++;
    }
    saveToLocalStorage();
    const idxUpDate = colIndexByHeader(h, ["horadopedido", "data", "datadecriacao"]);
    const upDates = idxUpDate !== -1 ? rows.slice(headerInfo.rowIndex + 1).map(r => r[idxUpDate]) : [];
    recordChecklistEntry("_upseller", "sales", extractDateRange(upDates, file.name), file.name, count);
    statusEl.textContent = `UpSeller salvo: ${count} entregas e ${skuCount} SKUs (Armazém) indexados.`;
    statusEl.classList.add("ok");
    appendLog(`[UpSeller] ${file.name} carregada e salva (${count} entregas, ${skuCount} SKUs Armazém).`);

    // Oferece atualizar automaticamente Entregas vazias e SKUs vazios/da plataforma na aba ativa
    await offerUpSellerSyncToSheet();
  } catch (err) {
    statusEl.textContent = `Erro ao ler UpSeller: ${err.message}`;
  } finally {
    e.target.value = "";
  }
});

// 2. Vendas Plataforma (aceita multiplos arquivos: Shopee JBC, Shopee Jeremias, etc.)
document.getElementById("file-income").addEventListener("change", async e => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const statusEl = document.getElementById("status-income");
  await handleBulkFiles(files);
  const totalIncome = state.incomeRows.length;
  statusEl.textContent = `Carregado: ${files.length} arquivo(s) (${totalIncome} linhas de SKU).`;
  statusEl.classList.add("ok");
  e.target.value = "";
});

// 3. Oquesobra (ExportacaoDeVendasOquesobra — PROCV SKU PRODUTO + LIQ MKT P.)
document.getElementById("file-sales").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById("status-sales");
  try {
    const wb = await readWorkbook(file);
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

    const headerInfo = findHeaderRow(rows, ["coddopedido", "skuproduto"]);
    if (!headerInfo) {
      throw new Error("Cabeçalhos 'CÓD. DO PEDIDO' e 'SKU PRODUTO' não encontrados.");
    }

    const h = headerInfo.headers;
    const idxCod = colIndexByHeader(h, ["coddopedido"]);
    const idxSku = colIndexByHeader(h, ["skuproduto"]);
    const idxLoja = colIndexByHeader(h, ["loja"]);
    const idxLiq = colIndexByHeader(h, ["liqmktp"]);
    const idxCustoP = colIndexByHeader(h, ["custop"]);

    state.salesMap = {};
    let count = 0;
    for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
      const cod = cleanOrderId(rows[r][idxCod]);
      if (!cod) continue;
      state.salesMap[cod] = {
        sku: String(rows[r][idxSku] || "").trim(),
        loja: idxLoja !== -1 ? String(rows[r][idxLoja] || "").trim() : "Shopee JBC",
        liqMkt: idxLiq !== -1 ? parseNumber(rows[r][idxLiq]) : 0,
        custoP: idxCustoP !== -1 ? parseNumber(rows[r][idxCustoP]) : 0
      };
      count++;
    }

    statusEl.textContent = `Oquesobra carregado e salvo: ${count} pedidos indexados para PROCV.`;
    statusEl.classList.add("ok");
    saveToLocalStorage();
    const idxOqDate = colIndexByHeader(h, ["datahora", "data"]);
    const oqDates = idxOqDate !== -1 ? rows.slice(headerInfo.rowIndex + 1).map(r => r[idxOqDate]) : [];
    recordChecklistEntry("_oquesobra", "sales", extractDateRange(oqDates, file.name), file.name, count);
    appendLog(`[Oquesobra] ${file.name} carregada e salva (${count} pedidos para PROCV).`);
  } catch (err) {
    statusEl.textContent = `Erro ao ler Oquesobra: ${err.message}`;
  } finally {
    e.target.value = "";
  }
});

// =========================================================
// IMPORTACAO EM MASSA COM DETECCAO AUTOMATICA
// =========================================================
function detectPlatformFromFilename(fileName) {
  const normFile = normalizeHeader(fileName.replace(/\.[^.]+$/, "")).replace(/isabela/g, "izabela");
  // Ordena do nome mais longo para o mais curto para evitar falso positivo (ex: "Shopee JBC" antes de "Shopee")
  const sorted = [...state.platforms].sort((a, b) => b.name.length - a.name.length);
  for (const p of sorted) {
    const normPlat = normalizeHeader(p.name);
    if (normPlat && normFile.includes(normPlat)) {
      return p.name;
    }
  }
  if (normFile.includes("shopee") || normFile.includes("income")) return "Shopee JBC";
  if (normFile.includes("mercadolivre") || normFile.includes("meli")) return "Mercado Livre JBC";
  if (normFile.includes("amazon")) return "Amazon JBC";
  if (normFile.includes("magalu")) return "Magalu JBC";
  if (normFile.includes("tiktok")) return "Tiktok JBC";
  if (normFile.includes("pdv") || normFile.includes("facebook")) return "Facebook";
  return "";
}

async function handleBulkFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;

  for (const file of files) {
    try {
      const wb = await readWorkbook(file);
      const sheetNames = wb.SheetNames;
      const detectedPlatform = detectPlatformFromFilename(file.name);

      // 1) Verifica se e Planilha Income (aba Renda ou cabecalhos Ver + ID do pedido)
      const rendaSheet = sheetNames.find(n => normalizeHeader(n).includes("renda")) || sheetNames[0];
      const rendaRows = XLSX.utils.sheet_to_json(wb.Sheets[rendaSheet], { header: 1, defval: "" });
      const incomeHeader = findHeaderRow(rendaRows, ["ver", "iddopedido"]);

      if (incomeHeader) {
        const h = incomeHeader.headers;
        const idxVer = colIndexByHeader(h, ["ver"]);
        const idxPedido = colIndexByHeader(h, ["iddopedido"]);
        const idxPreco = colIndexByHeader(h, ["precodoproduto"]);
        const idxRecebido = colIndexByHeader(h, ["quantiatotallancada"]);
        const idxEntrega = colIndexByHeader(h, ["nomedatransportadora"]);
        const idxQtd = colIndexByHeader(h, ["quantidade", "qtd"]);

        const parsed = [];
        const dateColIdx = colIndexByHeader(h, ["datalancamento", "datadeconclusao", "datadacriacao", "data"]);
        const rowDates = [];
        for (let r = incomeHeader.rowIndex + 1; r < rendaRows.length; r++) {
          const row = rendaRows[r];
          if (String(row[idxVer] || "").trim().toLowerCase() !== "sku") continue;
          const pedido = cleanOrderId(row[idxPedido]);
          if (!pedido) continue;
          if (dateColIdx !== -1) rowDates.push(row[dateColIdx]);
          parsed.push({
            pedido,
            preco: parseNumber(row[idxPreco]),
            recebido: parseNumber(row[idxRecebido]),
            entrega: String(row[idxEntrega] || "").trim(),
            unid: idxQtd !== -1 && parseNumber(row[idxQtd]) > 0 ? parseNumber(row[idxQtd]) : 1,
            sourcePlatform: detectedPlatform || "Shopee JBC"
          });
        }
        recordChecklistEntry(detectedPlatform || "Shopee JBC", "sales", extractDateRange(rowDates, file.name), file.name, parsed.length);

        // Evita duplicar o mesmo arquivo na fila
        state.bulkQueue = state.bulkQueue.filter(it => it.fileName !== file.name);
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "income",
          platform: detectedPlatform || "Shopee JBC",
          rows: parsed,
          count: parsed.length
        });
        appendLog(`[Massa] ${file.name} -> Income (${detectedPlatform || "Shopee JBC"}) com ${parsed.length} SKUs.`);
        continue;
      }

      // 1.5) Verifica se e Planilha Amazon (Status da transacao + Custo total do produto + ID do pedido)
      const firstSheetRows = XLSX.utils.sheet_to_json(wb.Sheets[sheetNames[0]], { header: 1, defval: "" });
      const amazonHeader = findHeaderRow(firstSheetRows, ["statusdatransacao", "custototaldoproduto", "iddopedido"]);
      if (amazonHeader) {
        const h = amazonHeader.headers;
        const idxPedido = colIndexByHeader(h, ["iddopedido"]);
        const idxPreco = colIndexByHeader(h, ["custototaldoproduto"]);
        const idxStatus = colIndexByHeader(h, ["statusdatransacao"]);
        const idxTipo = colIndexByHeader(h, ["tipodetransacao"]);
        const idxTarifa = colIndexByHeader(h, ["tarifasdaamazon"]);
        const idxTotalBrl = colIndexByHeader(h, ["totalbrl", "total"]);

        const parsed = [];
        let refundCount = 0;
        for (let r = amazonHeader.rowIndex + 1; r < firstSheetRows.length; r++) {
          const row = firstSheetRows[r];
          const pedido = cleanOrderId(row[idxPedido]);
          if (!pedido) continue;
          const tipo = idxTipo !== -1 ? normalizeHeader(row[idxTipo]) : "";
          const tarifa = idxTarifa !== -1 ? parseNumber(row[idxTarifa]) : 0;

          if (tipo.includes("reembolso") || tipo.includes("refund")) {
            const totalReemb = idxTotalBrl !== -1 ? parseNumber(row[idxTotalBrl]) : 0;
            state.amazonRefundFeeMap[pedido] = { tarifa, total: totalReemb };
            state.returnsMap[pedido] = {
              pedido,
              plataforma: detectedPlatform || "Amazon JBC",
              status: "Aprovada",
              solucao: "Reembolso Amazon",
              motivo: `Reembolso Amazon${tarifa > 0 ? ` (estorno tarifa +${formatBRL(tarifa)})` : ""}`,
              sku: "",
              valorPlanilha: totalReemb
            };
            refundCount++;
            continue;
          }

          parsed.push({
            pedido,
            preco: parseNumber(row[idxPreco]),
            recebido: idxTotalBrl !== -1 ? parseNumber(row[idxTotalBrl]) : 0,
            useOquesobraLiq: true,
            situacao: idxStatus !== -1 ? String(row[idxStatus] || "").trim() : "",
            entrega: "Amazon",
            unid: 1,
            sourcePlatform: detectedPlatform || "Amazon JBC"
          });
        }

        if (refundCount > 0) {
          saveToLocalStorage();
          renderReturnsPage();
          appendLog(`[Massa] ${file.name} -> Amazon: ${refundCount} reembolso(s) registrado(s) (estorno de tarifa aplicado no Recebido).`);
        }

        if (parsed.length > 0) {
          const idxAmzDate = colIndexByHeader(h, ["data"]);
          const amzDates = idxAmzDate !== -1 ? firstSheetRows.slice(amazonHeader.rowIndex + 1).map(r => r[idxAmzDate]) : [];
          recordChecklistEntry(detectedPlatform || "Amazon JBC", "sales", extractDateRange(amzDates, file.name), file.name, parsed.length);
          state.bulkQueue = state.bulkQueue.filter(it => it.fileName !== file.name);
          state.bulkQueue.push({
            id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            fileName: file.name,
            type: "income",
            platform: detectedPlatform || "Amazon JBC",
            rows: parsed,
            count: parsed.length
          });
          appendLog(`[Massa] ${file.name} -> Amazon (${detectedPlatform || "Amazon JBC"}) com ${parsed.length} pedidos.`);
        }
        continue;
      }

      // 1.55) Verifica se e Planilha TikTok Shop (ID do pedido/ajuste + Vendas liquidas dos produtos)
      const ttHeader = findHeaderRow(firstSheetRows, ["iddopedidoajuste", "vendasliquidasdosprodutos"]);
      if (ttHeader) {
        const h = ttHeader.headers;
        const idxPed = colIndexByHeader(h, ["iddopedidoajuste"]);
        const idxPreco = colIndexByHeader(h, ["vendasliquidasdosprodutos"]);
        const idxRec = colIndexByHeader(h, ["valortotalaserliquidado"]);
        const idxQtd = colIndexByHeader(h, ["quantidade", "qtd"]);
        const idxTipo = colIndexByHeader(h, ["tipodetransacao"]);
        const idxData = colIndexByHeader(h, ["datadodemonstrativo", "datadecriacaodopedido"]);
        const parsed = [];
        const ttDates = [];
        for (let r = ttHeader.rowIndex + 1; r < firstSheetRows.length; r++) {
          const row = firstSheetRows[r];
          if (!row) continue;
          const tipo = idxTipo !== -1 ? normalizeHeader(row[idxTipo]) : "pedido";
          if (tipo && !tipo.includes("pedido")) continue;
          const ped = cleanOrderId(row[idxPed]);
          if (!ped) continue;
          if (idxData !== -1 && row[idxData]) ttDates.push(row[idxData]);
          parsed.push({
            pedido: ped,
            preco: idxPreco !== -1 ? parseNumber(row[idxPreco]) : 0,
            recebido: idxRec !== -1 ? parseNumber(row[idxRec]) : 0,
            useOquesobraLiq: true,
            situacao: "",
            entrega: "",
            unid: idxQtd !== -1 && parseNumber(row[idxQtd]) > 0 ? Math.round(parseNumber(row[idxQtd])) : 1,
            sourcePlatform: detectedPlatform || "TikTok JBC"
          });
        }
        if (parsed.length > 0) {
          recordChecklistEntry(detectedPlatform || "TikTok JBC", "sales", extractDateRange(ttDates, file.name), file.name, parsed.length);
          state.bulkQueue = state.bulkQueue.filter(it => it.fileName !== file.name);
          state.bulkQueue.push({
            id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            fileName: file.name,
            type: "income",
            platform: detectedPlatform || "TikTok JBC",
            rows: parsed,
            count: parsed.length
          });
          appendLog(`[Massa] ${file.name} -> TikTok (${detectedPlatform || "TikTok JBC"}) com ${parsed.length} pedidos.`);
        }
        continue;
      }

      // 1.6) Verifica se e Planilha Mercado Livre (formato novo 4 colunas: order_id + product_sku + description + shipping_id, ou formato completo)
      const mlHeader = findHeaderRow(firstSheetRows, ["description", "orderid"]) || findHeaderRow(firstSheetRows, ["description", "itemid", "grossamount"]);
      if (mlHeader) {
        const h = mlHeader.headers;
        const idxDesc = colIndexByHeader(h, ["description"]);
        const idxItem = colIndexByHeader(h, ["itemid"]);
        const idxGross = colIndexByHeader(h, ["grossamount"]);
        const idxNet = colIndexByHeader(h, ["netcreditamount", "netamount"]);
        const idxProdSku = colIndexByHeader(h, ["productsku", "sellersku", "sku"]);
        const idxOrder = colIndexByHeader(h, ["orderid"]);
        const idxShip = colIndexByHeader(h, ["shippingid", "iddoenvio"]);
        const idxPack = colIndexByHeader(h, ["packid"]);
        const idxExtRef = colIndexByHeader(h, ["externalreference"]);
        const idxSource = colIndexByHeader(h, ["sourceid"]);

        const parsed = [];
        let mlTrackCount = 0;
        if (!state.upsellerTrackToOrderMap) state.upsellerTrackToOrderMap = {};
        for (let r = mlHeader.rowIndex + 1; r < firstSheetRows.length; r++) {
          const row = firstSheetRows[r];
          const desc = String(row[idxDesc] || "").trim().toLowerCase();
          const itemId = idxItem !== -1 ? String(row[idxItem] || "").trim() : "ok";
          if (desc !== "payment" || !itemId) continue;

          const pedido =
            (idxOrder !== -1 ? cleanOrderId(row[idxOrder]) : "") ||
            (idxPack !== -1 ? cleanOrderId(row[idxPack]) : "") ||
            (idxExtRef !== -1 ? cleanOrderId(row[idxExtRef]) : "") ||
            (idxSource !== -1 ? cleanOrderId(row[idxSource]) : "");
          if (!pedido) continue;

          const shipId = idxShip !== -1 ? cleanOrderId(row[idxShip]) : "";
          if (shipId && shipId.length >= 6) {
            const shipUp = shipId.toUpperCase();
            state.upsellerTrackToOrderMap[shipUp] = pedido;
            if (!state.orderToTrackMap) state.orderToTrackMap = {};
            state.orderToTrackMap[pedido] = shipUp;
            mlTrackCount++;
          }

          const packId = idxPack !== -1 ? cleanOrderId(row[idxPack]) : "";
          parsed.push({
            pedido,
            altPedido: packId && packId !== pedido ? packId : "",
            preco: idxGross !== -1 ? parseNumber(row[idxGross]) : 0,
            useUpsellerPrice: true,
            recebido: idxNet !== -1 ? parseNumber(row[idxNet]) : 0,
            useOquesobraLiq: true,
            fallbackSku: idxProdSku !== -1 ? String(row[idxProdSku] || "").trim() : "",
            situacao: "",
            entrega: "",
            unid: 1,
            sourcePlatform: detectedPlatform || "Mercado Livre JBC"
          });
        }
        if (mlTrackCount > 0) saveToLocalStorage();

        const idxMlDate = colIndexByHeader(h, ["releasedate", "moneyreleasedate", "date", "data"]);
        const mlDates = idxMlDate !== -1 ? firstSheetRows.slice(mlHeader.rowIndex + 1).map(r => r[idxMlDate]) : [];
        recordChecklistEntry(detectedPlatform || "Mercado Livre JBC", "sales", extractDateRange(mlDates, file.name), file.name, parsed.length);

        state.bulkQueue = state.bulkQueue.filter(it => it.fileName !== file.name);
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "income",
          platform: detectedPlatform || "Mercado Livre JBC",
          rows: parsed,
          count: parsed.length
        });
        appendLog(`[Massa] ${file.name} -> Mercado Livre (${detectedPlatform || "Mercado Livre JBC"}) com ${parsed.length} pedidos (DESCRIPTION=payment e ITEM_ID preenchido).`);
        continue;
      }

      // 1.7) Verifica se e Planilha de Devolucao Mercado Livre (Fluxo + order_id + operation_status)
      const mlRetHeader = findHeaderRow(firstSheetRows, ["fluxo", "orderid"]);
      if (mlRetHeader) {
        const count = parseMlReturnsFromRows(firstSheetRows, mlRetHeader, file.name);
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "sales",
          platform: "Devoluções ML",
          rows: [],
          count
        });
        appendLog(`[Massa] ${file.name} -> Devoluções Mercado Livre carregadas (${count} pedidos).`);
        continue;
      }

      // 1.75) Verifica se e Planilha de Devolucao Shopee (Status da Devolucao / Reembolso + Motivo da Devolucao)
      const retHeader = findHeaderRow(firstSheetRows, ["iddopedido", "statusdadevolucao"]);
      if (retHeader) {
        const count = parseReturnsFromRows(firstSheetRows, retHeader, file.name);
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "sales",
          platform: "Devoluções",
          rows: [],
          count
        });
        appendLog(`[Massa] ${file.name} -> Devoluções carregadas (${count} registros).`);
        continue;
      }

      // 1.8) Verifica se e Planilha UpSeller (Export_Order... -> Metodo de Envio)
      const upsellerHeader = findHeaderRow(firstSheetRows, ["ndepedidodaplataforma", "metododeenvio"]);
      if (upsellerHeader) {
        const h = upsellerHeader.headers;
        const idxPed = colIndexByHeader(h, ["ndepedidodaplataforma"]);
        const idxSubPed = colIndexByHeader(h, ["ndosubpedido", "subpedido"]);
        const idxPlatCol = colIndexByHeader(h, ["plataformas", "plataforma"]);
        const idxEnv = colIndexByHeader(h, ["metododeenvio"]);
        const idxSkuArm = colIndexByHeader(h, ["skuarmazem", "skuarmaz"]);
        const idxQtyUp = colIndexByHeader(h, ["quantidadedeprodutos", "qtd", "quantidade"]);
        const idxValProd = colIndexByHeader(h, ["valortotaldeprodutos", "valortotaldosprodutos"]);
        state.upsellerMap = {};
        state.upsellerSkuMap = {};
        state.upsellerQtyMap = {};
        state.upsellerRowCountMap = {};
        state.upsellerPriceMap = {};
        let count = 0;
        let skuCount = 0;
        for (let r = upsellerHeader.rowIndex + 1; r < firstSheetRows.length; r++) {
          const ped = cleanOrderId(firstSheetRows[r][idxPed]);
          const subPed = idxSubPed !== -1 ? cleanOrderId(firstSheetRows[r][idxSubPed]) : "";
          const platRow = idxPlatCol !== -1 ? normalizeHeader(firstSheetRows[r][idxPlatCol]) : "";
          const isMl = platRow.includes("mercadolivre");
          const keys = [];
          if (isMl && subPed) keys.push(subPed);
          if (ped && !keys.includes(ped)) keys.push(ped);
          if (!isMl && subPed && !keys.includes(subPed)) keys.push(subPed);
          if (!keys.length) continue;

          const env = normalizeDeliveryName(firstSheetRows[r][idxEnv]);
          const skuArm = idxSkuArm !== -1 ? String(firstSheetRows[r][idxSkuArm] || "").trim() : "";
          const qtyUp = idxQtyUp !== -1 ? parseNumber(firstSheetRows[r][idxQtyUp]) : 0;
          const valProd = idxValProd !== -1 ? parseNumber(firstSheetRows[r][idxValProd]) : 0;
          keys.forEach(k => {
            if (env) state.upsellerMap[k] = env;
            if (skuArm && !state.upsellerSkuMap[k]) state.upsellerSkuMap[k] = skuArm;
            if (qtyUp > 0 && !state.upsellerQtyMap[k]) state.upsellerQtyMap[k] = Math.round(qtyUp);
            if (valProd > 0 && !state.upsellerPriceMap[k]) state.upsellerPriceMap[k] = valProd;
            state.upsellerRowCountMap[k] = (state.upsellerRowCountMap[k] || 0) + 1;
          });
          if (env) count++;
          if (skuArm) skuCount++;
        }
        saveToLocalStorage();
        const statusUp = document.getElementById("status-upseller");
        if (statusUp) {
          statusUp.textContent = `UpSeller em memória: ${count} entregas e ${skuCount} SKUs salvos.`;
          statusUp.classList.add("ok");
        }
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "sales",
          platform: "UpSeller (Entregas)",
          rows: [],
          count
        });
        appendLog(`[Massa] ${file.name} -> UpSeller salvo em memória (${count} entregas).`);
        continue;
      }

      // 2) Verifica se e Planilha de Vendas CSV/XLSX (PROCV SKU PRODUTO)
      const firstRows = firstSheetRows;
      const salesHeader = findHeaderRow(firstRows, ["coddopedido", "skuproduto"]);
      if (salesHeader) {
        const h = salesHeader.headers;
        const idxCod = colIndexByHeader(h, ["coddopedido"]);
        const idxSku = colIndexByHeader(h, ["skuproduto"]);
        const idxLoja = colIndexByHeader(h, ["loja"]);
        const idxLiq = colIndexByHeader(h, ["liqmktp"]);
        state.salesMap = {};
        let count = 0;
        for (let r = salesHeader.rowIndex + 1; r < firstRows.length; r++) {
          const cod = cleanOrderId(firstRows[r][idxCod]);
          if (!cod) continue;
          state.salesMap[cod] = {
            sku: String(firstRows[r][idxSku] || "").trim(),
            loja: idxLoja !== -1 ? String(firstRows[r][idxLoja] || "").trim() : detectedPlatform,
            liqMkt: idxLiq !== -1 ? parseNumber(firstRows[r][idxLiq]) : 0
          };
          count++;
        }
        saveToLocalStorage();
        const statusSales = document.getElementById("status-sales");
        if (statusSales) {
          statusSales.textContent = `Oquesobra em memória: ${Object.keys(state.salesMap).length} pedidos salvos para PROCV (não precisa subir de novo).`;
          statusSales.classList.add("ok");
        }
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "sales",
          platform: "PROCV (Todas)",
          rows: [],
          count
        });
        appendLog(`[Massa] ${file.name} -> Oquesobra salvo em memória (${count} pedidos para PROCV).`);
        continue;
      }

      // 3) Verifica se e Planilha Base (Custos S:T)
      const baseSheet = sheetNames.includes("Jan") ? "Jan" : sheetNames[0];
      const baseRows = XLSX.utils.sheet_to_json(wb.Sheets[baseSheet], { header: 1, defval: "" });
      let skuCount = 0;
      for (let r = 0; r < baseRows.length; r++) {
        const sku = String(baseRows[r][18] || "").trim();
        const cost = parseNumber(baseRows[r][19]);
        if (sku && cost > 0) {
          state.costMap[sku.toLowerCase()] = cost;
          skuCount++;
        }
      }
      if (skuCount > 0) {
        state.bulkQueue.push({
          id: `bulk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          type: "base",
          platform: "Base de Custos (S:T)",
          rows: [],
          count: skuCount
        });
        appendLog(`[Massa] ${file.name} -> Planilha Base carregada (${skuCount} SKUs com custo).`);
        continue;
      }

      appendLog(`[Aviso] ${file.name}: formato não reconhecido automaticamente.`);
    } catch (err) {
      appendLog(`[Erro] ${file.name}: ${err.message}`);
    }
  }

  rebuildIncomeFromBulk();
  renderBulkQueue();
}

function rebuildIncomeFromBulk() {
  const combined = [];
  state.bulkQueue.forEach(item => {
    if (item.type === "income") {
      item.rows.forEach(r => combined.push({ ...r, sourcePlatform: item.platform }));
    }
  });
  if (combined.length > 0) {
    state.incomeRows = combined;
  }
}

function renderBulkQueue() {
  const wrap = document.getElementById("bulk-queue-wrap");
  const tbody = document.getElementById("bulk-queue-tbody");
  if (!wrap || !tbody) return;

  if (!state.bulkQueue.length) {
    wrap.hidden = true;
    return;
  }
  wrap.hidden = false;

  tbody.innerHTML = state.bulkQueue.map((item, idx) => {
    const typeLabel = item.type === "income" ? "Income / Pedidos" : item.type === "sales" ? "Vendas (PROCV)" : "Base de Custos";
    const platCell = item.type === "income"
      ? `<select class="input" data-bulk-platform="${idx}">${state.platforms.map(p => `<option value="${p.name}" ${p.name === item.platform ? "selected" : ""}>${p.name}</option>`).join("")}</select>`
      : `<span class="muted">${item.platform}</span>`;
    return `
      <tr>
        <td><strong>${item.fileName}</strong></td>
        <td><span class="type-pill ${item.type}">${typeLabel}</span></td>
        <td>${platCell}</td>
        <td>${item.count}</td>
        <td><button type="button" class="btn btn-danger-outline btn-sm" data-remove-bulk="${idx}">Remover</button></td>
      </tr>
    `;
  }).join("");
}

document.getElementById("file-bulk").addEventListener("change", e => {
  handleBulkFiles(e.target.files);
  e.target.value = "";
});

const bulkDropZone = document.getElementById("bulk-drop-zone");
bulkDropZone.addEventListener("dragover", e => {
  e.preventDefault();
  bulkDropZone.classList.add("dragover");
});
bulkDropZone.addEventListener("dragleave", () => bulkDropZone.classList.remove("dragover"));
bulkDropZone.addEventListener("drop", e => {
  e.preventDefault();
  bulkDropZone.classList.remove("dragover");
  handleBulkFiles(e.dataTransfer.files);
});

document.getElementById("bulk-queue-tbody").addEventListener("change", e => {
  const sel = e.target.closest("[data-bulk-platform]");
  if (!sel) return;
  const idx = Number(sel.dataset.bulkPlatform);
  state.bulkQueue[idx].platform = sel.value;
  rebuildIncomeFromBulk();
});

document.getElementById("bulk-queue-tbody").addEventListener("click", e => {
  const btn = e.target.closest("[data-remove-bulk]");
  if (!btn) return;
  state.bulkQueue.splice(Number(btn.dataset.removeBulk), 1);
  rebuildIncomeFromBulk();
  renderBulkQueue();
});

// =========================================================
// PROCESSAMENTO (REGRAS DE NEGOCIO)
// =========================================================
document.getElementById("btn-process").addEventListener("click", async () => {
  if (!state.incomeRows.length) {
    appendLog("[Aviso] Carregue pelo menos uma planilha em 'Vendas Plataforma' ou na Importação em Massa antes de processar.");
    return;
  }

  // Se a tabela de custos ainda nao estiver carregada, busca automaticamente da planilha conectada
  if (Object.keys(state.costMap).length === 0 && state.gasUrl) {
    setSaveToast("saving", `Buscando tabela de custos (S:T) da aba ${state.activeMonth}...`, 25);
    try {
      const pdvMonth = MONTH_MAP[state.activeMonth] || 12;
      const res = await fetch(`${state.gasUrl}?action=getOrders&sheet=${encodeURIComponent(state.activeMonth)}&pdvMonth=${pdvMonth}`);
      const data = await res.json();
      if (data.ok) {
        if (data.costMap) state.costMap = data.costMap;
        if (Array.isArray(data.skuList) && data.skuList.length > 0) {
          state.skuList = data.skuList;
          renderSkuDatalist();
        }
        (data.orders || []).forEach(o => { if (o.pedido) state.existingOrders.add(o.pedido); });
        appendLog(`[Base] Custos carregados automaticamente da planilha Google (${Object.keys(state.costMap).length} SKUs).`);
      }
    } catch (_) {}
  }

  if (Object.keys(state.salesMap).length === 0) {
    appendLog("[Aviso] Oquesobra ainda não está salvo na memória (0 pedidos). Suba a planilha ExportacaoDeVendasOquesobra uma vez para fazer o PROCV de SKU e LIQ MKT P.");
  }

  // Garante que existingOrders contem todos os pedidos ja carregados na aba do mes
  state.processedOrders.forEach(o => { if (o.pedido) state.existingOrders.add(o.pedido); });

  const onlyNew = document.getElementById("chk-only-new-orders")?.checked !== false;
  let rowsToProcess = state.incomeRows;
  let skippedExisting = 0;
  const changedExisting = [];
  if (onlyNew && state.existingOrders.size > 0) {
    const existingByPed = {};
    (state.processedOrders || []).forEach(o => {
      if (o.pedido && !existingByPed[o.pedido]) existingByPed[o.pedido] = o;
    });
    // Agrupa recebido da nova planilha por pedido (evita falso positivo de linhas auxiliares R$ 0,00 no Mercado Livre)
    const incomingRecByPed = {};
    state.incomeRows.forEach(r => {
      if (!r.pedido) return;
      const v = Number(r.recebido || 0);
      if (incomingRecByPed[r.pedido] === undefined) {
        incomingRecByPed[r.pedido] = v;
      } else {
        incomingRecByPed[r.pedido] += v;
      }
    });
    const seenChanged = new Set();
    rowsToProcess = state.incomeRows.filter(r => {
      if (state.existingOrders.has(r.pedido)) {
        skippedExisting++;
        const ex = existingByPed[r.pedido];
        if (ex && !seenChanged.has(r.pedido)) {
          seenChanged.add(r.pedido);
          const m10 = state.m10AppliedMap && state.m10AppliedMap[r.pedido];
          const ep = state.envioProprioApplied && state.envioProprioApplied[r.pedido];
          const acel = state.shopeeAceleraMap && state.shopeeAceleraMap[r.pedido];
          const compareBase = m10 && m10.originalRecebido !== undefined
            ? Number(m10.originalRecebido)
            : (ep && ep.originalRecebido !== undefined
              ? Number(ep.originalRecebido)
              : (acel
                ? (acel.recebidoOriginal !== undefined ? Number(acel.recebidoOriginal) : (Number(ex.recebido || 0) + Number(acel.taxaServico || 0)))
                : Number(ex.recebido || 0)));
          let newRec = Number(incomingRecByPed[r.pedido] || 0);
          const platStr = ex.marketplace || r.platform || "";
          if (/amazon/i.test(platStr) && state.salesMap && state.salesMap[r.pedido]) {
            const oqLiq = Number(state.salesMap[r.pedido].liqMkt || 0);
            if (oqLiq > 0) newRec = oqLiq;
          }
          const isMlZeroNoise = /mercado\s*livre/i.test(platStr) && newRec === 0 && compareBase > 0;
          if (!isMlZeroNoise && Math.abs(newRec - compareBase) > 0.01) {
            changedExisting.push({
              order: ex,
              pedido: r.pedido,
              plataforma: ex.marketplace || r.platform || "",
              oldRec: compareBase,
              newRec
            });
          }
        }
        return false;
      }
      return true;
    });

    if (changedExisting.length > 0) {
      openValueDiffModal(changedExisting);
    }

    if (skippedExisting > 0) {
      appendLog(`[Filtro] ${skippedExisting} pedido(s) já existente(s) na planilha foram ignorados (adicionando apenas ${rowsToProcess.length} novo(s)).`);
    }
    if (rowsToProcess.length === 0) {
      if (changedExisting.length === 0) {
        appendLog("[OK] Todos os pedidos deste arquivo já estão gravados na planilha. Nenhum pedido novo para adicionar.");
        showPopup("Tudo atualizado", `Todos os ${skippedExisting} pedidos já estavam gravados na aba ${state.activeMonth} e nenhum valor mudou.`);
      }
      return;
    }
  }

  // Contagem de ocorrencias para regra de duplicidade (X vermelho)
  const counts = {};
  rowsToProcess.forEach(r => {
    counts[r.pedido] = (counts[r.pedido] || 0) + 1;
  });

  let skuMatched = 0;
  let dupCount = 0;

  const processed = rowsToProcess.map(r => {
    const sale = state.salesMap[r.pedido];
    // Prioridade SKU: 1º Oquesobra -> 2º UpSeller SKU (Armazem) -> 3º Propria plataforma
    let sku = sale ? sale.sku : "";
    let skuFromPlatform = false;
    if (!sku && state.upsellerSkuMap[r.pedido]) {
      sku = state.upsellerSkuMap[r.pedido];
    }
    if (!sku && r.fallbackSku) {
      sku = r.fallbackSku;
      skuFromPlatform = true;
      state.platformSkuHints[r.pedido] = r.fallbackSku;
    }
    const marketplace = (sale && sale.loja) ? sale.loja : (r.sourcePlatform || "Shopee JBC");
    if (sku) skuMatched++;

    // Para Amazon (e plataformas que usam LIQ MKT P. do Oquesobra), puxa recebido do Oquesobra
    // Se houver Reembolso Amazon:
    // - Recebido negativo (Oquesobra ja zerou a venda): soma estorno de tarifa (ex: -46,78 + 16,94 = -29,84)
    // - Recebido positivo (Oquesobra ainda esta como venda paga): soma (total) (BRL) do reembolso (ex: 108,21 - 132,51 = -24,30)
    let recebido = (r.useOquesobraLiq && sale && sale.liqMkt !== undefined && sale.liqMkt !== 0)
      ? sale.liqMkt
      : r.recebido;
    const amzRef = state.amazonRefundFeeMap[r.pedido];
    if (r.useOquesobraLiq && amzRef) {
      const tarifa = typeof amzRef === "object" ? (amzRef.tarifa || 0) : Number(amzRef || 0);
      const totalReemb = typeof amzRef === "object" ? (amzRef.total || 0) : 0;
      if (recebido < 0 && tarifa > 0) {
        recebido = Number((recebido + tarifa).toFixed(2));
      } else if (recebido > 0 && totalReemb < 0) {
        recebido = Number((recebido + totalReemb).toFixed(2));
      }
    }

    // Se houver Envio Proprio na aba Note para este pedido, subtrai o frete do recebido
    const epInfo = state.noteData && state.noteData.envioProprioMap ? state.noteData.envioProprioMap[r.pedido] : null;
    if (epInfo && epInfo.valor > 0) {
      const origRec = recebido;
      recebido = Number((recebido - epInfo.valor).toFixed(2));
      state.envioProprioApplied[r.pedido] = { originalRecebido: origRec, fretePago: epInfo.valor };
    }

    const isDup = counts[r.pedido] >= 2 || state.existingOrders.has(r.pedido);
    if (isDup) dupCount++;

    // PROCV custo (D; S:T; 2; 0)
    const custoUnit = sku ? (state.costMap[sku.toLowerCase()] || 0) : 0;

    // Para Mercado Livre, prioriza Valor Total de Produtos do UpSeller (evita frete/cupom no GROSS_AMOUNT)
    const upPrice = state.upsellerPriceMap[r.pedido] || (r.altPedido ? state.upsellerPriceMap[r.altPedido] : 0) || 0;
    const preco = (r.useUpsellerPrice && upPrice > 0) ? upPrice : r.preco;

    // Quantidade (Unid): 1º planilha de vendas -> 2º UpSeller Qtd (apenas se pedido tiver 1 linha no UpSeller e dividido pelo kit) -> 3º Oquesobra (CUSTO P. / Custo Unitario)
    const kitSize = extractKitSizeFromSku(sku);
    let unid = r.unid > 1 ? r.unid : 1;
    const upRowsCount = Number((state.upsellerRowCountMap && (state.upsellerRowCountMap[r.pedido] || (r.altPedido ? state.upsellerRowCountMap[r.altPedido] : 0))) || 1);
    const upQtyRaw = Number(state.upsellerQtyMap[r.pedido] || (r.altPedido ? state.upsellerQtyMap[r.altPedido] : 0) || 0);
    if (unid === 1 && upRowsCount <= 1 && upQtyRaw > 1) {
      let cand = 1;
      const kits = upQtyRaw / kitSize;
      if (kits >= 1 && Math.abs(kits - Math.round(kits)) < 0.05) {
        cand = Math.round(kits);
      } else if (kitSize === 1) {
        cand = upQtyRaw;
      }
      // Trava de sanidade: nunca multiplicar se (Qtd * Custo) > Preco * 1.15
      if (cand > 1 && !(custoUnit > 0 && preco > 0 && (cand * custoUnit) > (preco * 1.15))) {
        unid = cand;
      }
    } else if (unid === 1 && sale && sale.custoP > 0 && custoUnit > 0) {
      const ratio = sale.custoP / custoUnit;
      if (ratio >= 1.5 && Math.abs(ratio - Math.round(ratio)) < 0.08) {
        const cand = Math.round(ratio);
        if (cand > 1 && !(custoUnit > 0 && preco > 0 && (cand * custoUnit) > (preco * 1.15))) {
          unid = cand;
        }
      }
    }

    // Lucro Bruto (G) = Recebido (F) - (Unid (C) * Custo)
    const lucroBruto = recebido - (unid * custoUnit);

    // Comissao (H) = 25% de G; se G < 0, H = G
    const comissao = lucroBruto < 0 ? lucroBruto : lucroBruto * 0.25;

    // Lucro Liq (I) = G - H
    const lucroLiq = lucroBruto - comissao;

    // Margem (N) = I / E
    const margem = preco > 0 ? lucroLiq / preco : 0;

    // Se o pedido existir no UpSeller (por pedido ou PACK_ID) e a entrega vier vazia ou generica ("Amazon"), puxa o Metodo de Envio
    const upsellerEntrega = normalizeDeliveryName(state.upsellerMap[r.pedido] || (r.altPedido ? state.upsellerMap[r.altPedido] : "") || "");
    const entregaFinal = (!r.entrega || r.entrega === "Amazon") && upsellerEntrega ? upsellerEntrega : normalizeDeliveryName(r.entrega || upsellerEntrega);

    return {
      duplicado: isDup ? "X" : "",
      marketplace,
      unid,
      produto: sku || "(SKU não encontrado)",
      skuFromPlatform,
      preco,
      recebido,
      custoUnit,
      lucroBruto,
      comissao,
      lucroLiq,
      p: "NÃO PAGO",
      pedido: r.pedido,
      situacao: r.situacao || "",
      entrega: entregaFinal,
      margem
    };
  });

  // Acumula localmente (nao apaga plataformas ja carregadas)
  state.processedOrders = [...state.processedOrders, ...processed];
  state.usingDemo = false;
  saveToLocalStorage();
  refreshUI();

  appendLog(
    `[OK] Processados ${processed.length} pedidos | SKUs encontrados: ${skuMatched} | Duplicados (X): ${dupCount}.`
  );

  // Grava automaticamente os pedidos importados na aba do mes ativo no Google Sheets
  if (state.gasUrl) {
    setSaveToast("saving", `Gravando ${processed.length} pedidos na aba ${state.activeMonth} da planilha...`, 60);
    try {
      const res = await fetch(state.gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "appendOrders",
          sheet: state.activeMonth || "Dez26",
          orders: processed
        })
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Falha ao gravar na planilha");

      // Limpa a fila de importacao para o proximo lote e recarrega TODOS os pedidos da aba no Sheets
      state.bulkQueue = [];
      state.incomeRows = [];
      renderBulkQueue();
      await loadOrdersFromGoogleSheet(true);

      setSaveToast("saved", `${data.appended} pedidos gravados na aba ${data.sheet}!`);
      appendLog(`[Sheets] ${data.appended} pedidos gravados na aba "${data.sheet}" (a partir da linha ${data.startRow}).`);
      showPopup(
        "Importado e gravado na planilha!",
        `${data.appended} pedidos gravados na aba "${data.sheet}" (${skuMatched} SKUs encontrados, ${dupCount} duplicados).`
      );
    } catch (err) {
      setSaveToast("error", `Erro ao gravar na planilha: ${err.message}`);
      appendLog(`[Erro Sheets] ${err.message}`);
      showPopup("Processado localmente (erro no Sheets)", err.message, true);
    }
  } else {
    showPopup(
      "Processamento concluído!",
      `${processed.length} pedidos processados (${skuMatched} SKUs encontrados, ${dupCount} duplicados).`
    );
  }

  switchTab("dashboard");
});

function isMissingSku(order) {
  const p = String((order && order.produto) || "").trim().toLowerCase();
  return !p || p === "(sku não encontrado)" || p === "sku não encontrado" || p === "#n/d" || p === "#n/a";
}

// =========================================================
// RENDERIZACAO DE PEDIDOS E FILTROS
// =========================================================
function renderOrdersTable() {
  const tbody = document.getElementById("orders-tbody");
  const search = document.getElementById("filter-search").value.trim().toLowerCase();
  const mkt = document.getElementById("filter-marketplace").value;
  const onlyDup = document.getElementById("filter-duplicates").checked;
  const onlyMissingSku = document.getElementById("filter-missing-sku").checked;

  const missingTotal = state.processedOrders.filter(isMissingSku).length;
  const badgeOrders = document.getElementById("orders-missing-sku-count");
  if (badgeOrders) badgeOrders.textContent = missingTotal;
  const btnJump = document.getElementById("btn-jump-missing-sku");
  const countJump = document.getElementById("missing-sku-count");
  if (btnJump && countJump) {
    countJump.textContent = missingTotal;
    btnJump.hidden = missingTotal === 0;
  }

  const filtered = state.processedOrders.filter(o => {
    if (mkt && o.marketplace !== mkt) return false;
    if (onlyDup && o.duplicado !== "X") return false;
    if (onlyMissingSku && !isMissingSku(o)) return false;
    if (search) {
      const hay = `${o.pedido} ${o.produto} ${o.entrega} ${o.marketplace}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="13" class="empty-cell">Nenhum pedido encontrado com os filtros atuais.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(o => {
      const globalIdx = state.processedOrders.indexOf(o);
      const missing = isMissingSku(o);
      const val = missing ? "" : (o.produto || "");
      return `
      <tr class="${o.duplicado === "X" ? "row-dup" : (missing ? "row-missing-sku" : "")}">
        <td style="text-align:center">${o.duplicado === "X" ? `<span class="return-badge return-badge-red" title="Pedido duplicado">❐</span>` : ""}</td>
        <td>${o.marketplace}</td>
        <td style="text-align:center">${o.unid}</td>
        <td><input class="inline-edit ${missing ? "sku-missing-tag" : ""}" type="text" list="sku-datalist" data-orders-sku-idx="${globalIdx}" value="${val}" placeholder="(SKU não encontrado)" style="min-width:160px" /></td>
        <td>${formatBRL(o.preco)}</td>
        <td>${formatBRL(o.recebido)}</td>
        <td>${formatBRL(o.custoUnit)}</td>
        <td class="${o.lucroBruto < 0 ? "num-neg" : ""}">${formatBRL(o.lucroBruto)}</td>
        <td class="${o.comissao < 0 ? "num-neg" : ""}">${formatBRL(o.comissao)}</td>
        <td class="${o.lucroLiq < 0 ? "num-neg" : ""}">${formatBRL(o.lucroLiq)}</td>
        <td><span class="pedido-cell"><code>${o.pedido}</code><button type="button" class="btn-copy-pedido" data-copy-pedido="${o.pedido}" title="Copiar pedido" aria-label="Copiar pedido">${COPY_ICON_SVG}</button></span></td>
        <td>${o.entrega}</td>
        <td><span class="margin-badge ${getMarginColorClass(o.margem)}">${formatPct(o.margem)}</span></td>
      </tr>
    `;
    })
    .join("");
}

// Edicao de SKU direto na aba Pedidos com validacao pela Coluna S
document.getElementById("orders-tbody").addEventListener("change", e => {
  const input = e.target.closest("[data-orders-sku-idx]");
  if (!input) return;
  const idx = Number(input.dataset.ordersSkuIdx);
  const order = state.processedOrders[idx];
  if (!order) return;

  let newVal = input.value.trim();
  if (state.skuList.length > 0) {
    const exactMatch = state.skuList.find(s => s.toLowerCase() === newVal.toLowerCase());
    if (!exactMatch) {
      input.value = isMissingSku(order) ? "" : (order.produto || "");
      setSaveToast("error", `SKU "${newVal}" não existe na Coluna S! Escolha um SKU da lista.`);
      return;
    }
    newVal = exactMatch;
  }

  order.produto = newVal;
  const custoUnit = state.costMap[newVal.toLowerCase()] || 0;
  order.custoUnit = custoUnit;
  order.lucroBruto = order.recebido - (order.unid * custoUnit);
  order.comissao = order.lucroBruto < 0 ? order.lucroBruto : order.lucroBruto * 0.25;
  order.lucroLiq = order.lucroBruto - order.comissao;
  order.margem = order.preco > 0 ? order.lucroLiq / order.preco : 0;

  saveToLocalStorage();
  refreshUI();
  queueOrderSaveToSheet(order, { produto: newVal });
});

function populateMarketplaceFilter() {
  const select = document.getElementById("filter-marketplace");
  const current = select.value;
  select.innerHTML = `<option value="">Todos os Marketplaces</option>`;
  state.platforms.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.name;
    opt.textContent = p.name;
    select.appendChild(opt);
  });
  select.value = current;
}

// =========================================================
// EXPORTACAO XLSX
// =========================================================
document.getElementById("btn-export-summary")?.addEventListener("click", () => {
  const rows = state.usingDemo ? DEMO_SUMMARY : buildSummaryFromOrders(state.processedOrders);
  const data = rows.map(r => ({
    Plataforma: r.name,
    Margem: r.faturamento > 0 ? +(r.lucroLiq / r.faturamento).toFixed(4) : 0,
    Faturamento: +r.faturamento.toFixed(2),
    Descontos: +r.descontos.toFixed(2),
    Recebido: +r.recebido.toFixed(2),
    "Lucro Bruto": +r.lucroBruto.toFixed(2),
    Comissão: +r.comissao.toFixed(2),
    "Lucro Líquido": +r.lucroLiq.toFixed(2),
    Qtd: r.qtd
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "MARKETPLACES");
  XLSX.writeFile(wb, "Resumo_Marketplaces_JBC_ELETRO.xlsx");
  showPopup("Exportação concluída!", "Resumo MARKETPLACES exportado em .xlsx.");
});

document.getElementById("btn-push-orders-sheet").addEventListener("click", async () => {
  if (!state.processedOrders.length) {
    showPopup("Sem pedidos", "Importe e processe uma planilha antes de gravar no Google Sheets.", true);
    return;
  }
  if (!state.gasUrl) return;
  setSaveToast("saving", `Gravando ${state.processedOrders.length} pedidos na aba ${state.activeMonth}...`, 55);
  try {
    const res = await fetch(state.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "appendOrders",
        sheet: state.activeMonth || "Dez26",
        orders: state.processedOrders
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao gravar na planilha");
    setSaveToast("saved", `${data.appended} pedidos gravados na aba ${data.sheet}!`);
    showPopup("Gravado na Planilha Google!", `${data.appended} pedidos gravados na aba "${data.sheet}" (a partir da linha ${data.startRow}).`);
  } catch (err) {
    setSaveToast("error", `Erro ao gravar: ${err.message}`);
    showPopup("Erro ao gravar na planilha", err.message, true);
  }
});

document.getElementById("btn-export-orders").addEventListener("click", () => {
  if (!state.processedOrders.length) return;
  const data = state.processedOrders.map(o => ({
    Duplicado: o.duplicado,
    Marketplace: o.marketplace,
    Unid: o.unid,
    Produto: o.produto,
    Preço: +o.preco.toFixed(2),
    Recebido: +o.recebido.toFixed(2),
    "Lucro Bruto": +o.lucroBruto.toFixed(2),
    Comissão: +o.comissao.toFixed(2),
    "Lucro Liq": +o.lucroLiq.toFixed(2),
    Pedido: o.pedido,
    Entrega: o.entrega,
    Margem: +o.margem.toFixed(4)
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Pedidos");
  XLSX.writeFile(wb, "Pedidos_Processados_JBC_ELETRO.xlsx");
  showPopup("Exportação concluída!", `${state.processedOrders.length} pedidos exportados em .xlsx.`);
});

// =========================================================
// PERSISTENCIA E NAVEGACAO
// =========================================================
function saveToLocalStorage() {
  const safeSet = (key, val) => {
    try { localStorage.setItem(key, val); } catch (_) {}
  };
  safeSet("jbc_users", JSON.stringify(state.users));
  safeSet("jbc_platforms", JSON.stringify(state.platforms));
  safeSet("jbc_column_order", JSON.stringify(state.columnOrder));
  safeSet("jbc_detail_column_order", JSON.stringify(state.detailColumnOrder));
  safeSet("jbc_detail_hidden_cols", JSON.stringify(state.detailHiddenCols));
  safeSet("jbc_sku_list", JSON.stringify(state.skuList));
  safeSet("jbc_cost_map", JSON.stringify(state.costMap));
  safeSet("jbc_sales_map", JSON.stringify(state.salesMap));
  safeSet("jbc_upseller_map", JSON.stringify(state.upsellerMap));
  safeSet("jbc_upseller_sku_map", JSON.stringify(state.upsellerSkuMap));
  safeSet("jbc_upseller_qty_map", JSON.stringify(state.upsellerQtyMap));
  safeSet("jbc_upseller_row_count_map", JSON.stringify(state.upsellerRowCountMap || {}));
  safeSet("jbc_upseller_price_map", JSON.stringify(state.upsellerPriceMap));
  safeSet("jbc_upseller_track_map_v1", JSON.stringify(state.upsellerTrackToOrderMap || {}));
  safeSet("jbc_order_to_track_map_v1", JSON.stringify(state.orderToTrackMap || {}));
  safeSet("jbc_m10_applied_v1", JSON.stringify(state.m10AppliedMap || {}));
  safeSet("jbc_m10_avulsos_v1", JSON.stringify(state.m10Avulsos || []));
  safeSet("jbc_returns_map", JSON.stringify(state.returnsMap));
  safeSet("jbc_amazon_refund_fees", JSON.stringify(state.amazonRefundFeeMap));
  safeSet("jbc_import_checklist", JSON.stringify(state.importChecklist));
  safeSet("jbc_envio_proprio_applied", JSON.stringify(state.envioProprioApplied));
  safeSet("jbc_platform_sku_hints", JSON.stringify(state.platformSkuHints));
  safeSet("jbc_note_data", JSON.stringify(state.noteData));
  safeSet("jbc_gas_url", state.gasUrl);
  safeSet("jbc_processed_orders", JSON.stringify(state.processedOrders));
}

function loadFromLocalStorage() {
  try {
    const savedCols = localStorage.getItem("jbc_column_order");
    if (savedCols) {
      const parsed = JSON.parse(savedCols);
      if (Array.isArray(parsed) && parsed.length === DEFAULT_COLUMNS.length) {
        state.columnOrder = parsed;
      }
    }
    const savedDetailCols = localStorage.getItem("jbc_detail_column_order");
    if (savedDetailCols) {
      const parsed = JSON.parse(savedDetailCols).filter(k => k !== "duplicado");
      if (Array.isArray(parsed) && parsed.length > 0) {
        state.detailColumnOrder = parsed;
      }
    }
    const savedDetailHidden = localStorage.getItem("jbc_detail_hidden_cols");
    if (savedDetailHidden) {
      const parsed = JSON.parse(savedDetailHidden);
      if (Array.isArray(parsed)) {
        state.detailHiddenCols = parsed;
      }
    }
    const savedSkuList = localStorage.getItem("jbc_sku_list");
    if (savedSkuList) {
      const parsed = JSON.parse(savedSkuList);
      if (Array.isArray(parsed)) state.skuList = parsed;
    }
    const savedCostMap = localStorage.getItem("jbc_cost_map");
    if (savedCostMap) {
      const parsed = JSON.parse(savedCostMap);
      if (parsed && typeof parsed === "object") state.costMap = parsed;
    }
    const savedNoteData = localStorage.getItem("jbc_note_data");
    if (savedNoteData) {
      const parsed = JSON.parse(savedNoteData);
      if (parsed && typeof parsed === "object") state.noteData = parsed;
    }
    const savedSalesMap = localStorage.getItem("jbc_sales_map");
    if (savedSalesMap) {
      const parsed = JSON.parse(savedSalesMap);
      if (parsed && typeof parsed === "object") {
        state.salesMap = parsed;
        const count = Object.keys(state.salesMap).length;
        const statusSales = document.getElementById("status-sales");
        if (statusSales && count > 0) {
          statusSales.textContent = `Oquesobra em memória: ${count} pedidos salvos para PROCV (não precisa subir de novo).`;
          statusSales.classList.add("ok");
        }
      }
    }
    const savedUpseller = localStorage.getItem("jbc_upseller_map");
    if (savedUpseller) {
      const parsed = JSON.parse(savedUpseller);
      if (parsed && typeof parsed === "object") {
        state.upsellerMap = parsed;
        const count = Object.keys(state.upsellerMap).length;
        const statusUp = document.getElementById("status-upseller");
        if (statusUp && count > 0) {
          statusUp.textContent = `UpSeller em memória: ${count} entregas salvas (não precisa subir de novo).`;
          statusUp.classList.add("ok");
        }
      }
    }
    const savedUpsellerSku = localStorage.getItem("jbc_upseller_sku_map");
    if (savedUpsellerSku) {
      const parsed = JSON.parse(savedUpsellerSku);
      if (parsed && typeof parsed === "object") state.upsellerSkuMap = parsed;
    }
    const savedUpsellerQty = localStorage.getItem("jbc_upseller_qty_map");
    if (savedUpsellerQty) {
      const parsed = JSON.parse(savedUpsellerQty);
      if (parsed && typeof parsed === "object") state.upsellerQtyMap = parsed;
    }
    const savedUpsellerRowCount = localStorage.getItem("jbc_upseller_row_count_map");
    if (savedUpsellerRowCount) {
      const parsed = JSON.parse(savedUpsellerRowCount);
      if (parsed && typeof parsed === "object") state.upsellerRowCountMap = parsed;
    }
    const savedUpsellerPrice = localStorage.getItem("jbc_upseller_price_map");
    if (savedUpsellerPrice) {
      const parsed = JSON.parse(savedUpsellerPrice);
      if (parsed && typeof parsed === "object") state.upsellerPriceMap = parsed;
    }
    const savedReturns = localStorage.getItem("jbc_returns_map");
    if (savedReturns) {
      const parsed = JSON.parse(savedReturns);
      if (parsed && typeof parsed === "object") {
        const filtered = {};
        Object.entries(parsed).forEach(([k, v]) => {
          if (v && !isBuyerCanceledReturnStatus(v.status)) filtered[k] = v;
        });
        state.returnsMap = filtered;
        const rCount = Object.keys(state.returnsMap).length;
        const statusRet = document.getElementById("status-returns");
        if (statusRet && rCount > 0) {
          statusRet.textContent = `Devoluções em memória: ${rCount} pedido(s) salvo(s).`;
          statusRet.classList.add("ok");
        }
      }
    }
    const savedAmzFees = localStorage.getItem("jbc_amazon_refund_fees");
    if (savedAmzFees) {
      const parsed = JSON.parse(savedAmzFees);
      if (parsed && typeof parsed === "object") state.amazonRefundFeeMap = parsed;
    }
    const savedChecklist = localStorage.getItem("jbc_import_checklist");
    if (savedChecklist) {
      const parsed = JSON.parse(savedChecklist);
      if (parsed && typeof parsed === "object") state.importChecklist = parsed;
    }
    const savedEp = localStorage.getItem("jbc_envio_proprio_applied");
    if (savedEp) {
      const parsed = JSON.parse(savedEp);
      if (parsed && typeof parsed === "object") state.envioProprioApplied = parsed;
    }
    const savedPlatHints = localStorage.getItem("jbc_platform_sku_hints");
    if (savedPlatHints) {
      const parsed = JSON.parse(savedPlatHints);
      if (parsed && typeof parsed === "object") state.platformSkuHints = parsed;
    }
    const savedUsers = localStorage.getItem("jbc_users");
    if (savedUsers) {
      const parsed = JSON.parse(savedUsers);
      if (Array.isArray(parsed) && parsed.length > 0) state.users = parsed;
    }
    const savedPlatforms = localStorage.getItem("jbc_platforms");
    if (savedPlatforms) {
      const parsed = JSON.parse(savedPlatforms);
      if (Array.isArray(parsed) && parsed.length > 0) state.platforms = parsed;
    }
    const savedUrl = localStorage.getItem("jbc_gas_url");
    if (savedUrl) {
      state.gasUrl = savedUrl;
    }
    const urlInput = document.getElementById("input-gas-url");
    if (urlInput) urlInput.value = state.gasUrl;
    const saved = localStorage.getItem("jbc_processed_orders");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        state.processedOrders = parsed;
        state.usingDemo = false;
      }
    }
  } catch (_) {}
}

function refreshUI() {
  const ordCountEl = document.getElementById("orders-count");
  if (ordCountEl) ordCountEl.textContent = state.processedOrders.length;
  const pill = document.getElementById("data-source-pill");
  const ovPill = document.getElementById("overview-source-pill");

  if (state.usingDemo) {
    if (pill) pill.innerHTML = `Exibindo <strong>dados de demonstração</strong>`;
    if (ovPill) ovPill.innerHTML = `Visão estratégica consolidada — <strong>dados de demonstração</strong>`;
    renderMarketplacesTable(getDemoSummaryRows());
  } else {
    if (pill) pill.innerHTML = `Exibindo <strong>${state.processedOrders.length} pedidos processados</strong> das suas planilhas`;
    if (ovPill) ovPill.innerHTML = `Total de <strong>${state.processedOrders.length} pedidos</strong> processados no mês <strong>${state.activeMonth || "Dez26"}</strong>`;
    renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
  }
  populateMarketplaceFilter();
  renderOrdersTable();
  renderConfigSection();
  renderOverviewPage();
}

// =========================================================
// ABA USUARIOS & PLATAFORMAS + GOOGLE APPS SCRIPT
// =========================================================
function renderConfigSection() {
  const usersList = document.getElementById("users-list");
  const newPlatformUserSelect = document.getElementById("select-new-platform-user");
  const tbody = document.getElementById("platforms-config-tbody");
  if (!usersList || !newPlatformUserSelect || !tbody) return;

  // Chips de usuarios
  usersList.innerHTML = state.users
    .map(
      (u, idx) => `
      <span class="user-chip">
        ${u}
        <button type="button" title="Remover usuário" data-remove-user="${idx}">&times;</button>
      </span>
    `
    )
    .join("");

  // Select de usuario ao criar plataforma
  newPlatformUserSelect.innerHTML = state.users
    .map(u => `<option value="${u}">${u}</option>`)
    .join("");

  // Tabela de plataformas
  tbody.innerHTML = state.platforms
    .map((p, idx) => {
      const options = state.users
        .map(u => `<option value="${u}" ${p.user === u ? "selected" : ""}>${u}</option>`)
        .join("");
      return `
        <tr>
          <td>
            <span class="platform-badge" style="background:${p.bg};color:${p.color}">${p.name}</span>
          </td>
          <td>
            <select class="input" data-platform-user="${idx}">
              ${options}
            </select>
          </td>
          <td>
            <input type="color" value="${p.bg}" data-platform-bg="${idx}" title="Cor de fundo" />
          </td>
          <td>
            <button type="button" class="btn btn-danger-outline btn-sm" data-remove-platform="${idx}">Remover</button>
          </td>
        </tr>
      `;
    })
    .join("");

  const syncStatus = document.getElementById("sync-status");
  if (syncStatus && state.gasUrl) {
    syncStatus.textContent = "URL configurada. Pronta para salvar ou carregar da planilha.";
    syncStatus.classList.add("ok");
  }
}

document.getElementById("form-add-user").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("input-new-user");
  const name = input.value.trim();
  if (!name) return;
  if (!state.users.some(u => u.toLowerCase() === name.toLowerCase())) {
    state.users.push(name);
    saveToLocalStorage();
    refreshUI();
    showPopup("Usuário criado!", `O usuário "${name}" foi adicionado com sucesso.`);
  }
  input.value = "";
});

document.getElementById("users-list").addEventListener("click", e => {
  const btn = e.target.closest("[data-remove-user]");
  if (!btn) return;
  const idx = Number(btn.dataset.removeUser);
  if (state.users.length <= 1) return;
  state.users.splice(idx, 1);
  saveToLocalStorage();
  refreshUI();
});

document.getElementById("form-add-platform").addEventListener("submit", e => {
  e.preventDefault();
  const nameInput = document.getElementById("input-new-platform");
  const userSelect = document.getElementById("select-new-platform-user");
  const bgInput = document.getElementById("input-new-platform-bg");
  const colorInput = document.getElementById("input-new-platform-color");

  const name = nameInput.value.trim();
  if (!name) return;
  if (state.platforms.some(p => p.name.toLowerCase() === name.toLowerCase())) return;

  state.platforms.push({
    name,
    user: userSelect.value || state.users[0] || "",
    bg: bgInput.value || "#f44336",
    color: colorInput.value || "#ffffff"
  });
  saveToLocalStorage();
  refreshUI();
  nameInput.value = "";
  showPopup("Plataforma criada!", `A plataforma "${name}" foi vinculada a ${userSelect.value}.`);
});

document.getElementById("platforms-config-tbody").addEventListener("change", e => {
  const userSelect = e.target.closest("[data-platform-user]");
  if (userSelect) {
    const idx = Number(userSelect.dataset.platformUser);
    state.platforms[idx].user = userSelect.value;
    saveToLocalStorage();
    return;
  }
  const bgInput = e.target.closest("[data-platform-bg]");
  if (bgInput) {
    const idx = Number(bgInput.dataset.platformBg);
    state.platforms[idx].bg = bgInput.value;
    saveToLocalStorage();
    refreshUI();
  }
});

document.getElementById("platforms-config-tbody").addEventListener("click", e => {
  const btn = e.target.closest("[data-remove-platform]");
  if (!btn) return;
  const idx = Number(btn.dataset.removePlatform);
  state.platforms.splice(idx, 1);
  saveToLocalStorage();
  refreshUI();
});

// Sincronizacao com Google Apps Script
document.getElementById("btn-save-gas-url").addEventListener("click", () => {
  const url = document.getElementById("input-gas-url").value.trim();
  state.gasUrl = url;
  saveToLocalStorage();
  const statusEl = document.getElementById("sync-status");
  statusEl.textContent = url ? "URL do Apps Script salva com sucesso!" : "URL removida.";
  statusEl.classList.toggle("ok", !!url);
});

document.getElementById("btn-sync-push").addEventListener("click", async () => {
  const statusEl = document.getElementById("sync-status");
  if (!state.gasUrl) {
    statusEl.textContent = "Informe e salve a URL do Apps Script primeiro.";
    statusEl.classList.remove("ok");
    return;
  }
  statusEl.textContent = "Enviando plataformas e usuários para a planilha...";
  try {
    const items = state.platforms.map(p => ({
      plataforma: p.name,
      usuario: p.user
    }));
    const res = await fetch(state.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ items })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao salvar");
    statusEl.textContent = `Salvo com sucesso na planilha (${data.saved} plataformas gravadas nas colunas A e B)!`;
    statusEl.classList.add("ok");
    showPopup("Salvo na Planilha Google!", `${data.saved} plataformas e seus usuários responsáveis foram gravados nas colunas A e B.`);
  } catch (err) {
    statusEl.textContent = `Erro ao salvar na planilha: ${err.message}`;
    statusEl.classList.remove("ok");
    showPopup("Erro ao salvar", err.message, true);
  }
});

document.getElementById("btn-sync-pull").addEventListener("click", async () => {
  const statusEl = document.getElementById("sync-status");
  if (!state.gasUrl) {
    statusEl.textContent = "Informe e salve a URL do Apps Script primeiro.";
    statusEl.classList.remove("ok");
    return;
  }
  statusEl.textContent = "Carregando plataformas e usuários da planilha...";
  try {
    const res = await fetch(state.gasUrl);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao carregar");

    if (Array.isArray(data.items) && data.items.length > 0) {
      const existingColors = {};
      state.platforms.forEach(p => {
        existingColors[p.name.toLowerCase()] = { bg: p.bg, color: p.color };
      });

      const userSet = new Set(state.users);
      state.platforms = data.items.map(item => {
        if (item.usuario) userSet.add(item.usuario);
        const style = existingColors[item.plataforma.toLowerCase()] || { bg: "#5c1133", color: "#ffffff" };
        return {
          name: item.plataforma,
          user: item.usuario,
          bg: style.bg,
          color: style.color
        };
      });
      state.users = Array.from(userSet);
      saveToLocalStorage();
      refreshUI();
      statusEl.textContent = `Carregado da planilha (${state.platforms.length} plataformas)!`;
      statusEl.classList.add("ok");
      showPopup("Carregado da Planilha Google!", `${state.platforms.length} plataformas sincronizadas com sucesso.`);
    } else {
      statusEl.textContent = "A aba PU na planilha está vazia.";
      showPopup("Aba vazia", "A aba PU na planilha ainda não tem dados.", true);
    }
  } catch (err) {
    statusEl.textContent = `Erro ao carregar da planilha: ${err.message}`;
    statusEl.classList.remove("ok");
    showPopup("Erro ao carregar", err.message, true);
  }
});

function appendLog(msg) {
  const box = document.getElementById("process-log");
  const time = new Date().toLocaleTimeString("pt-BR");
  box.textContent += `\n[${time}] ${msg}`;
  box.scrollTop = box.scrollHeight;
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  if (tabName === "overview") {
    renderOverviewPage();
  }
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("btn-reset-cols")?.addEventListener("click", () => {
  try {
    const tpl = JSON.parse(localStorage.getItem("jbc_home_col_template_v1") || "null");
    if (tpl && Array.isArray(tpl.order) && Array.isArray(tpl.hidden)) {
      state.columnOrder = tpl.order;
      state.hiddenHomeCols = tpl.hidden;
      localStorage.setItem("jbc_home_hidden_cols_v1", JSON.stringify(state.hiddenHomeCols));
    } else {
      state.columnOrder = DEFAULT_COLUMNS.map(c => c.key);
      state.hiddenHomeCols = [];
      localStorage.setItem("jbc_home_hidden_cols_v1", JSON.stringify([]));
    }
  } catch {
    state.columnOrder = DEFAULT_COLUMNS.map(c => c.key);
    state.hiddenHomeCols = [];
  }
  state.sortKey = null;
  state.sortDir = null;
  saveToLocalStorage();
  refreshUI();
});

document.getElementById("btn-load-demo")?.addEventListener("click", () => {
  state.usingDemo = true;
  refreshUI();
});

document.getElementById("btn-clear-data").addEventListener("click", () => {
  state.processedOrders = [];
  state.incomeRows = [];
  state.bulkQueue = [];
  state.existingOrders = new Set();
  state.usingDemo = true;
  localStorage.removeItem("jbc_processed_orders");
  renderBulkQueue();
  refreshUI();
  appendLog("[Limpeza] Dados locais removidos.");
});

document.getElementById("btn-clear-sheet").addEventListener("click", async () => {
  const sheet = state.activeMonth || "Dez26";
  if (!(await showConfirmPopup("Zerar aba na planilha?", `Tem certeza que deseja ZERAR todos os pedidos da aba "${sheet}" na planilha Google? (As fórmulas, checkboxes e tabela de custos serão preservados.)`, "Sim, zerar"))) {
    return;
  }
  if (!state.gasUrl) return;
  setSaveToast("saving", `Zerando aba ${sheet} na planilha Google...`, 50);
  try {
    const res = await fetch(state.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "clearOrders", sheet })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao zerar aba");
    state.processedOrders = [];
    state.existingOrders = new Set();
    saveToLocalStorage();
    refreshUI();
    setSaveToast("saved", `Aba ${data.sheet} zerada com sucesso!`);
    showPopup("Planilha zerada!", `Os pedidos da aba "${data.sheet}" foram limpos mantendo todas as fórmulas e checkboxes.`);
  } catch (err) {
    setSaveToast("error", `Erro ao zerar: ${err.message}`);
    showPopup("Erro ao zerar planilha", err.message, true);
  }
});

document.getElementById("filter-search").addEventListener("input", renderOrdersTable);
document.getElementById("filter-marketplace").addEventListener("change", renderOrdersTable);
document.getElementById("filter-duplicates").addEventListener("change", renderOrdersTable);
document.getElementById("filter-missing-sku").addEventListener("change", renderOrdersTable);

document.getElementById("btn-jump-missing-sku").addEventListener("click", () => {
  document.getElementById("filter-missing-sku").checked = true;
  document.getElementById("filter-duplicates").checked = false;
  document.getElementById("filter-marketplace").value = "";
  document.getElementById("filter-search").value = "";
  switchTab("orders");
  renderOrdersTable();
});

// =========================================================
// BARRA DE CARREGAMENTO / SALVAMENTO NO CANTO INFERIOR DIREITO
// =========================================================
let saveToastTimer = null;

function setSaveToast(mode, text, progressPct) {
  const toast = document.getElementById("save-toast");
  const icon = document.getElementById("save-toast-icon");
  const textEl = document.getElementById("save-toast-text");
  const bar = document.getElementById("save-progress-bar");
  if (!toast) return;

  clearTimeout(saveToastTimer);
  toast.hidden = false;
  toast.classList.remove("saved", "error");

  if (mode === "saving") {
    icon.textContent = "";
    textEl.textContent = text || "Salvando alteração na planilha...";
    bar.style.width = `${progressPct || 45}%`;
  } else if (mode === "saved") {
    toast.classList.add("saved");
    icon.textContent = "✓";
    textEl.textContent = text || "Alteração salva na planilha!";
    bar.style.width = "100%";
    saveToastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  } else if (mode === "error") {
    toast.classList.add("error");
    icon.textContent = "!";
    textEl.textContent = text || "Erro ao salvar na planilha.";
    bar.style.width = "100%";
    saveToastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
  }
}

// =========================================================
// SINCRONIZACAO DE PEDIDOS DIRETO DA PLANILHA GOOGLE
// =========================================================
async function loadOrdersFromGoogleSheet(silent = false) {
  if (!state.gasUrl) {
    if (!silent) showPopup("URL não configurada", "Configure a URL do Apps Script na aba Usuários & Plataformas.", true);
    return;
  }
  setSaveToast("saving", `Carregando aba ${state.activeMonth} da planilha Google...`, 35);
  try {
    const pdvMonth = MONTH_MAP[state.activeMonth] || 12;
    const res = await fetch(`${state.gasUrl}?action=getOrders&sheet=${encodeURIComponent(state.activeMonth)}&pdvMonth=${pdvMonth}`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao carregar pedidos");

    if (data.costMap) {
      state.costMap = data.costMap;
    }
    if (Array.isArray(data.skuList) && data.skuList.length > 0) {
      state.skuList = data.skuList;
      renderSkuDatalist();
    }
    const rawOrders = data.orders || [];
    const pedCounts = {};
    rawOrders.forEach(o => {
      const p = String(o.pedido || "").trim();
      if (p) pedCounts[p] = (pedCounts[p] || 0) + 1;
    });
    state.processedOrders = rawOrders.map((o, i) => {
      const p = String(o.pedido || "").trim();
      const base = {
        ...o,
        duplicado: (o.duplicado === "X" || (p && pedCounts[p] >= 2)) ? "X" : "",
        _id: o.rowIndex ? `row_${o.rowIndex}` : `idx_${i}`
      };
      // Para Facebook/PDV, recalcula Lucro Bruto = Recebido - (Unid * Custo) usando tabela S:T
      if (String(base.marketplace || "").trim().toLowerCase() === "facebook") {
        const skuK = String(base.produto || "").trim().toLowerCase();
        const unitC = (skuK && state.costMap && state.costMap[skuK]) ? Number(state.costMap[skuK]) : Number(base.custoUnit || 0);
        if (unitC > 0) {
          const unid = Number(base.unid || 1) || 1;
          const rec = Number(base.recebido || 0);
          const preco = Number(base.preco || 0);
          const lb = Number((rec - (unid * unitC)).toFixed(2));
          const com = Number((lb * 0.25).toFixed(2));
          const liq = Number((lb - com).toFixed(2));
          base.custoUnit = unitC;
          base.lucroBruto = lb;
          base.comissao = com;
          base.lucroLiq = liq;
          base.margem = preco > 0 ? liq / preco : 0;
        }
      }
      return base;
    });
    if (data.noteData) {
      state.noteData = data.noteData;
    }
    if (Array.isArray(data.returnsList) && data.returnsList.length > 0) {
      data.returnsList.forEach(r => {
        if (r.pedido && !isBuyerCanceledReturnStatus(r.status)) {
          state.returnsMap[r.pedido] = r;
        }
      });
      const rCount = Object.keys(state.returnsMap).length;
      const statusRet = document.getElementById("status-returns");
      if (statusRet && rCount > 0) {
        statusRet.textContent = `Devoluções sincronizadas (aba D): ${rCount} pedido(s).`;
        statusRet.classList.add("ok");
      }
      renderReturnsPage();
    }
    state.usingDemo = false;
    state.processedOrders = (state.processedOrders || []).filter(o => !isGhostEmptyOrder(o));
    fixZeroReceivedOrders(state.processedOrders);
    saveToLocalStorage();
    refreshUI();
    if (state.activePlatform) renderPlatformDetail();
    setSaveToast("saved", `${state.processedOrders.length} pedidos carregados da aba ${state.activeMonth}!`);
    if (!silent) {
      await offerApplyEnvioProprioToSheet();
    }
  } catch (err) {
    setSaveToast("error", `Erro ao carregar: ${err.message}`);
  }
}

document.getElementById("btn-sync-orders-sheet").addEventListener("click", () => loadOrdersFromGoogleSheet(false));
document.getElementById("btn-detail-sync").addEventListener("click", () => loadOrdersFromGoogleSheet(false));
document.getElementById("btn-detail-clear-platform").addEventListener("click", async () => {
  const plat = state.activePlatform;
  if (!plat) return;
  if (!state.gasUrl) {
    showPopup("Aviso", "URL do Apps Script não configurada.", true);
    return;
  }
  const ok = await showConfirmPopup(`Zerar ${plat}?`, `Deseja zerar todos os pedidos de "${plat}" na aba "${state.activeMonth}" da planilha Google? As outras plataformas e fórmulas da planilha serão preservadas.`, "Sim, zerar");
  if (!ok) return;

  setSaveToast("saving", `Zerando pedidos de ${plat} na aba ${state.activeMonth}...`, 40);
  try {
    const res = await fetch(state.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "clearOrders",
        sheet: state.activeMonth || "Dez26",
        platform: plat
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao zerar plataforma na planilha");

    state.processedOrders = state.processedOrders.filter(o => (o.marketplace || "").toLowerCase() !== plat.toLowerCase());
    saveToLocalStorage();
    setSaveToast("saved", `${data.clearedRows || 0} pedido(s) de ${plat} zerados na aba ${state.activeMonth}!`, 100);
    await loadOrdersFromGoogleSheet(true);
    renderPlatformDetail();
  } catch (err) {
    setSaveToast("error", `Erro ao zerar ${plat}: ${err.message}`, 100);
  }
});

// =========================================================
// PAGINA DE DETALHES DA PLATAFORMA + EDICAO INLINE
// =========================================================
document.getElementById("marketplaces-tbody").addEventListener("click", e => {
  const cell = e.target.closest("[data-open-platform]");
  if (!cell) return;
  openPlatformDetail(cell.dataset.openPlatform);
});

document.getElementById("btn-back-marketplaces").addEventListener("click", () => {
  state.activePlatform = null;
  switchTab("dashboard");
});

function openPlatformDetail(platformName) {
  state.activePlatform = platformName;
  state.detailSortKey = null;
  state.detailSortDir = null;
  document.getElementById("detail-filter-search").value = "";
  document.getElementById("detail-filter-delivery").value = "";
  document.querySelectorAll("#detail-status-checkboxes input[data-status-opt]").forEach(cb => { cb.checked = false; });
  updateDetailStatusFilterLabel();

  // Mostra Shopee Acelera apenas para Shopee, e M10 apenas para Shopee e Mercado Livre
  const platLower = String(platformName || "").toLowerCase();
  const acelWrap = document.getElementById("btn-detail-acelera-wrap");
  if (acelWrap) acelWrap.style.display = platLower.includes("shopee") ? "" : "none";
  const m10Wrap = document.getElementById("btn-detail-m10-wrap");
  if (m10Wrap) m10Wrap.style.display = (platLower.includes("shopee") || platLower.includes("mercado livre")) ? "" : "none";

  // Mostra a secao de detalhes sem destacar nenhuma aba fixa
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.getElementById("tab-platform-detail").classList.add("active");

  renderPlatformDetail();
}

function getOrdersForPlatform(platformName) {
  return state.processedOrders.filter(o => o.marketplace === platformName);
}

function renderPlatformDetail() {
  const platformName = state.activePlatform;
  if (!platformName) return;

  const pInfo = state.platforms.find(p => p.name === platformName) || { name: platformName, user: "-", bg: "#5c1133", color: "#ffffff" };
  const badge = document.getElementById("detail-platform-badge");
  badge.textContent = pInfo.name;
  badge.style.background = pInfo.bg;
  badge.style.color = pInfo.color;
  document.getElementById("detail-platform-user").textContent = pInfo.user ? `Responsável: ${pInfo.user}` : "";

  const allOrders = getOrdersForPlatform(platformName);

  // KPIs
  let fat = 0, rec = 0, lucroL = 0, qtd = 0, lossCount = 0;
  allOrders.forEach(o => {
    fat += o.preco;
    rec += o.recebido;
    lucroL += o.lucroLiq;
    qtd += o.unid;
    if (o.lucroBruto < 0 || o.lucroLiq < 0) lossCount++;
  });
  const margem = fat > 0 ? lucroL / fat : 0;
  const mClass = getMarginColorClass(margem);

  document.getElementById("detail-kpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Faturamento</div><div class="kpi-value">${formatBRL(fat)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Recebido</div><div class="kpi-value">${formatBRL(rec)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Lucro Líquido</div><div class="kpi-value ${lucroL < 0 ? "num-neg" : ""}">${formatBRL(lucroL)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Margem Média</div><div class="kpi-value"><span class="margin-badge ${mClass}">${formatPct(margem)}</span></div></div>
    <div class="kpi-card"><div class="kpi-label">Unidades Vendidas</div><div class="kpi-value">${qtd}</div></div>
    <div class="kpi-card" id="kpi-card-loss" style="cursor:pointer" title="Clique para filtrar somente os pedidos com prejuízo"><div class="kpi-label">Pedidos com Prejuízo</div><div class="kpi-value ${lossCount > 0 ? "num-neg" : ""}">${lossCount}</div></div>
  `;
  const lossCard = document.getElementById("kpi-card-loss");
  if (lossCard) {
    lossCard.addEventListener("click", () => {
      const cb = document.querySelector('#detail-status-checkboxes input[data-status-opt="loss"]');
      if (cb) {
        cb.checked = !cb.checked;
        updateDetailStatusFilterLabel();
        renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
        const tbl = document.querySelector(".detail-orders-table") || cb;
        tbl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Insights: Produtos mais vendidos, Produtos com prejuizo, Por tipo de entrega
  const bySku = {};
  const byDelivery = {};
  allOrders.forEach(o => {
    const sku = o.produto || "(Sem SKU)";
    if (!bySku[sku]) bySku[sku] = { sku, qtd: 0, fat: 0, lucro: 0 };
    bySku[sku].qtd += o.unid;
    bySku[sku].fat += o.preco;
    bySku[sku].lucro += o.lucroLiq;

    const ent = o.entrega || "(Sem entrega)";
    if (!byDelivery[ent]) byDelivery[ent] = { ent, qtd: 0, lucro: 0 };
    byDelivery[ent].qtd += 1;
    byDelivery[ent].lucro += o.lucroLiq;
  });

  const topProducts = Object.values(bySku).sort((a, b) => b.qtd - a.qtd).slice(0, 6);
  const lossProducts = Object.values(bySku).filter(x => x.lucro < 0).sort((a, b) => a.lucro - b.lucro).slice(0, 6);
  const deliveries = Object.values(byDelivery).sort((a, b) => b.qtd - a.qtd);

  document.getElementById("insight-top-products").innerHTML = topProducts.length
    ? topProducts.map(p => `<div class="insight-item"><span><strong>${p.sku}</strong> (${p.qtd} un)</span><span>${formatBRL(p.fat)}</span></div>`).join("")
    : `<span class="muted">Nenhum pedido carregado para esta plataforma. Clique em "Recarregar da Planilha".</span>`;

  const lossInsightEl = document.getElementById("insight-loss-products");
  const lossInsightTitle = lossInsightEl ? lossInsightEl.closest(".insight-card")?.querySelector("h3") : null;
  const isFacebookDetail = String(state.activePlatform || "").trim().toLowerCase() === "facebook";
  if (isFacebookDetail && lossInsightEl) {
    if (lossInsightTitle) lossInsightTitle.textContent = "Resultado por Vendedor";
    const fbSellers = ["Alexandre", "Allyson", "Junior", "Jeremias", "Johnathan"];
    const bySeller = {};
    fbSellers.forEach(s => { bySeller[s.toLowerCase()] = { nome: s, qtd: 0, fat: 0, comissao: 0, lucro: 0 }; });
    allOrders.forEach(o => {
      const rawV = String(o.vendedor || o.situacao || "").trim();
      const vKey = rawV.toLowerCase();
      const matchedKey = Object.keys(bySeller).find(k => vKey && (vKey === k || vKey.includes(k) || k.includes(vKey)));
      const targetKey = matchedKey || (rawV ? vKey : "sem_vendedor");
      if (!bySeller[targetKey]) bySeller[targetKey] = { nome: rawV || "Sem vendedor", qtd: 0, fat: 0, comissao: 0, lucro: 0 };
      const com = Number(o.lucroBruto || 0) * 0.25;
      const liq = Number(o.lucroBruto || 0) - com;
      bySeller[targetKey].qtd += Number(o.unid || 1) || 1;
      bySeller[targetKey].fat += Number(o.preco || 0);
      bySeller[targetKey].comissao += com;
      bySeller[targetKey].lucro += liq;
    });
    const sellerRows = Object.values(bySeller).filter(s => fbSellers.some(f => f.toLowerCase() === s.nome.toLowerCase()) || s.qtd > 0);
    lossInsightEl.innerHTML = sellerRows.map(s => `
      <div class="insight-item">
        <span><strong>${s.nome}</strong> (${s.qtd} un)</span>
        <span>${formatBRL(s.fat)} &middot; <strong style="color:#4ade80" title="Comissão 25%">${formatBRL(s.comissao)}</strong></span>
      </div>
    `).join("");
  } else if (lossInsightEl) {
    if (lossInsightTitle) lossInsightTitle.textContent = "Produtos com Prejuízo";
    lossInsightEl.innerHTML = lossProducts.length
      ? lossProducts.map(p => `<div class="insight-item"><span><strong>${p.sku}</strong> (${p.qtd} un)</span><span class="num-neg">${formatBRL(p.lucro)}</span></div>`).join("")
      : `<span class="muted">Nenhum produto com prejuízo nesta plataforma.</span>`;
  }

  document.getElementById("insight-deliveries").innerHTML = deliveries.length
    ? deliveries.map(d => `<div class="insight-item"><span><strong>${d.ent}</strong> (${d.qtd})</span><span class="${d.lucro < 0 ? "num-neg" : ""}">${formatBRL(d.lucro)}</span></div>`).join("")
    : `<span class="muted">Sem dados de entrega.</span>`;

  // Popula filtro de tipo de entrega
  const delSelect = document.getElementById("detail-filter-delivery");
  const curDel = delSelect.value;
  delSelect.innerHTML = `<option value="">Todos os tipos de entrega</option>` +
    deliveries.map(d => `<option value="${d.ent}">${d.ent} (${d.qtd})</option>`).join("");
  delSelect.value = curDel;

  renderDetailOrdersTable(allOrders);
  renderDetailDeliveryChart(allOrders);
}

function ensureNewDetailColsSynced() {
  DEFAULT_DETAIL_COLUMNS.forEach(c => {
    if (!state.detailColumnOrder.includes(c.key)) {
      state.detailColumnOrder.push(c.key);
    }
  });
}

function getVisibleDetailColumns() {
  ensureNewDetailColsSynced();
  const defMap = {};
  DEFAULT_DETAIL_COLUMNS.forEach(c => { defMap[c.key] = c; });
  const hiddenSet = new Set(state.detailHiddenCols);
  return state.detailColumnOrder
    .filter(k => !hiddenSet.has(k) && defMap[k])
    .map(k => defMap[k]);
}

function renderDetailColumnPicker() {
  const box = document.getElementById("detail-col-checkboxes");
  if (!box) return;
  const defMap = {};
  DEFAULT_DETAIL_COLUMNS.forEach(c => { defMap[c.key] = c; });
  const hiddenSet = new Set(state.detailHiddenCols);

  box.innerHTML = state.detailColumnOrder
    .map(k => {
      const col = defMap[k];
      if (!col) return "";
      const checked = !hiddenSet.has(k) ? "checked" : "";
      return `<label><input type="checkbox" data-toggle-detail-col="${k}" ${checked} /> ${col.label}</label>`;
    })
    .join("");
}

function renderDetailOrdersTable(allOrders) {
  const theadRow = document.getElementById("detail-thead-row");
  const tbody = document.getElementById("detail-orders-tbody");
  const isFacebookTbl = String(state.activePlatform || "").trim().toLowerCase() === "facebook";
  const visibleCols = getVisibleDetailColumns().filter(c => {
    if (!isFacebookTbl && (c.key === "vendedor" || c.key === "data")) return false;
    return true;
  });

  // Renderiza cabecalho arrastavel e clicavel para ordenar
  theadRow.innerHTML = "";
  let draggedDetailKey = null;

  visibleCols.forEach(col => {
    const th = document.createElement("th");
    th.draggable = true;
    th.dataset.sort = col.key;
    th.title = "Clique para ordenar (maior/menor) ou arraste para mudar a ordem da coluna";

    let arrow = "⇅";
    if (state.detailSortKey === col.key) {
      arrow = state.detailSortDir === "desc" ? "▼" : "▲";
    }
    th.innerHTML = `${col.label} <span class="sort-icon">${arrow}</span>`;

    th.addEventListener("click", () => {
      if (state.detailSortKey !== col.key) {
        state.detailSortKey = col.key;
        state.detailSortDir = "desc";
      } else if (state.detailSortDir === "desc") {
        state.detailSortDir = "asc";
      } else {
        state.detailSortKey = null;
        state.detailSortDir = null;
      }
      renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
    });

    th.addEventListener("dragstart", e => {
      draggedDetailKey = col.key;
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", col.key);
    });
    th.addEventListener("dragover", e => {
      e.preventDefault();
      th.classList.add("drag-over");
    });
    th.addEventListener("dragleave", () => {
      th.classList.remove("drag-over");
    });
    th.addEventListener("drop", e => {
      e.preventDefault();
      th.classList.remove("drag-over");
      const fromKey = draggedDetailKey || e.dataTransfer.getData("text/plain");
      const toKey = col.key;
      if (!fromKey || fromKey === toKey) return;
      const fromIdx = state.detailColumnOrder.indexOf(fromKey);
      const toIdx = state.detailColumnOrder.indexOf(toKey);
      if (fromIdx === -1 || toIdx === -1) return;
      state.detailColumnOrder.splice(fromIdx, 1);
      state.detailColumnOrder.splice(toIdx, 0, fromKey);
      saveToLocalStorage();
      renderDetailColumnPicker();
      renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
    });

    theadRow.appendChild(th);
  });

  renderDetailColumnPicker();

  const search = document.getElementById("detail-filter-search").value.trim().toLowerCase();
  const delivery = document.getElementById("detail-filter-delivery").value;
  const selectedStatuses = Array.from(document.querySelectorAll("#detail-status-checkboxes input[data-status-opt]:checked"))
    .map(cb => cb.dataset.statusOpt);

  const isPlatformSku = o => {
    const p = String(o.produto || "").trim();
    const isEmpty = !p || p === "(SKU não encontrado)";
    const hint = state.platformSkuHints[o.pedido] || "";
    if (o.skuFromPlatform) return true;
    if (hint && (isEmpty || p.toLowerCase() === hint.toLowerCase())) return true;
    if (!isEmpty && state.skuList.length > 0) {
      const lower = p.toLowerCase();
      return !state.skuList.some(s => String(s).trim().toLowerCase() === lower);
    }
    return false;
  };

  const cleanAllOrders = (allOrders || []).filter(o => !isGhostEmptyOrder(o));
  const revWrap = document.getElementById("detail-review-progress-wrap");
  if (revWrap) {
    const totalToReviewEver = cleanAllOrders.filter(o => orderHasReviewFlag(o, isPlatformSku)).length;
    const pendingCount = cleanAllOrders.filter(o => orderNeedsReview(o, isPlatformSku)).length;
    const doneCount = Math.max(0, totalToReviewEver - pendingCount);
    const pct = totalToReviewEver > 0 ? Math.round((doneCount / totalToReviewEver) * 100) : 100;
    const activeStyle = state.detailOnlyReview
      ? "outline:2px solid #3b82f6;box-shadow:0 0 0 2px rgba(59,130,246,0.25)"
      : "";
    revWrap.innerHTML = totalToReviewEver > 0 ? `
      <div id="btn-toggle-detail-review" role="button" tabindex="0" style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;cursor:pointer;${activeStyle}" class="returns-progress-card" title="Clique para filtrar apenas os pedidos que precisam de revisão">
        <span style="font-size:13px;font-weight:700;white-space:nowrap">Revisão: <strong style="color:${pendingCount === 0 ? "#16a34a" : "#f59e0b"}">${pendingCount} pendente(s)</strong> (${doneCount}/${totalToReviewEver} — ${pct}%)${state.detailOnlyReview ? " · Filtrando pendentes" : ""}</span>
        <div style="flex:1;height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden">
          <div style="width:${pct}%;height:100%;background:#16a34a;transition:width 0.25s ease"></div>
        </div>
      </div>
    ` : "";
  }

  let list = cleanAllOrders.filter(o => {
    if (state.detailOnlyReview && !orderNeedsReview(o, isPlatformSku)) return false;
    if (delivery && (o.entrega || "(Sem entrega)") !== delivery) return false;
    if (selectedStatuses.length > 0) {
      const entL = String(o.entrega || "").toLowerCase();
      const isDirectOrFlex = entL.includes("entrega direta") || entL.includes("flex");
      const hasM10 = !!(state.m10AppliedMap && state.m10AppliedMap[o.pedido]);
      const hasEP = !!((state.envioProprioApplied && state.envioProprioApplied[o.pedido]) || (state.noteData && state.noteData.envioProprioMap && state.noteData.envioProprioMap[o.pedido]));
      const matchesAny = selectedStatuses.some(st => {
        if (st === "loss") return (o.lucroBruto < 0 || o.lucroLiq < 0);
        if (st === "dup") return o.duplicado === "X";
        if (st === "missing_sku") return isMissingSku(o);
        if (st === "platform_sku") return isPlatformSku(o);
        if (st === "return") return !!state.returnsMap[o.pedido];
        if (st === "no_m10") return isDirectOrFlex && !hasM10 && !hasEP;
        if (st === "envio_proprio") return hasEP;
        if (st === "valor_novo") return Boolean(o.pedido && getReviewLaterMap()[o.pedido]);
        return false;
      });
      if (!matchesAny) return false;
    }
    if (search) {
      const hay = `${o.pedido} ${o.produto} ${o.situacao || ""} ${o.entrega || ""}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (state.detailSortKey && state.detailSortDir) {
    const dir = state.detailSortDir === "desc" ? -1 : 1;
    const key = state.detailSortKey;
    list = [...list].sort((a, b) => {
      if (typeof a[key] === "number" || typeof b[key] === "number") {
        return ((Number(a[key]) || 0) - (Number(b[key]) || 0)) * dir;
      }
      return String(a[key] || "").localeCompare(String(b[key] || ""), "pt-BR") * dir;
    });
  }

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="${Math.max(1, visibleCols.length)}" class="empty-cell">Nenhum pedido encontrado. Clique em "Recarregar da Planilha" para puxar da JBC_ELETRO_2027.</td></tr>`;
    return;
  }

  fixZeroReceivedOrders(state.processedOrders);

  const basePriceBySku = buildBasePriceBySku(state.processedOrders);
  const rates = computeGlobalRates(state.processedOrders);
  const { taxRate } = rates;

  tbody.innerHTML = list.map((o, listIdx) => {
    const globalIdx = state.processedOrders.indexOf(o);
    const popDownClass = listIdx < 6 ? " popover-down" : "";
    const preco = Number(o.preco || 0);
    const rec = Number(o.recebido || 0);
    const retInfo = state.returnsMap[o.pedido];
    const isCanceled = rec <= 0 || (retInfo && /aprovada|autorizada|reembolso/i.test(String(retInfo.status || "")));
    const isFacebook = String(o.marketplace || "").trim().toLowerCase() === "facebook";
    const platFeeVal = preco > 0 ? Math.max(0, preco - rec) : 0;
    const platFeePct = preco > 0 ? (platFeeVal / preco) * 100 : 0;
    const taxVal = (isCanceled || isFacebook) ? 0 : preco * taxRate;
    const skuK = String(o.produto || "").trim().toLowerCase();
    const unitC = Number(o.custoUnit || 0) || (skuK ? Number(state.costMap[skuK] || 0) : 0);
    const custoPedido = unitC * (Number(o.unid || 1) || 1);
    const logVal = isFacebook ? 0 : getOrderLogisticsCost(o, custoPedido, isCanceled, rates);
    const jurosVal = (!isCanceled && !isFacebook && custoPedido > 0) ? (custoPedido * (rates.jurosRate || 0)) : 0;
    const orderLogRate = isDirectOrFlex(o) ? rates.retiradaFabricaRate : rates.logisticsRate;
    const lucroRealEst = Number(o.lucroBruto || 0) - taxVal - logVal - jurosVal;

    const cells = visibleCols.map(col => {
      switch (col.key) {
        case "duplicado":
          return `<td style="text-align:center"><span class="dup-x">${o.duplicado || ""}</span></td>`;
        case "unid": {
          const sug = getQuantitySuggestion(o, basePriceBySku);
          const isUserQty = !!(state.userEditedFields && state.userEditedFields[o.pedido] && state.userEditedFields[o.pedido].unid);
          const upQtyVal = Number((state.upsellerQtyMap && state.upsellerQtyMap[o.pedido]) || 0);
          const qtySource = isUserQty ? "Usuário" : (Number(o.unid) > 1 && upQtyVal > 1 ? "UpSeller" : "Padrão");
          let qtyBadge = "";
          if (sug) {
            qtyBadge = `<span class="qty-badge-wrap">
              <span class="sku-platform-badge" tabindex="0">!</span>
              <div class="qty-popover${popDownClass}">
                <div class="qty-popover-title">Sugestão: ${sug.qty} un</div>
                <div class="qty-popover-reason">${sug.reason}</div>
                <div class="qty-popover-actions">
                  <button type="button" class="qty-pop-btn qty-pop-btn-accept" data-accept-qty="${sug.qty}" data-order-idx="${globalIdx}">✓ Aceitar (${sug.qty})</button>
                  <button type="button" class="qty-pop-btn qty-pop-btn-reject" data-reject-qty="${o.pedido}">✕ Recusar</button>
                </div>
              </div>
            </span>`;
          }
          return `<td title="Fonte: ${qtySource}"><div class="qty-cell-wrap"><input class="inline-edit small-input" type="number" min="1" step="1" data-field="unid" value="${o.unid}" title="Fonte: ${qtySource}" />${qtyBadge}</div></td>`;
        }
        case "produto": {
          const hintSku = state.platformSkuHints[o.pedido] || "";
          const isEmpty = !o.produto || o.produto === "(SKU não encontrado)";
          const displaySku = isEmpty && hintSku ? hintSku : (o.produto || "");
          const fromPlat = isPlatformSku(o);
          const isUserSku = !!(state.userEditedFields && state.userEditedFields[o.pedido] && state.userEditedFields[o.pedido].produto);
          const inOquesobra = !!(state.salesMap && state.salesMap[o.pedido] && state.salesMap[o.pedido].sku);
          const inUpsellerSku = !!(state.upsellerSkuMap && state.upsellerSkuMap[o.pedido]);
          const skuSource = isUserSku ? "Usuário" : (fromPlat ? "Planilha" : (inOquesobra ? "Oquesobra" : (inUpsellerSku ? "UpSeller" : "Planilha")));
          const hasExactInColS = displaySku && state.skuList.some(s => String(s).trim().toLowerCase() === displaySku.trim().toLowerCase());
          let badge = "";
          if (fromPlat) {
            if (hasExactInColS) {
              badge = `<button type="button" class="sku-platform-badge sku-confirmable" data-confirm-sku="${o.pedido}" title="SKU Importado da plataforma — existe igual na Coluna S! Clique para confirmar e remover o ícone">!</button>`;
            } else {
              badge = `<span class="sku-platform-badge" title="SKU Importado da plataforma (não cadastrado na Coluna S)">!</span>`;
            }
          }
          return `<td title="Fonte: ${skuSource}"><div class="sku-cell-wrap"><input class="inline-edit" type="text" list="sku-datalist" data-field="produto" value="${displaySku}" placeholder="Digite um SKU..." title="Fonte: ${skuSource}" />${badge}</div></td>`;
        }
        case "preco":
          return `<td><input class="inline-edit num-input ${o.preco < 0 ? "num-neg" : ""}" type="text" data-field="preco" value="${formatBRL(o.preco)}" /></td>`;
        case "taxaVal":
          return `<td title="Taxa da plataforma: ${platFeePct.toFixed(1).replace(".", ",")}%">${formatBRL(platFeeVal)}</td>`;
        case "recebido": {
          const acelRec = state.shopeeAceleraMap ? state.shopeeAceleraMap[o.pedido] : null;
          const m10Rec = state.m10AppliedMap ? state.m10AppliedMap[o.pedido] : null;
          const epRec = state.envioProprioApplied ? state.envioProprioApplied[o.pedido] : null;
          // Mostra o Recebido puro da plataforma (sem descontar M10 / Envio Proprio, que entram em Descontos / Lucro Bruto)
          let displayRec = Number(o.recebido || 0);
          if (m10Rec && m10Rec.originalRecebido !== undefined) {
            const frete = Number(m10Rec.freteM10 || 0);
            displayRec = Math.abs(Number(m10Rec.originalRecebido) + frete) < 0.02 ? 0 : Number(m10Rec.originalRecebido);
          } else if (epRec && epRec.originalRecebido !== undefined) {
            const frete = Number(epRec.fretePago || 0);
            displayRec = Math.abs(Number(epRec.originalRecebido) + frete) < 0.02 ? 0 : Number(epRec.originalRecebido);
          }
          let popHtml = "";
          if (acelRec) {
            const taxaAcel = Number(acelRec.taxaServico || 0);
            const recAnt = Number(acelRec.recebidoOriginal || (Number(o.recebido || 0) + taxaAcel));
            popHtml = `<div class="recebido-popover${popDownClass}">
              <div class="recebido-pop-title">Shopee Acelera</div>
              <div class="recebido-pop-row"><span>Recebido anterior:</span><strong>${formatBRL(recAnt)}</strong></div>
              <div class="recebido-pop-row"><span>Taxa Shopee Acelera:</span><strong style="color:#fb923c">-${formatBRL(taxaAcel)}</strong></div>
            </div>`;
          }
          return `<td><div class="recebido-cell-wrap"><input class="inline-edit num-input ${displayRec < 0 ? "num-neg" : ""}" type="text" data-field="recebido" value="${formatBRL(displayRec)}" />${popHtml}</div></td>`;
        }
        case "lucroBruto": {
          const lbPop = `<div class="recebido-popover${popDownClass}">
            <div class="recebido-pop-title">Lucro Bruto</div>
            <div class="recebido-pop-row"><span>Recebido:</span><strong>${formatBRL(rec)}</strong></div>
            <div class="recebido-pop-row"><span>Custo (${o.unid} un):</span><strong style="color:#f87171">-${formatBRL(custoPedido)}</strong></div>
            <div class="recebido-pop-row recebido-pop-total"><span>Lucro Bruto:</span><strong style="color:${o.lucroBruto < 0 ? "#f87171" : "#4ade80"}">${formatBRL(o.lucroBruto)}</strong></div>
          </div>`;
          return `<td><div class="recebido-cell-wrap"><span class="${o.lucroBruto < 0 ? "num-neg" : ""}">${formatBRL(o.lucroBruto)}</span>${lbPop}</div></td>`;
        }
        case "imposto":
          return `<td title="Imposto (${(taxRate * 100).toFixed(1).replace(".", ",")}% s/ Faturamento)">${formatBRL(taxVal)}</td>`;
        case "logistica": {
          const m10L = state.m10AppliedMap ? state.m10AppliedMap[o.pedido] : null;
          const epL = (state.envioProprioApplied && state.envioProprioApplied[o.pedido]) || (state.noteData && state.noteData.envioProprioMap && state.noteData.envioProprioMap[o.pedido]);
          const hasM10OrEp = !!(m10L || epL);
          const freteDireto = m10L ? Number(m10L.freteM10 || 0) : (epL ? Number(epL.fretePago || epL.valor || 0) : 0);
          const displayLogVal = hasM10OrEp ? freteDireto : logVal;
          const logSourceLabel = m10L
            ? "M10 Entregas"
            : epL
              ? "Envio Próprio"
              : isDirectOrFlex(o)
                ? "Retirada Fábrica (s/ Ent. Local)"
                : "Entrega Local + Ret. Fábrica";
          const logPop = `<div class="recebido-popover${popDownClass}">
            <div class="recebido-pop-title">Logística</div>
            <div class="recebido-pop-row"><span>Fonte:</span><strong>${logSourceLabel}</strong></div>
            <div class="recebido-pop-row recebido-pop-total"><span>Valor:</span><strong>${formatBRL(displayLogVal)}</strong></div>
          </div>`;
          return `<td><div class="recebido-cell-wrap"><span>${formatBRL(displayLogVal)}</span>${logPop}</div></td>`;
        }
        case "juros":
          return `<td title="Juros (${((rates.jurosRate || 0) * 100).toFixed(1).replace(".", ",")}% s/ Custo)">${formatBRL(jurosVal)}</td>`;
        case "lucroBrReal": {
          const m10Lbr = state.m10AppliedMap ? state.m10AppliedMap[o.pedido] : null;
          const epLbr = (state.envioProprioApplied && state.envioProprioApplied[o.pedido]) || (state.noteData && state.noteData.envioProprioMap && state.noteData.envioProprioMap[o.pedido]);
          const extraFreightRow = m10Lbr
            ? `<div class="recebido-pop-row"><span>M10:</span><strong style="color:#fb923c">-${formatBRL(m10Lbr.freteM10 || 0)}</strong></div>`
            : epLbr
              ? `<div class="recebido-pop-row"><span>Envio Próprio:</span><strong style="color:#60a5fa">-${formatBRL(epLbr.fretePago || epLbr.valor || 0)}</strong></div>`
              : "";
          const lbrPop = `<div class="recebido-popover${popDownClass}">
            <div class="recebido-pop-row"><span>Recebido:</span><strong>${formatBRL(rec)}</strong></div>
            <div class="recebido-pop-row"><span>Taxa (${platFeePct.toFixed(1).replace(".", ",")}%):</span><strong style="color:#f87171">-${formatBRL(platFeeVal)}</strong></div>
            <div class="recebido-pop-row"><span>Custo (${o.unid} un):</span><strong style="color:#f87171">-${formatBRL(custoPedido)}</strong></div>
            <div class="recebido-pop-row" style="border-top:1px solid rgba(255,255,255,0.12);padding-top:4px;margin-top:4px"><span>Lucro Bruto:</span><strong>${formatBRL(o.lucroBruto)}</strong></div>
            <div class="recebido-pop-row"><span>Imposto:</span><strong style="color:#f87171">-${formatBRL(taxVal)}</strong></div>
            <div class="recebido-pop-row"><span>Logística${(m10Lbr || epLbr) ? " (Ret. Fáb.)" : ""}:</span><strong style="color:#f87171">-${formatBRL(logVal)}</strong></div>
            ${extraFreightRow}
            <div class="recebido-pop-row"><span>Juros:</span><strong style="color:#f87171">-${formatBRL(jurosVal)}</strong></div>
            <div class="recebido-pop-row recebido-pop-total"><span>Lucro Bruto:</span><strong style="color:${lucroRealEst < 0 ? "#f87171" : "#4ade80"}">${formatBRL(lucroRealEst)}</strong></div>
          </div>`;
          return `<td><div class="recebido-cell-wrap"><span class="${lucroRealEst < 0 ? "num-neg" : ""}">${formatBRL(lucroRealEst)}</span>${lbrPop}</div></td>`;
        }
        case "comissao": {
          const comReal = lucroRealEst * 0.25;
          return `<td class="${comReal < 0 ? "num-neg" : ""}">${formatBRL(comReal)}</td>`;
        }
        case "lucroLiq": {
          const comReal = lucroRealEst * 0.25;
          const liqReal = lucroRealEst - comReal;
          return `<td class="${liqReal < 0 ? "num-neg" : ""}">${formatBRL(liqReal)}</td>`;
        }
        case "p": {
          const curP = String(o.p || "NÃO PAGO").trim().toUpperCase();
          const pOpts = ["NÃO PAGO", "PAGO"];
          if (curP && !pOpts.includes(curP)) pOpts.push(curP);
          return `<td><select class="inline-edit" data-field="p" style="width:108px">${pOpts.map(opt => `<option value="${opt}" ${curP === opt ? "selected" : ""}>${opt}</option>`).join("")}</select></td>`;
        }
        case "pedido": {
          const dupBadge = o.duplicado === "X"
            ? `<span class="return-badge return-badge-red" title="Pedido duplicado (aparece mais de uma vez)">❐</span><button type="button" data-delete-dup-order="${globalIdx}" style="border:none;background:transparent;cursor:pointer;font-size:13px;padding:0 2px;vertical-align:middle;opacity:0.85" title="Excluir esta cópia duplicada">🗑️</button>`
            : "";
          const retBadge = renderReturnBadgeHtml(state.returnsMap[o.pedido]);
          const epNote = state.noteData && state.noteData.envioProprioMap ? state.noteData.envioProprioMap[o.pedido] : null;
          const epApplied = state.envioProprioApplied[o.pedido];
          let truckBadge = "";
          if (epNote || epApplied) {
            const frete = epApplied ? epApplied.fretePago : (epNote ? epNote.valor : 0);
            const origRec = epApplied ? epApplied.originalRecebido : (Number(o.recebido || 0) + frete);
            const tip = `Envio Próprio | Recebido original: ${formatBRL(origRec)} | Frete pago (Note): ${formatBRL(frete)}`;
            truckBadge = `<span class="truck-badge" title="${tip}"><span class="truck-icon">🚚</span></span>`;
          }
          const acelInfo = state.shopeeAceleraMap ? state.shopeeAceleraMap[o.pedido] : null;
          const acelBadge = acelInfo
            ? `<span class="acelera-badge" title="Shopee Acelera | Taxa de serviço: ${formatBRL(acelInfo.taxaServico || 0)} | Recebido real: ${formatBRL(acelInfo.valorRecebido || o.recebido)}">$</span>`
            : "";
          const m10Info = state.m10AppliedMap ? state.m10AppliedMap[o.pedido] : null;
          const m10Badge = m10Info
            ? `<span class="m10-badge" title="M10 Entregas (${m10Info.rastreio || ""}) | Recebido original: ${formatBRL(m10Info.originalRecebido || 0)} | Frete M10: -${formatBRL(m10Info.freteM10 || 0)}">M10</span>`
            : "";
          const missingFreightBadge = (isDirectOrFlex(o) && !epNote && !epApplied && !m10Info)
            ? `<span class="truck-badge-missing" title="Entrega Direta / Flex sem custo de frete associado (M10 ou Envio Próprio)"><span class="truck-missing-bg">🚚</span><svg class="truck-missing-warn" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M10 2 L19 18 H1 Z" fill="#facc15" stroke="#b45309" stroke-width="1.2"/><text x="10" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">?</text></svg></span>`
            : "";
          const revLaterMap = getReviewLaterMap();
          const revLater = o.pedido ? revLaterMap[o.pedido] : null;
          const revLaterBadge = revLater
            ? `<button type="button" data-clear-review-later="${o.pedido}" style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:50%;border:none;background:#3b82f6;color:#ffffff;font-size:11.5px;font-weight:800;cursor:pointer;margin-left:3px;vertical-align:middle;line-height:1" title="Valor da Nova Planilha Atualizado | Antes: ${formatBRL(revLater.oldRec)} | Depois: ${formatBRL(revLater.newRec)} (clique para remover selo)">?</button>`
            : "";
          const isReviewed = Boolean(o.pedido && getReviewedOrdersMap()[o.pedido]);
          const reviewedBadge = isReviewed
            ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.38);background:transparent;color:rgba(255,255,255,0.58);font-size:10.5px;font-weight:800;margin-left:3px;vertical-align:middle;line-height:1" title="Pedido revisado">!</span>`
            : "";
          return `<td><span class="pedido-cell"><code>${o.pedido || ""}</code>${dupBadge}${retBadge}${truckBadge}${acelBadge}${m10Badge}${missingFreightBadge}${revLaterBadge}${reviewedBadge}${o.pedido ? `<button type="button" class="btn-copy-pedido" data-copy-pedido="${o.pedido}" title="Copiar pedido" aria-label="Copiar pedido">${COPY_ICON_SVG}</button>` : ""}</span></td>`;
        }
        case "situacao":
          return `<td><input class="inline-edit" type="text" data-field="situacao" value="${o.situacao || ""}" /></td>`;
        case "entrega":
          return `<td><input class="inline-edit" type="text" data-field="entrega" value="${o.entrega || ""}" /></td>`;
        case "vendedor":
          return `<td><strong>${o.vendedor || o.situacao || "-"}</strong></td>`;
        case "data":
          return `<td>${o.data || "-"}</td>`;
        case "rastreio": {
          let rast = (state.orderToTrackMap && state.orderToTrackMap[o.pedido]) || "";
          if (!rast && state.m10AppliedMap && state.m10AppliedMap[o.pedido]) {
            rast = state.m10AppliedMap[o.pedido].rastreio || "";
          }
          if (!rast && state.upsellerTrackToOrderMap) {
            const found = Object.keys(state.upsellerTrackToOrderMap).find(k => state.upsellerTrackToOrderMap[k] === o.pedido);
            if (found) rast = found;
          }
          return `<td><code style="font-size:11.5px">${rast || "-"}</code></td>`;
        }
        case "margem": {
          const comReal = lucroRealEst * 0.25;
          const liqReal = lucroRealEst - comReal;
          const margemReal = o.preco > 0 ? liqReal / o.preco : 0;
          return `<td><span class="margin-badge ${getMarginColorClass(margemReal)}">${formatPct(margemReal)}</span></td>`;
        }
        default:
          return `<td></td>`;
      }
    }).join("");
    return `<tr class="${o.duplicado === "X" ? "row-dup" : (isMissingSku(o) ? "row-missing-sku" : "")}" data-order-idx="${globalIdx}">${cells}</tr>`;
  }).join("");
}

// Menu Colunas (Exibir / Ocultar)
document.getElementById("btn-detail-columns").addEventListener("click", e => {
  e.stopPropagation();
  const menu = document.getElementById("detail-col-menu");
  menu.hidden = !menu.hidden;
});

document.addEventListener("click", e => {
  const menu = document.getElementById("detail-col-menu");
  if (menu && !menu.hidden && !e.target.closest(".col-picker-wrap")) {
    menu.hidden = true;
  }
});

document.getElementById("detail-col-checkboxes").addEventListener("change", e => {
  const cb = e.target.closest("[data-toggle-detail-col]");
  if (!cb) return;
  const key = cb.dataset.toggleDetailCol;
  const hiddenSet = new Set(state.detailHiddenCols);
  if (cb.checked) {
    hiddenSet.delete(key);
  } else {
    // Garante pelo menos 1 coluna visivel
    if (DEFAULT_DETAIL_COLUMNS.length - hiddenSet.size <= 1) {
      cb.checked = true;
      return;
    }
    hiddenSet.add(key);
  }
  state.detailHiddenCols = Array.from(hiddenSet);
  saveToLocalStorage();
  renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
});

document.getElementById("btn-detail-save-cols")?.addEventListener("click", () => {
  try {
    localStorage.setItem("jbc_detail_saved_preset_v1", JSON.stringify({
      order: [...(state.detailColumnOrder || DEFAULT_DETAIL_COLUMNS.map(c => c.key))],
      hidden: [...(state.detailHiddenCols || [])]
    }));
  } catch (_) {}
  saveToLocalStorage();
  setSaveToast("saved", "Filtro de colunas e ordem salvo como padrão!");
});

document.getElementById("btn-detail-reset-cols").addEventListener("click", () => {
  let restored = false;
  try {
    const raw = localStorage.getItem("jbc_detail_saved_preset_v1");
    if (raw) {
      const preset = JSON.parse(raw);
      if (preset && Array.isArray(preset.order) && Array.isArray(preset.hidden)) {
        state.detailColumnOrder = [...preset.order];
        state.detailHiddenCols = [...preset.hidden];
        restored = true;
      }
    }
  } catch (_) {}
  if (!restored) {
    state.detailColumnOrder = DEFAULT_DETAIL_COLUMNS.map(c => c.key);
    state.detailHiddenCols = [];
  }
  state.detailSortKey = null;
  state.detailSortDir = null;
  saveToLocalStorage();
  renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
  if (restored) setSaveToast("saved", "Filtro padrão salvo restaurado!");
});

function updateDetailStatusFilterLabel() {
  const btn = document.getElementById("btn-detail-status-filter");
  if (!btn) return;
  const count = document.querySelectorAll("#detail-status-checkboxes input[data-status-opt]:checked").length;
  btn.textContent = count > 0 ? `Situações (${count}) ▾` : "Situações (Todas) ▾";
}

// Filtros da pagina de detalhes
["detail-filter-search", "detail-filter-delivery"].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener(el.type === "text" ? "input" : "change", () => {
    renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
  });
});

document.getElementById("btn-detail-status-filter")?.addEventListener("click", e => {
  e.stopPropagation();
  const menu = document.getElementById("detail-status-menu");
  if (menu) menu.hidden = !menu.hidden;
});

document.getElementById("detail-status-checkboxes")?.addEventListener("change", () => {
  updateDetailStatusFilterLabel();
  renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
});

document.getElementById("btn-detail-status-all")?.addEventListener("click", () => {
  document.querySelectorAll("#detail-status-checkboxes input[data-status-opt]").forEach(cb => { cb.checked = true; });
  updateDetailStatusFilterLabel();
  renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
});

document.getElementById("btn-detail-status-clear")?.addEventListener("click", () => {
  document.querySelectorAll("#detail-status-checkboxes input[data-status-opt]").forEach(cb => { cb.checked = false; });
  updateDetailStatusFilterLabel();
  renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
});

document.addEventListener("click", e => {
  const menu = document.getElementById("detail-status-menu");
  const btn = document.getElementById("btn-detail-status-filter");
  if (menu && !menu.hidden && !menu.contains(e.target) && e.target !== btn) {
    menu.hidden = true;
  }
});

document.getElementById("btn-detail-clear-filters")?.addEventListener("click", () => {
  const s = document.getElementById("detail-filter-search");
  const d = document.getElementById("detail-filter-delivery");
  if (s) s.value = "";
  if (d) d.value = "";
  document.querySelectorAll("#detail-status-checkboxes input[data-status-opt]").forEach(cb => { cb.checked = false; });
  updateDetailStatusFilterLabel();
  renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
});

function recalcOrderMetrics(order) {
  const mappedCost = order.produto ? state.costMap[order.produto.toLowerCase()] : undefined;
  const custoUnit = mappedCost !== undefined ? mappedCost : (order.custoUnit || 0);
  order.custoUnit = custoUnit;
  const rec = Number(order.recebido || 0);
  order.lucroBruto = rec <= 0 ? rec : (rec - (order.unid * custoUnit));
  order.comissao = order.lucroBruto < 0 ? order.lucroBruto : order.lucroBruto * 0.25;
  order.lucroLiq = order.lucroBruto - order.comissao;
  order.margem = order.preco > 0 ? order.lucroLiq / order.preco : 0;
}

function fixZeroReceivedOrders(orders) {
  if (!Array.isArray(orders)) return;
  orders.forEach(o => {
    // Corrige desconto duplicado de frete M10 (ex: -25,98 quando frete M10 e 12,99 e pedido devolvido/zerado)
    const m10 = o.pedido && state.m10AppliedMap ? state.m10AppliedMap[o.pedido] : null;
    if (m10) {
      const frete = Number(m10.freteM10 || 0);
      const curRec = Number(o.recebido || 0);
      if (frete > 0 && (Math.abs(curRec + (2 * frete)) < 0.05 || Math.abs(Number(m10.originalRecebido || 0) + frete) < 0.05)) {
        m10.originalRecebido = 0;
        o.recebido = -frete;
        o.lucroBruto = -frete;
        o.comissao = -frete * 0.25;
        o.lucroLiq = o.lucroBruto - o.comissao;
        o.margem = o.preco > 0 ? o.lucroLiq / o.preco : 0;
        return;
      }
    }
    const rec = Number(o.recebido || 0);
    if (rec <= 0 && Number(o.lucroBruto || 0) < rec - 0.01) {
      o.lucroBruto = rec;
      o.comissao = rec < 0 ? rec : 0;
      o.lucroLiq = o.lucroBruto - o.comissao;
      o.margem = o.preco > 0 ? o.lucroLiq / o.preco : 0;
    }
  });
}

// Edicao inline -> recalcula regras e salva direto na planilha Google com barra de carregamento
document.getElementById("detail-orders-tbody").addEventListener("change", e => {
  const input = e.target.closest(".inline-edit");
  if (!input) return;
  const tr = input.closest("tr[data-order-idx]");
  if (!tr) return;

  const idx = Number(tr.dataset.orderIdx);
  const order = state.processedOrders[idx];
  if (!order) return;

  const field = input.dataset.field;
  const rawVal = input.value;
  const isNum = field === "unid" || field === "preco" || field === "recebido";
  let newVal = isNum ? parseNumber(rawVal) : rawVal.trim();

  // Validacao de dados do SKU baseada na Coluna S de JBC_ELETRO_2027
  if (field === "produto" && state.skuList.length > 0) {
    const exactMatch = state.skuList.find(s => s.toLowerCase() === String(newVal).toLowerCase());
    if (!exactMatch) {
      input.value = order.produto || "";
      setSaveToast("error", `SKU "${newVal}" não existe na Coluna S! Escolha um SKU da lista.`);
      return;
    }
    newVal = exactMatch;
    input.value = exactMatch;
  }

  order[field] = newVal;
  if (field === "unid" && order.pedido) {
    state.qtySuggestionDismissed[order.pedido] = true;
    saveQtyDismissed();
  }
  if (field === "produto") {
    order.skuFromPlatform = false;
    if (order.pedido && state.platformSkuHints[order.pedido]) {
      delete state.platformSkuHints[order.pedido];
    }
  }

  // Recalcula Lucro Bruto, Comissao, Lucro Liq e Margem
  if (field === "produto") {
    const mappedCost = order.produto ? state.costMap[order.produto.toLowerCase()] : undefined;
    order.custoUnit = mappedCost !== undefined ? mappedCost : 0;
  }
  recalcOrderMetrics(order);

  if (order.pedido) markOrderReviewed(order.pedido);
  saveToLocalStorage();
  renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
  renderPlatformDetail();

  // Registra origem "Usuario" quando editar quantidade ou SKU manualmente
  if (field === "unid" || field === "produto") {
    if (!state.userEditedFields) state.userEditedFields = {};
    if (!state.userEditedFields[order.pedido]) state.userEditedFields[order.pedido] = {};
    state.userEditedFields[order.pedido][field] = true;
    try { localStorage.setItem("jbc_user_edited_fields_v1", JSON.stringify(state.userEditedFields)); } catch (_) {}
  }

  // Enfileira salvamento garantido na Planilha Google
  queueOrderSaveToSheet(order, { [field]: newVal });
});

function queueOrderSaveToSheet(order, changes) {
  if (!state.gasUrl) return;
  state.pendingSaves++;
  setSaveToast("saving", `Salvando alteração (${state.pendingSaves} pendente${state.pendingSaves > 1 ? "s" : ""})...`, 40);

  state.saveQueue = state.saveQueue.then(async () => {
    try {
      const res = await fetch(state.gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "updateOrder",
          sheet: state.activeMonth || "Jan",
          rowIndex: order.rowIndex || 0,
          pedido: order.pedido || "",
          changes
        })
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Falha ao gravar na planilha");
      state.pendingSaves = Math.max(0, state.pendingSaves - 1);
      if (state.pendingSaves === 0) {
        setSaveToast("saved", "Alteração salva na planilha Google!");
      } else {
        setSaveToast("saving", `Salvando (${state.pendingSaves} restante${state.pendingSaves > 1 ? "s" : ""})...`, 70);
      }
    } catch (err) {
      state.pendingSaves = Math.max(0, state.pendingSaves - 1);
      setSaveToast("error", `Erro ao salvar: ${err.message}`);
    }
  });
}

// Exportar apenas a plataforma aberta
document.getElementById("btn-detail-export")?.addEventListener("click", () => {
  const list = getOrdersForPlatform(state.activePlatform);
  if (!list.length) return;
  const data = list.map(o => ({
    Duplicado: o.duplicado,
    Marketplace: o.marketplace,
    Unid: o.unid,
    Produto: o.produto,
    Preço: +o.preco.toFixed(2),
    Recebido: +o.recebido.toFixed(2),
    "Lucro Bruto": +o.lucroBruto.toFixed(2),
    Comissão: +o.comissao.toFixed(2),
    "Lucro Liq": +o.lucroLiq.toFixed(2),
    P: o.p || "",
    Pedido: o.pedido,
    Situação: o.situacao || "",
    Entrega: o.entrega,
    Margem: +o.margem.toFixed(4)
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, state.activePlatform.slice(0, 31));
  XLSX.writeFile(wb, `${state.activePlatform.replace(/\s+/g, "_")}_JBC_ELETRO.xlsx`);
});

// =========================================================
// ABA RESUMO GERAL (GRAFICOS + RANKINGS + USUARIOS)
// =========================================================
const chartInstances = {
  platforms: null,
  deliveries: null,
  profitPlatform: null
};

document.getElementById("btn-overview-sync").addEventListener("click", () => loadOrdersFromGoogleSheet(false));

function renderOverviewPage() {
  const kpisEl = document.getElementById("overview-kpis");
  if (!kpisEl) return;

  const summaryRows = state.usingDemo ? getDemoSummaryRows() : buildSummaryFromOrders(state.processedOrders);
  const orders = state.processedOrders;

  let totalFat = 0, totalRec = 0, totalLucroB = 0, totalCom = 0, totalLucroL = 0, totalQtd = 0;
  summaryRows.forEach(r => {
    totalFat += r.faturamento;
    totalRec += r.recebido;
    totalLucroB += r.lucroBruto;
    totalCom += r.comissao;
    totalLucroL += r.lucroLiq;
    totalQtd += r.qtd;
  });

  const margemGeral = totalFat > 0 ? totalLucroL / totalFat : 0;
  const ticketMedio = totalQtd > 0 ? totalFat / totalQtd : 0;
  const lossOrders = orders.filter(o => o.lucroBruto < 0 || o.lucroLiq < 0).length;
  const rates = computeGlobalRates(orders);
  const extraPricingTotal = (rates.imposto || 0) + (rates.entregaLocal || 0) + (rates.retiradaFabrica || 0) + (rates.jurosTotal || 0);
  const taxaExtraPrecificacao = rates.fatEfetivado > 0 ? (extraPricingTotal / rates.fatEfetivado) : 0;
  const taxaExtraTip = `Imposto (${formatBRL(rates.imposto || 0)}) + Logística (${formatBRL((rates.entregaLocal || 0) + (rates.retiradaFabrica || 0))}) + Juros (${formatBRL(rates.jurosTotal || 0)}) ÷ Fat. Efetivado (${formatBRL(rates.fatEfetivado || 0)})`;

  kpisEl.innerHTML = `
    <div class="kpi-card"><div class="kpi-label">Faturamento Total</div><div class="kpi-value">${formatBRL(totalFat)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Recebido Total</div><div class="kpi-value">${formatBRL(totalRec)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Lucro Líquido</div><div class="kpi-value ${totalLucroL < 0 ? "num-neg" : ""}">${formatBRL(totalLucroL)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Margem Geral</div><div class="kpi-value"><span class="margin-badge ${getMarginColorClass(margemGeral)}">${formatPct(margemGeral)}</span></div></div>
    <div class="kpi-card"><div class="kpi-label">Ticket Médio</div><div class="kpi-value">${formatBRL(ticketMedio)}</div></div>
    <div class="kpi-card"><div class="kpi-label">Unidades / Prejuízos</div><div class="kpi-value">${totalQtd} <span style="font-size:13px" class="${lossOrders > 0 ? "num-neg" : "muted"}">(${lossOrders} prej.)</span></div></div>
    <div class="kpi-card" title="${taxaExtraTip}"><div class="kpi-label">Taxa Extra Precificação</div><div class="kpi-value" style="color:#2563eb">${formatPct(taxaExtraPrecificacao)}</div></div>
  `;

  // Mapa de usuario responsavel por plataforma
  const userByPlatform = {};
  const colorByPlatform = {};
  state.platforms.forEach(p => {
    userByPlatform[p.name] = p.user || "Sem responsável";
    colorByPlatform[p.name] = p.bg || "#5c1133";
  });

  // Calcula desconto de 25% por vendedor vindo de Devolucoes do Mes Anterior
  const orderIdSetU = new Set((orders || []).map(o => o.pedido));
  const prevRetDiscByUser = {};
  Object.values(state.returnsMap || {}).forEach(ret => {
    if (orderIdSetU.has(ret.pedido) || getReturnBadgeInfo(ret.status).key === "cancelada") return;
    const sale = state.salesMap ? state.salesMap[ret.pedido] : null;
    const plat = ret.plataforma || (sale ? sale.loja : "");
    const u = userByPlatform[plat] || "";
    if (!u) return;
    const val = (ret.valorPlanilha !== undefined && ret.valorPlanilha !== null && ret.valorPlanilha !== "")
      ? Number(ret.valorPlanilha)
      : (sale ? Number(sale.liqMkt || 0) : 0);
    const impact = Math.abs(val);
    if (impact > 0) prevRetDiscByUser[u] = (prevRetDiscByUser[u] || 0) + (impact * 0.25);
  });

  // Conta pedidos com lucro negativo por usuario
  const negCountByUser = {};
  (orders || []).forEach(o => {
    if (o.lucroBruto < 0 || o.lucroLiq < 0) {
      const u = userByPlatform[o.marketplace] || "Sem responsável";
      negCountByUser[u] = (negCountByUser[u] || 0) + 1;
    }
  });

  // Desempenho por Usuario Responsavel (Cards com Funko Pop + Comissao - 25% dev. mes anterior)
  // Para Facebook/PDV, atribui faturamento, comissao e lucro diretamente ao Vendedor da coluna PDV
  const knownUsers = ["Alexandre", "Allyson", "Izabela", "Jeremias", "Johnathan", "Junior"];
  const normalizeSellerName = raw => {
    const s = String(raw || "").trim();
    if (!s) return "";
    const sl = s.toLowerCase();
    const found = knownUsers.find(k => k.toLowerCase() === sl || sl.includes(k.toLowerCase()) || k.toLowerCase().includes(sl));
    return found || s;
  };
  const byUser = {};
  summaryRows.forEach(r => {
    if (String(r.name || "").trim().toLowerCase() === "facebook") return; // Facebook distribuido por vendedor abaixo
    const u = userByPlatform[r.name] || "Sem responsável";
    if (!byUser[u]) byUser[u] = { user: u, fat: 0, comissao: 0, lucro: 0, qtd: 0, negCount: negCountByUser[u] || 0, devAntDesc: prevRetDiscByUser[u] || 0 };
    byUser[u].fat += r.faturamento;
    byUser[u].comissao += Number(r.comissao || 0);
    byUser[u].lucro += r.lucroLiq;
    byUser[u].qtd += r.qtd;
  });
  (orders || []).forEach(o => {
    if (String(o.marketplace || "").trim().toLowerCase() !== "facebook") return;
    const u = normalizeSellerName(o.vendedor || o.situacao) || (userByPlatform["Facebook"] || "Allyson");
    if (!byUser[u]) byUser[u] = { user: u, fat: 0, comissao: 0, lucro: 0, qtd: 0, negCount: 0, devAntDesc: prevRetDiscByUser[u] || 0 };
    const com = Number(o.lucroBruto || 0) * 0.25;
    const liq = Number(o.lucroBruto || 0) - com;
    byUser[u].fat += Number(o.preco || 0);
    byUser[u].comissao += com;
    byUser[u].lucro += liq;
    byUser[u].qtd += Number(o.unid || 1) || 1;
    if (o.lucroBruto < 0 || liq < 0) byUser[u].negCount = (byUser[u].negCount || 0) + 1;
  });
  Object.values(byUser).forEach(u => {
    u.comissaoFinal = u.comissao - (u.devAntDesc || 0);
  });
  state._lastUserSummaryMap = byUser;

  const funkoByUser = {
    allyson: "funko-allyson.png?v=2",
    izabela: "funko-johnathan.png?v=2",
    jeremias: "funko-jeremias.png?v=2",
    johnathan: "funko-izabela.png?v=2"
  };

  const userOrder = ["allyson", "izabela", "jeremias", "johnathan"];
  const userRows = Object.values(byUser).sort((a, b) => {
    const ia = userOrder.indexOf(String(a.user || "").trim().toLowerCase());
    const ib = userOrder.indexOf(String(b.user || "").trim().toLowerCase());
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return b.fat - a.fat;
  });
  const usersEl = document.getElementById("overview-users-table");
  if (usersEl) {
    usersEl.innerHTML = userRows.map(u => {
      const m = u.fat > 0 ? u.lucro / u.fat : 0;
      const uKey = String(u.user || "").trim().toLowerCase();
      const avatarSrc = funkoByUser[uKey] || "";
      const avatarHtml = avatarSrc
        ? `<img src="${avatarSrc}" alt="${u.user}" style="width:96px;height:96px;object-fit:contain;flex-shrink:0" />`
        : `<div style="width:96px;height:96px;border-radius:12px;background:#1e293b;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;flex-shrink:0">${String(u.user || "?")[0]}</div>`;
      return `
        <div class="kpi-card" data-user-commission-card="${u.user}" style="display:flex;align-items:center;gap:14px;padding:16px 18px;cursor:pointer" title="Clique para ver o relatório e comissão por plataforma de ${u.user}">
          ${avatarHtml}
          <div style="flex:1;min-width:0">
            <div style="margin-bottom:4px">
              <strong style="font-size:16px">${u.user}</strong>
            </div>
            <div style="margin-bottom:6px">
              <div class="user-card-commission${u.comissaoFinal < 0 ? " neg" : ""}" title="Comissão (25%)${u.devAntDesc > 0 ? ` — já descontado ${formatBRL(u.devAntDesc)} de devoluções do mês anterior` : ""}">${formatBRL(u.comissaoFinal)}</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:3px;font-size:13.5px">
              <span style="color:inherit;white-space:nowrap">Fat.: <strong>${formatBRL(u.fat)}</strong></span>
              <span style="color:inherit;white-space:nowrap">Pedidos: <strong>${u.qtd}</strong></span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Rankings de Produtos (a partir dos pedidos carregados)
  const bySku = {};
  const byDelivery = {};
  orders.forEach(o => {
    const sku = o.produto || "(Sem SKU)";
    if (!bySku[sku]) bySku[sku] = { sku, qtd: 0, fat: 0, lucro: 0 };
    bySku[sku].qtd += o.unid;
    bySku[sku].fat += o.preco;
    bySku[sku].lucro += o.lucroLiq;

    const ent = o.entrega || "(Sem entrega)";
    byDelivery[ent] = (byDelivery[ent] || 0) + 1;
  });

  const skuList = Object.values(bySku).map(s => ({
    ...s,
    margem: s.fat > 0 ? s.lucro / s.fat : 0
  }));

  const topSold = [...skuList].sort((a, b) => b.qtd - a.qtd).slice(0, 10);
  const topMargin = [...skuList].filter(s => s.fat > 0).sort((a, b) => b.margem - a.margem).slice(0, 10);
  const lowMargin = [...skuList].filter(s => s.fat > 0).sort((a, b) => a.margem - b.margem).slice(0, 10);

  const emptyMsg = `<span class="muted">Clique em "Sincronizar Planilha" ou importe suas planilhas para ver o ranking de produtos.</span>`;

  document.getElementById("overview-top-sold").innerHTML = topSold.length
    ? topSold.map(p => `<div class="insight-item"><span><strong>${p.sku}</strong> (${p.qtd} un)</span><span>${formatBRL(p.fat)} &middot; <span class="margin-badge ${getMarginColorClass(p.margem)}">${formatPct(p.margem)}</span></span></div>`).join("")
    : emptyMsg;

  document.getElementById("overview-top-margin").innerHTML = topMargin.length
    ? topMargin.map(p => `<div class="insight-item"><span><strong>${p.sku}</strong> (${p.qtd} un)</span><span>${formatBRL(p.lucro)} &middot; <span class="margin-badge ${getMarginColorClass(p.margem)}">${formatPct(p.margem)}</span></span></div>`).join("")
    : emptyMsg;

  document.getElementById("overview-low-margin").innerHTML = lowMargin.length
    ? lowMargin.map(p => `<div class="insight-item"><span><strong>${p.sku}</strong> (${p.qtd} un)</span><span class="${p.lucro < 0 ? "num-neg" : ""}">${formatBRL(p.lucro)} &middot; <span class="margin-badge ${getMarginColorClass(p.margem)}">${formatPct(p.margem)}</span></span></div>`).join("")
    : emptyMsg;

  // Curva ABC de Rentabilidade (ordenada por Lucro Liquido decrescente)
  renderOverviewAbcCurve(skuList);
  // Termometro da Taxa de Precificacao (4%)
  renderPricingThermometer(orders);
  // Blocos KPI arrastaveis + Painel Destaque (substitui lista Resumo Mensal e tabela M10/Trafego/Prejuizo)
  renderOverviewKpiBlocksAndSpotlight(summaryRows, orders);

  // Graficos Chart.js
  if (typeof Chart === "undefined") return;

  // 1. Participacao (%) por Plataforma (se o canvas existir)
  const activePlatforms = summaryRows.filter(r => r.faturamento > 0);
  if (chartInstances.platforms) { chartInstances.platforms.destroy(); chartInstances.platforms = null; }
  const cPlatEl = document.getElementById("chart-platforms");
  if (cPlatEl) chartInstances.platforms = new Chart(cPlatEl, {
    type: "doughnut",
    data: {
      labels: activePlatforms.map(r => r.name),
      datasets: [{
        data: activePlatforms.map(r => +r.faturamento.toFixed(2)),
        backgroundColor: activePlatforms.map(r => colorByPlatform[r.name] || "#5c1133"),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "right", labels: { boxWidth: 12, font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: ctx => {
              const val = ctx.parsed || 0;
              const pct = totalFat > 0 ? ((val / totalFat) * 100).toFixed(1) : "0.0";
              return ` ${ctx.label}: ${formatBRL(val)} (${pct}%)`;
            }
          }
        }
      }
    }
  });

  // 2. Formas de Entrega (% Pedidos)
  const delEntries = Object.entries(byDelivery).sort((a, b) => b[1] - a[1]);
  const delTotal = delEntries.reduce((acc, [, v]) => acc + v, 0);
  const delPalette = ["#5c1133", "#2563eb", "#f59e0b", "#16a34a", "#dc2626", "#7c3aed", "#0891b2", "#6b7280"];
  // 2. Formas de Entrega (% Pedidos)
  if (chartInstances.deliveries) { chartInstances.deliveries.destroy(); chartInstances.deliveries = null; }
  renderSummaryDeliveryGroupCharts(state.processedOrders);
  const cDelEl = document.getElementById("chart-deliveries");
  if (cDelEl) chartInstances.deliveries = new Chart(cDelEl, {
    type: "doughnut",
    data: {
      labels: delEntries.length ? delEntries.map(([k]) => k) : ["Sem pedidos carregados"],
      datasets: [{
        data: delEntries.length ? delEntries.map(([, v]) => v) : [1],
        backgroundColor: delEntries.length ? delEntries.map(([k]) => getDeliveryChartColor(k)) : ["#e5e7eb"],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "right", labels: { boxWidth: 12, font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: ctx => {
              if (!delEntries.length) return " Sincronize a planilha para ver entregas";
              const val = ctx.parsed || 0;
              const pct = delTotal > 0 ? ((val / delTotal) * 100).toFixed(1) : "0.0";
              return ` ${ctx.label}: ${val} pedidos (${pct}%)`;
            }
          }
        }
      }
    }
  });

  // 3. Lucro Liquido por Plataforma (se o canvas existir)
  if (chartInstances.profitPlatform) { chartInstances.profitPlatform.destroy(); chartInstances.profitPlatform = null; }
  const cProfEl = document.getElementById("chart-profit-platform");
  if (cProfEl) chartInstances.profitPlatform = new Chart(cProfEl, {
    type: "bar",
    data: {
      labels: activePlatforms.map(r => r.name),
      datasets: [{
        label: "Lucro Líquido (R$)",
        data: activePlatforms.map(r => +r.lucroLiq.toFixed(2)),
        backgroundColor: activePlatforms.map(r => r.lucroLiq < 0 ? "#dc2626" : (colorByPlatform[r.name] || "#16a34a")),
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${formatBRL(ctx.parsed.y)}`
          }
        }
      },
      scales: {
        x: { ticks: { font: { size: 10 } } },
        y: { ticks: { callback: v => `R$ ${v}` } }
      }
    }
  });

  // Renderiza os 5 blocos executivos da planilha no Resumo Geral
  renderExecutiveBlocks(summaryRows, orders, totalFat, totalLucroL);
}

const DEFAULT_DESPESAS_FIXAS = [
  { nome: "Aluguel Galpão", valor: 1520.0 },
  { nome: "Aluguel Escritório", valor: 1275.0 },
  { nome: "Água e Luz", valor: 150.0 },
  { nome: "Pró-labore", valor: 10000.0 },
  { nome: "Salário Johnathan", valor: 1300.0 },
  { nome: "Salário Izabela", valor: 800.0 },
  { nome: "ERP", valor: 383.0 },
  { nome: "O que Sobra", valor: 150.0 },
  { nome: "Contador", valor: 750.0 }
];

const DEFAULT_DESPESAS_PONTUAIS = [
  { nome: "Bolha", valor: 689.0 }
];

const DEFAULT_PREJUIZOS_LISTA = [
  { nome: "Vidro", valor: 50.0 }
];

const DEFAULT_M10_TRAFEGO = [
  { name: "Mercado Livre JBC", pedidos: 0, m10: 54.79, trafego: 182.92, prej: 0 },
  { name: "Mercado Livre Jeremias", pedidos: 0, m10: 67.86, trafego: 0, prej: 0 },
  { name: "Mercado Livre Izabela", pedidos: 0, m10: 0, trafego: 0, prej: 0 },
  { name: "Shopee JBC", pedidos: 0, m10: 389.61, trafego: 131.52, prej: 0 },
  { name: "Shopee Allyson", pedidos: 0, m10: 0, trafego: 0, prej: 0 },
  { name: "Shopee Izabela", pedidos: 0, m10: 99.90, trafego: 0, prej: 0 },
  { name: "Shopee Jeremias", pedidos: 0, m10: 39.96, trafego: 0, prej: 0 },
  { name: "Shopee Johnathan", pedidos: 0, m10: 0, trafego: 0, prej: 0 },
  { name: "Amazon JBC", pedidos: 0, m10: 0, trafego: 0, prej: 0 },
  { name: "Amazon Allyson", pedidos: 0, m10: 0, trafego: 0, prej: 0 },
  { name: "Amazon Jeremias", pedidos: 0, m10: 0, trafego: 0, prej: 0 },
  { name: "TikTok JBC", pedidos: 0, m10: 0, trafego: 0, prej: 0 }
];

const DISPUTE_REASONS = [
  { motivo: "Extraviado Pago", win: true, demoVal: 46.33, demoQtd: 1 },
  { motivo: "Disputa Ganha", win: true, demoVal: 743.89, demoQtd: 2 },
  { motivo: "Avariado Não Pago", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Canc s/ Motivo Exato", win: false, demoVal: -856.51, demoQtd: 9 },
  { motivo: "Extraviado Não Pago", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Falha na Entrega", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Faltando Itens", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Mudou de Ideia", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Não Abrimos Disputa", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Não Enviado", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Produto com Defeito", win: false, demoVal: 0, demoQtd: 0 },
  { motivo: "Produto Errado", win: false, demoVal: 0, demoQtd: 0 }
];

function renderExecutiveBlocks(summaryRows, orders, totalFat, totalLucroMkt) {
  // 1. RESUMO MENSAL
  const notesList = (state.noteData && Array.isArray(state.noteData.notes)) ? state.noteData.notes : [];
  const hasNotes = notesList.length > 0;
  let noteEntregaLocal = 0, noteDespPontual = 0, notePrejuizo = 0, noteDespFixa = 0, noteRetFab = 0, noteUber = 0, noteJuros = 0;
  const noteM10ByPlat = {};
  const isNoteJuros = (n) => {
    const nm = normalizeHeader(n.marcador || "");
    const nd = normalizeHeader(n.descricao || "");
    return nm.includes("juros") || (nm.includes("prejuizo") && (nd.includes("juros") || nd.includes("antecipacao") || nd.includes("cartao")));
  };
  let noteJurosAntecip = 0, noteJurosCartao = 0, noteJurosOutros = 0;
  notesList.forEach(n => {
    const nm = normalizeHeader(n.marcador || "");
    const nd = normalizeHeader(n.descricao || "");
    const v = Number(n.valor) || 0;
    if (nm.includes("entregalocal")) noteEntregaLocal += v;
    else if (nm.includes("gastopontual") || nm.includes("despesapontual") || nm.includes("uber")) noteDespPontual += v;
    else if (isNoteJuros(n)) {
      noteJuros += v;
      if (nd.includes("antecipacao")) noteJurosAntecip += v;
      else if (nd.includes("cartao")) noteJurosCartao += v;
      else noteJurosOutros += v;
    }
    else if (nm.includes("prejuizo")) notePrejuizo += v;
    else if (nm.includes("despesafixa") || nm.includes("gastofixo") || nm.includes("imposto")) noteDespFixa += v;
    else if (nm.includes("retiradafabrica")) noteRetFab += v;
    else if (nm.includes("envioproprio") && !String(n.pedido || "").trim()) {
      const pName = String(n.plataforma || "").trim();
      if (pName && pName !== "-") {
        if (!noteM10ByPlat[pName]) noteM10ByPlat[pName] = { pedidos: 0, valor: 0 };
        noteM10ByPlat[pName].pedidos += 1;
        noteM10ByPlat[pName].valor += v;
      }
    }
  });

  const despFixa = hasNotes && noteDespFixa > 0 ? noteDespFixa : DEFAULT_DESPESAS_FIXAS.reduce((a, b) => a + b.valor, 0);
  const despPontual = hasNotes ? noteDespPontual : 1779.90;
  const retiradaFabrica = hasNotes ? noteRetFab : 178.00;
  const entregaLocal = hasNotes ? noteEntregaLocal : 1155.00;
  const prejuizoExtra = hasNotes ? notePrejuizo : 212.00;
  const juros = hasNotes ? noteJuros : 1578.09;

  // Cancelamento: soma dos valores negativos de todas as devolucoes
  const negativeReturns = Object.values(state.returnsMap || {})
    .map(ret => {
      const ord = orders.find(o => o.pedido === ret.pedido);
      const val = (Number(ret.valorFinal) < 0) ? Number(ret.valorFinal) : (ord && ord.recebido < 0 ? ord.recebido : 0);
      return { pedido: ret.pedido, sku: ret.sku || (ord ? ord.produto : "-"), plat: ret.plataforma || (ord ? ord.marketplace : "-"), valor: val };
    })
    .filter(x => x.valor < 0);
  const cancelamento = negativeReturns.reduce((a, x) => a + x.valor, 0);
  const lucroNegativo = orders.length
    ? orders.filter(o => o.lucroLiq < 0).reduce((a, o) => a + o.lucroLiq, 0)
    : -925.02;
  const disputaGanha = orders.length
    ? orders.filter(o => String(o.situacao || "").toLowerCase().includes("disputa ganha")).reduce((a, o) => a + o.recebido, 0)
    : 743.89;
  const outros = 0;

  const m10AvulsoTotal = (state.m10Avulsos || []).reduce((a, x) => a + (Number(x.total) || 0), 0);
  const totalDespesas = despFixa + despPontual + retiradaFabrica + entregaLocal + prejuizoExtra + juros + m10AvulsoTotal;
  const lucroLiqFinal = totalLucroMkt - totalDespesas + disputaGanha + outros;
  const margemLiqFinal = totalFat > 0 ? lucroLiqFinal / totalFat : 0;

  // Grava automaticamente os valores calculados a partir da aba Note direto na planilha Sheets (banco de dados)
  if (hasNotes && state.gasUrl && !state.usingDemo) {
    syncExpensesToSheetFromApp({
      despesaPontual: despPontual,
      retiradaFabrica: retiradaFabrica,
      entregaLocal: entregaLocal,
      prejuizo: prejuizoExtra,
      juros: juros,
      cancelamento: cancelamento,
      disputaGanha: disputaGanha,
      outros: outros
    });
  }

  const btnRow = (key, label) => `<button type="button" class="exec-detail-btn" data-expense-detail="${key}">${label}</button>`;

  const elResumoMensal = document.getElementById("table-resumo-mensal");
  if (elResumoMensal) elResumoMensal.innerHTML = `
    <thead>
      <tr><th colspan="2" class="exec-th-teal">RESUMO MENSAL</th></tr>
      <tr><th class="exec-sub-teal">Critério</th><th class="exec-sub-teal">Valor</th></tr>
    </thead>
    <tbody>
      <tr><td class="exec-label">Faturamento</td><td class="exec-val">${formatBRL(totalFat)}</td></tr>
      <tr class="exec-highlight"><td>Lucro Bruto</td><td>${formatBRL(totalLucroMkt)}</td></tr>
      <tr><th colspan="2" class="exec-th-teal" style="font-size:12.5px">DESPESAS E PREJUÍZOS (clique para detalhar)</th></tr>
      <tr><td class="exec-label">${btnRow("despesa_fixa", "Despesa Fixa")}</td><td class="exec-val">${formatBRL(despFixa)}</td></tr>
      <tr><td class="exec-label">${btnRow("despesa_pontual", "Despesa Pontual")}</td><td class="exec-val">${formatBRL(despPontual)}</td></tr>
      <tr><td class="exec-label">${btnRow("retirada_fabrica", "Retirada Fábrica")}</td><td class="exec-val">${formatBRL(retiradaFabrica)}</td></tr>
      <tr><td class="exec-label">${btnRow("entrega_local", "Entrega Local")}</td><td class="exec-val">${formatBRL(entregaLocal)}</td></tr>
      <tr><td class="exec-label">${btnRow("m10_avulso", "Pedidos Avulso M10")}</td><td class="exec-val">${formatBRL(m10AvulsoTotal)}</td></tr>
      <tr><td class="exec-label">${btnRow("prejuizo", "Prejuízo")}</td><td class="exec-val">${formatBRL(prejuizoExtra)}</td></tr>
      <tr><td class="exec-label">${btnRow("juros", "Juros")}${juros > 0 && hasNotes ? `<div class="muted" style="font-size:10.5px;font-weight:400;margin-top:2px">Antecip.: ${formatBRL(noteJurosAntecip)} · Cartão: ${formatBRL(noteJurosCartao)} · Juros: ${formatBRL(noteJurosOutros)}</div>` : ""}</td><td class="exec-val">${formatBRL(juros)}</td></tr>
      <tr><td class="exec-label">${btnRow("cancelamento", "Cancelamento")}</td><td class="exec-val ${cancelamento < 0 ? "num-neg" : ""}">${formatBRL(cancelamento)}</td></tr>
      <tr><td class="exec-label">${btnRow("lucro_negativo", "Lucro Negativo")}</td><td class="exec-val ${lucroNegativo < 0 ? "num-neg" : ""}">${formatBRL(lucroNegativo)}</td></tr>
      <tr><td class="exec-label">${btnRow("disputa_ganha", "Disputa Ganha")}</td><td class="exec-val">${formatBRL(disputaGanha)}</td></tr>
      <tr><td class="exec-label">Outros</td><td class="exec-val">${formatBRL(outros)}</td></tr>
      <tr class="exec-highlight"><td>Lucro Líquido</td><td class="${lucroLiqFinal < 0 ? "num-neg" : ""}">${formatBRL(lucroLiqFinal)}</td></tr>
      <tr class="exec-highlight"><td>Margem Líquida</td><td><span class="margin-badge ${getMarginColorClass(margemLiqFinal)}">${formatPct(margemLiqFinal)}</span></td></tr>
    </tbody>
  `;

  // 2. SALARIO VENDEDORES (soma de comissao por usuario responsavel)
  const userByPlat = {};
  state.platforms.forEach(p => { userByPlat[p.name] = p.user || "Allyson"; });
  const comByUser = {};
  state.users.forEach(u => { comByUser[u] = 0; });
  summaryRows.forEach(r => {
    const u = userByPlat[r.name] || "Allyson";
    comByUser[u] = (comByUser[u] || 0) + (r.comissao || 0);
  });

  const elSalVend = document.getElementById("table-salario-vendedores");
  if (elSalVend) elSalVend.innerHTML = `
    <thead>
      <tr><th colspan="2" class="exec-th-teal">SALÁRIO VENDEDORES</th></tr>
      <tr><th class="exec-sub-teal">Critério</th><th class="exec-sub-teal">Valor</th></tr>
    </thead>
    <tbody>
      ${Object.entries(comByUser).map(([u, v]) => `
        <tr><td class="exec-label">${u}</td><td class="exec-val ${v < 0 ? "num-neg" : ""}">${formatBRL(v)}</td></tr>
      `).join("")}
    </tbody>
  `;

  // 3. DISPUTAS
  const disputeRows = DISPUTE_REASONS.map(d => {
    if (!orders.length) {
      return { ...d, val: d.demoVal, qtd: d.demoQtd };
    }
    const normMotivo = normalizeHeader(d.motivo);
    const matched = orders.filter(o => normalizeHeader(o.situacao) === normMotivo);
    const val = matched.reduce((a, o) => a + (d.win ? o.recebido : o.lucroLiq), 0);
    return { ...d, val, qtd: matched.length };
  });

  document.getElementById("table-disputas").innerHTML = `
    <thead>
      <tr><th colspan="3" class="exec-th-red">DISPUTAS</th></tr>
      <tr><th class="exec-sub-red">Motivo</th><th class="exec-sub-red">Valor</th><th class="exec-sub-red">Qtd</th></tr>
    </thead>
    <tbody>
      ${disputeRows.map(d => `
        <tr>
          <td class="${d.win ? "exec-dispute-win" : "exec-dispute-loss"}">${d.motivo}</td>
          <td class="exec-val ${d.val < 0 ? "num-neg" : ""}">${formatBRL(d.val)}</td>
          <td class="exec-val">${d.qtd}</td>
        </tr>
      `).join("")}
    </tbody>
  `;

  // 4. DESPESAS FIXAS | DESPESAS PONTUAIS | PREJUIZOS
  const maxDespRows = Math.max(DEFAULT_DESPESAS_FIXAS.length, DEFAULT_DESPESAS_PONTUAIS.length, DEFAULT_PREJUIZOS_LISTA.length);
  const totFixa = DEFAULT_DESPESAS_FIXAS.reduce((a, b) => a + b.valor, 0);
  const totPont = DEFAULT_DESPESAS_PONTUAIS.reduce((a, b) => a + b.valor, 0);
  const totPrej = DEFAULT_PREJUIZOS_LISTA.reduce((a, b) => a + b.valor, 0);

  let despBody = "";
  for (let i = 0; i < maxDespRows; i++) {
    const f = DEFAULT_DESPESAS_FIXAS[i];
    const p = DEFAULT_DESPESAS_PONTUAIS[i];
    const j = DEFAULT_PREJUIZOS_LISTA[i];
    despBody += `
      <tr>
        <td class="exec-label">${f ? f.nome : ""}</td>
        <td class="exec-val">${f ? formatBRL(f.valor) : ""}</td>
        <td class="exec-label">${p ? p.nome : ""}</td>
        <td class="exec-val">${p ? formatBRL(p.valor) : formatBRL(0)}</td>
        <td class="exec-label">${j ? j.nome : ""}</td>
        <td class="exec-val">${j ? formatBRL(j.valor) : ""}</td>
      </tr>
    `;
  }

  const despDetEl = document.getElementById("table-despesas-detalhe");
  if (despDetEl) despDetEl.innerHTML = `
    <thead>
      <tr>
        <th colspan="2" class="exec-th-teal">Despesas Fixas</th>
        <th colspan="2" class="exec-th-teal">Despesas Pontuais</th>
        <th colspan="2" class="exec-th-teal">Prejuízos</th>
      </tr>
      <tr>
        <th class="exec-sub-teal">Nome</th><th class="exec-sub-teal">Valor</th>
        <th class="exec-sub-teal">Nome</th><th class="exec-sub-teal">Valor</th>
        <th class="exec-sub-teal">Nome</th><th class="exec-sub-teal">Valor</th>
      </tr>
    </thead>
    <tbody>${despBody}</tbody>
    <tfoot>
      <tr>
        <th class="exec-sub-teal">TOTAL</th><th class="exec-sub-teal">${formatBRL(totFixa)}</th>
        <th class="exec-sub-teal">TOTAL</th><th class="exec-sub-teal">${formatBRL(totPont)}</th>
        <th class="exec-sub-teal">TOTAL</th><th class="exec-sub-teal">${formatBRL(totPrej)}</th>
      </tr>
    </tfoot>
  `;

  // 5. M10 ENTREGAS | TRAFEGO | PREJUIZOS
  const styleMap = {};
  state.platforms.forEach(p => { styleMap[p.name] = p; });
  let totM10 = 0, totTraf = 0, totPrejM = 0, totPedM10 = 0;

  const m10Body = DEFAULT_M10_TRAFEGO.map(r => {
    const st = styleMap[r.name] || { bg: "#374151", color: "#ffffff" };
    const noteM10 = noteM10ByPlat[r.name];
    const pedVal = hasNotes ? (noteM10 ? noteM10.pedidos : 0) : r.pedidos;
    const m10Val = hasNotes ? (noteM10 ? noteM10.valor : 0) : r.m10;
    totPedM10 += pedVal;
    totM10 += m10Val;
    totTraf += r.trafego;
    totPrejM += r.prej;
    return `
      <tr>
        <td style="background:${st.bg};color:${st.color};font-weight:600">${r.name}</td>
        <td class="exec-val">${pedVal}</td>
        <td class="exec-val">${formatBRL(m10Val)}</td>
        <td class="exec-val">${formatBRL(r.trafego)}</td>
        <td class="exec-val">${formatBRL(r.prej)}</td>
        <td class="exec-val"></td>
      </tr>
    `;
  }).join("");

  const elM10Trafego = document.getElementById("table-m10-trafego");
  if (elM10Trafego) elM10Trafego.innerHTML = `
    <thead>
      <tr>
        <th colspan="3" class="exec-th-green">M10 ENTREGAS</th>
        <th class="exec-th-purple">TRÁFEGO</th>
        <th colspan="2" class="exec-th-red">PREJUÍZOS</th>
      </tr>
      <tr>
        <th class="exec-sub-green">Plataforma</th>
        <th class="exec-sub-green">Pedidos</th>
        <th class="exec-sub-green">Valor</th>
        <th class="exec-sub-purple">Valor</th>
        <th class="exec-sub-red">Valor</th>
        <th class="exec-sub-red">Nome</th>
      </tr>
    </thead>
    <tbody>${m10Body}</tbody>
    <tfoot>
      <tr>
        <th class="exec-sub-green">TOTAL</th>
        <th class="exec-sub-green">${totPedM10}</th>
        <th class="exec-sub-green">${formatBRL(totM10)}</th>
        <th class="exec-sub-purple">${formatBRL(totTraf)}</th>
        <th class="exec-sub-red">${formatBRL(totPrejM)}</th>
        <th class="exec-sub-red">${formatBRL(0)}</th>
      </tr>
    </tfoot>
  `;
}

// Limpa automaticamente o campo de SKU ao clicar/focar para facilitar a selecao na lista
document.addEventListener("focusin", e => {
  const input = e.target.closest('input.inline-edit[list="sku-datalist"]');
  if (!input) return;
  input.dataset.prevVal = input.value;
  input.value = "";
});

document.addEventListener("focusout", e => {
  const input = e.target.closest('input.inline-edit[list="sku-datalist"]');
  if (!input) return;
  if (!input.value.trim() && input.dataset.prevVal !== undefined) {
    input.value = input.dataset.prevVal;
  }
});

// Copiar codigo do pedido (funciona na aba Pedidos e nos Detalhes da Plataforma)
document.addEventListener("click", async e => {
  const btn = e.target.closest("[data-copy-pedido]");
  if (!btn) return;
  const code = btn.dataset.copyPedido;
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
    btn.classList.add("copied");
    btn.innerHTML = "✓";
    setSaveToast("saved", `Pedido ${code} copiado!`);
    setTimeout(() => {
      btn.classList.remove("copied");
      btn.innerHTML = COPY_ICON_SVG;
    }, 1200);
  } catch (_) {}
});

// =========================================================
// SELETOR DE MES E COMPARACAO DE MESES
// =========================================================
let compareChartInstance = null;

document.getElementById("select-active-month").addEventListener("change", e => {
  state.activeMonth = e.target.value;
  localStorage.setItem("jbc_active_month", state.activeMonth);
  loadOrdersFromGoogleSheet(false);
});

document.getElementById("btn-load-compare").addEventListener("click", async () => {
  if (!state.gasUrl) return;
  setSaveToast("saving", "Carregando resumo de todos os meses da planilha...", 40);
  try {
    const res = await fetch(`${state.gasUrl}?action=getMonthsSummary`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao carregar meses");
    state.monthsSummary = data.months || [];
    renderCompareMonths();
    setSaveToast("saved", `${state.monthsSummary.length} meses carregados para comparação!`);
  } catch (err) {
    setSaveToast("error", `Erro ao comparar meses: ${err.message}`);
  }
});

function renderCompareMonths() {
  const tbody = document.getElementById("compare-months-tbody");
  if (!tbody) return;

  if (!state.monthsSummary.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-cell">Nenhuma aba mensal encontrada na planilha.</td></tr>`;
    return;
  }

  tbody.innerHTML = state.monthsSummary.map(m => `
    <tr>
      <td><strong>${m.month}</strong></td>
      <td>${m.qtd}</td>
      <td>${formatBRL(m.faturamento)}</td>
      <td>${formatBRL(m.recebido)}</td>
      <td class="${m.lucroBruto < 0 ? "num-neg" : ""}">${formatBRL(m.lucroBruto)}</td>
      <td class="${m.comissao < 0 ? "num-neg" : ""}">${formatBRL(m.comissao)}</td>
      <td class="${m.lucroLiq < 0 ? "num-neg" : ""}"><strong>${formatBRL(m.lucroLiq)}</strong></td>
      <td><span class="margin-badge ${getMarginColorClass(m.margem)}">${formatPct(m.margem)}</span></td>
      <td><button type="button" class="btn btn-secondary btn-sm" data-open-month="${m.month}">Abrir Mês</button></td>
    </tr>
  `).join("");

  if (typeof Chart === "undefined") return;
  if (compareChartInstance) compareChartInstance.destroy();
  compareChartInstance = new Chart(document.getElementById("chart-compare-months"), {
    type: "bar",
    data: {
      labels: state.monthsSummary.map(m => m.month),
      datasets: [
        {
          label: "Faturamento (R$)",
          data: state.monthsSummary.map(m => m.faturamento),
          backgroundColor: "#5c1133",
          borderRadius: 4
        },
        {
          label: "Lucro Líquido (R$)",
          data: state.monthsSummary.map(m => m.lucroLiq),
          backgroundColor: "#16a34a",
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${formatBRL(ctx.parsed.y)}`
          }
        }
      },
      scales: {
        y: { ticks: { callback: v => `R$ ${v}` } }
      }
    }
  });
}

document.getElementById("compare-months-tbody").addEventListener("click", e => {
  const btn = e.target.closest("[data-open-month]");
  if (!btn) return;
  const m = btn.dataset.openMonth;
  state.activeMonth = m;
  document.getElementById("select-active-month").value = m;
  localStorage.setItem("jbc_active_month", m);
  switchTab("dashboard");
  loadOrdersFromGoogleSheet(false);
});

// =========================================================
// COR PRINCIPAL DO APLICATIVO
// =========================================================
const DEFAULT_THEME_COLOR = "#5c1133";

function lightenHex(hex, amount = 28) {
  const clean = String(hex || DEFAULT_THEME_COLOR).replace("#", "");
  if (clean.length !== 6) return "#7a1745";
  const r = Math.min(255, parseInt(clean.slice(0, 2), 16) + amount);
  const g = Math.min(255, parseInt(clean.slice(2, 4), 16) + amount);
  const b = Math.min(255, parseInt(clean.slice(4, 6), 16) + amount);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function applyThemeColor(hex, save = true) {
  const color = hex || DEFAULT_THEME_COLOR;
  document.documentElement.style.setProperty("--wine-dark", color);
  document.documentElement.style.setProperty("--wine-mid", lightenHex(color, 26));
  const input = document.getElementById("input-theme-color");
  if (input) input.value = color;
  if (save) {
    try { localStorage.setItem("jbc_theme_color", color); } catch (_) {}
  }
}

document.getElementById("input-theme-color").addEventListener("input", e => {
  applyThemeColor(e.target.value, true);
});

document.getElementById("theme-presets").addEventListener("click", e => {
  const btn = e.target.closest("[data-theme-color]");
  if (!btn) return;
  applyThemeColor(btn.dataset.themeColor, true);
});

document.getElementById("btn-reset-theme").addEventListener("click", () => {
  applyThemeColor(DEFAULT_THEME_COLOR, true);
});

function renderSkuDatalist() {
  const dl = document.getElementById("sku-datalist");
  if (!dl) return;
  dl.innerHTML = state.skuList.map(s => `<option value="${s}"></option>`).join("");
}

async function ensureSkuListLoaded() {
  if (state.skuList.length > 0 || !state.gasUrl) return;
  try {
    const res = await fetch(`${state.gasUrl}?action=getOrders&sheet=Jan&pdvMonth=12`);
    const data = await res.json();
    if (data.ok && Array.isArray(data.skuList) && data.skuList.length > 0) {
      state.skuList = data.skuList;
      if (data.costMap) state.costMap = { ...data.costMap, ...state.costMap };
      saveToLocalStorage();
      renderSkuDatalist();
    }
  } catch (_) {}
}

// =========================================================
// ABA REGISTROS (HISTORICO DE ALTERACOES - ABA "R")
// =========================================================
let auditLogs = [];

async function loadAuditLogs(silent = false) {
  if (!state.gasUrl) return;
  if (!silent) setSaveToast("saving", "Carregando registros da aba R...", 40);
  try {
    const res = await fetch(`${state.gasUrl}?action=getLogs`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao carregar registros");
    auditLogs = data.logs || [];
    renderAuditLogs();
    if (!silent) setSaveToast("saved", `${auditLogs.length} registro(s) carregado(s) da aba R!`);
  } catch (err) {
    if (!silent) setSaveToast("error", `Erro ao carregar registros: ${err.message}`);
  }
}

function renderAuditLogs() {
  const tbody = document.getElementById("logs-tbody");
  const label = document.getElementById("logs-count-label");
  if (!tbody) return;
  const q = (document.getElementById("search-logs")?.value || "").trim().toLowerCase();

  const filtered = auditLogs.filter(l => {
    if (!q) return true;
    return [l.id, l.dataHora, l.mes, l.plataforma, l.pedido, l.coluna, l.anterior, l.posterior, l.anotacao]
      .some(v => String(v || "").toLowerCase().includes(q));
  });

  if (label) label.textContent = `${filtered.length} registro(s)`;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-cell">Nenhum registro de alteração encontrado na aba R.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(l => `
    <tr>
      <td><code>${l.id}</code></td>
      <td style="white-space:nowrap">${l.dataHora}</td>
      <td>${l.mes}</td>
      <td>${l.plataforma}</td>
      <td><code>${l.pedido}</code></td>
      <td><strong>${l.coluna}</strong></td>
      <td class="muted">${l.anterior}</td>
      <td><strong>${l.posterior}</strong></td>
      <td style="text-align:left">${l.anotacao}</td>
    </tr>
  `).join("");
}

document.getElementById("btn-reload-logs")?.addEventListener("click", () => loadAuditLogs(false));
document.getElementById("search-logs")?.addEventListener("input", renderAuditLogs);
document.querySelector('[data-tab="logs"]')?.addEventListener("click", () => loadAuditLogs(true));

document.getElementById("btn-replay-logs")?.addEventListener("click", async () => {
  if (!state.gasUrl) {
    showPopup("Aviso", "URL do Apps Script não configurada.", true);
    return;
  }
  const ok = await showConfirmPopup("Reaplicar alterações?", `Deseja reaplicar todas as alterações registradas na aba "R" referentes ao mês "${state.activeMonth}"? Cada pedido encontrado receberá novamente o Dado Posterior em ordem cronológica.`, "Reaplicar");
  if (!ok) return;

  setSaveToast("saving", `Reaplicando alterações da aba R em ${state.activeMonth}...`, 40);
  try {
    const res = await fetch(state.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "replayLogs",
        sheet: state.activeMonth || "Dez26"
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Falha ao reaplicar alterações");
    setSaveToast("saved", `${data.applied || 0} alteração(ões) reaplicada(s) em ${state.activeMonth}!`, 100);
    await loadOrdersFromGoogleSheet(true);
  } catch (err) {
    setSaveToast("error", `Erro ao reaplicar alterações: ${err.message}`, 100);
  }
});

document.getElementById("btn-export-logs-txt")?.addEventListener("click", () => {
  if (!auditLogs.length) {
    showPopup("Aviso", "Nenhum registro carregado para exportar.", true);
    return;
  }
  const lines = auditLogs.map(l => `${l.dataHora} | ${l.id} | Mês: ${l.mes} | ${l.anotacao}`);
  const blob = new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Registros_JBC_ELETRO_${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
});

// Atualiza automaticamente Entregas vazias e SKUs vazios/da plataforma na planilha Google usando UpSeller
async function offerUpSellerSyncToSheet() {
  if (!state.gasUrl || !state.processedOrders.length) return;
  const skuSetLower = new Set(state.skuList.map(s => String(s).trim().toLowerCase()));

  const toUpdate = [];
  let entCount = 0;
  let skuUpdCount = 0;

  state.processedOrders.forEach(o => {
    if (!o.pedido) return;
    const changes = {};
    const upEnv = normalizeDeliveryName(state.upsellerMap[o.pedido] || "");
    const curEnv = String(o.entrega || "").trim();
    const curEnvNorm = normalizeDeliveryName(curEnv);
    if (upEnv && (!curEnv || curEnv === "Amazon" || curEnvNorm !== curEnv)) {
      changes.entrega = upEnv;
      entCount++;
    } else if (curEnv && curEnvNorm !== curEnv) {
      changes.entrega = curEnvNorm;
      entCount++;
    }

    const upSku = state.upsellerSkuMap[o.pedido] || "";
    const curSku = String(o.produto || "").trim();
    const isCurMissing = isMissingSku(o);
    const isCurOutsideColS = !isCurMissing && skuSetLower.size > 0 && !skuSetLower.has(curSku.toLowerCase());
    if (upSku && (isCurMissing || isCurOutsideColS) && upSku.toLowerCase() !== curSku.toLowerCase()) {
      changes.produto = upSku;
      skuUpdCount++;
    }

    if (Object.keys(changes).length > 0) {
      toUpdate.push({ order: o, changes });
    }
  });

  if (!toUpdate.length) return;

  const ok = await showConfirmPopup(
    "Atualizar pedidos com UpSeller?",
    `Encontrados ${entCount} pedido(s) para preencher Entrega e ${skuUpdCount} pedido(s) para atualizar SKU (vazios ou da plataforma) na aba "${state.activeMonth}". Deseja atualizar todos direto na planilha Google agora?`,
    "Atualizar agora"
  );
  if (!ok) return;

  let updated = 0;
  for (let i = 0; i < toUpdate.length; i++) {
    const { order, changes } = toUpdate[i];
    const pct = Math.round(((i + 1) / toUpdate.length) * 100);
    setSaveToast("saving", `Atualizando ${i + 1}/${toUpdate.length}: ${order.pedido}...`, pct);
    try {
      const res = await fetch(state.gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "updateOrder",
          sheet: state.activeMonth || "Dez26",
          rowIndex: order.rowIndex || 0,
          pedido: order.pedido,
          changes
        })
      });
      const data = await res.json();
      if (data.ok) updated++;
    } catch (_) {}
  }

  setSaveToast("saved", `${updated} pedido(s) atualizado(s) com UpSeller na aba ${state.activeMonth}!`, 100);
  await loadOrdersFromGoogleSheet(true);
}

// Preencher SKUs vazios ja existentes na planilha usando UpSeller SKU (Armazem)
document.getElementById("btn-backfill-upseller-sku")?.addEventListener("click", async () => {
  if (Object.keys(state.upsellerMap).length === 0 && Object.keys(state.upsellerSkuMap).length === 0) {
    showPopup("Aviso", "Suba a planilha do UpSeller (Export_Order...) primeiro.", true);
    return;
  }
  await offerUpSellerSyncToSheet();
});

// =========================================================
// DEVOLUCOES (SHOPEE E OUTRAS PLATAFORMAS)
// =========================================================
function normalizeReturnStatusLabel(status) {
  const raw = String(status || "").trim();
  const norm = normalizeHeader(raw);
  if (norm.includes("disputa") && (norm.includes("aprovada") || norm.includes("ganha"))) {
    return "Disputa Aprovada";
  }
  if (norm.includes("emdisputa")) {
    return "Em Disputa";
  }
  if (norm.includes("extraviado") && norm.includes("naopago")) {
    return "Extraviado Não Pago";
  }
  if (norm.includes("extraviado") && norm.includes("pago")) {
    return "Extraviado Pago";
  }
  if (norm === "aprovada" || norm === "autorizada") {
    return "Autorizada";
  }
  if (norm.includes("emdevolucao")) {
    return "Em devolução";
  }
  return raw || "Autorizada";
}

function normalizeReturnMotivo(motivo) {
  const raw = String(motivo || "").trim();
  if (!raw || raw === "-") return "";
  const norm = raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  // Arrependimento (com ou sem entrega)
  const isRegret = /arrepend|mudou de ideia|nao quer|desist|nao precisa|comprou errado|comprei errado|tamanho incorreto|nao serviu|nao gostou|nao atendeu/.test(norm);
  const isNotDelivered = /nao entreg|nao receb|recus|em transito|devolvido ao remetente|ausente|endereco/.test(norm);
  if (isRegret && isNotDelivered) return "Comprador arrependido (não entregue)";
  if (isRegret) return "Comprador arrependido";

  // Extravio / Nao entregue
  if (/extravi|perdido|nao entreg|nao receb/.test(norm)) return "Extraviado / Não entregue";

  // Avaria no transporte
  if (/avari|quebrad|amassad|danific|transporte/.test(norm)) return "Produto avariado no transporte";

  // Defeito
  if (/defeit|nao funciona|queim|problema|vicio|quebrou/.test(norm)) return "Produto com defeito";

  // Peca faltando / incompleto
  if (/faltand|faltou|incomplet|acessorio|item falt/.test(norm)) return "Peça faltando / incompleto";

  // Produto incorreto / diferente
  if (/incorret|errad|diferent|divergent|nao corresponde|modelo diferente/.test(norm)) return "Produto incorreto / diferente do anunciado";

  return raw;
}

function getReturnBadgeInfo(status) {
  const norm = normalizeHeader(status || "");
  if (norm.includes("disputa") && (norm.includes("aprovada") || norm.includes("ganha"))) {
    return { key: "disputa", icon: "👍", cls: "return-badge-green", label: "Disputa Aprovada" };
  }
  if (norm.includes("emdisputa")) {
    return { key: "em_disputa", icon: "!", cls: "return-badge-yellow", label: "Em Disputa" };
  }
  if (norm.includes("extraviado") && norm.includes("naopago")) {
    return { key: "extraviado_nao_pago", icon: "!", cls: "return-badge-yellow", label: "Extraviado Não Pago" };
  }
  if (norm.includes("extraviado") && norm.includes("pago")) {
    return { key: "extraviado_pago", icon: "👍", cls: "return-badge-green", label: "Extraviado Pago" };
  }
  if (norm.includes("cancelada")) {
    return { key: "cancelada", icon: "👍", cls: "return-badge-purple", label: "Solicitação cancelada pelo comprador" };
  }
  if (norm.includes("emdevolucao") || norm.includes("devolucao")) {
    return { key: "em_devolucao", icon: "↩", cls: "return-badge-yellow", label: "Em devolução" };
  }
  if (norm.includes("aprovada") || norm.includes("autorizada")) {
    return { key: "aprovada", icon: "!", cls: "return-badge-yellow", label: "Autorizada" };
  }
  return { key: "aprovada", icon: "!", cls: "return-badge-yellow", label: status || "Devolução" };
}

function renderReturnBadgeHtml(ret) {
  if (!ret) return "";
  const info = getReturnBadgeInfo(ret.status);
  // Solicitacao cancelada pelo comprador nao leva icone
  if (info.key === "cancelada") return "";
  const isChecked = Boolean(ret.checked);
  const tip = [
    `Status: ${ret.status || info.label}`,
    isChecked ? "Conferido ✓ (clique para desmarcar)" : "Clique para marcar como conferido",
    ret.motivo ? `Motivo: ${ret.motivo}` : "",
    ret.solucao ? `Solução: ${ret.solucao}` : ""
  ].filter(Boolean).join(" | ").replace(/"/g, "&quot;");

  let svg = "";
  if (info.key === "aprovada" || info.key === "em_disputa" || info.key === "extraviado_nao_pago") {
    const fill = isChecked ? "#16a34a" : "#eab308";
    const textFill = isChecked ? "#ffffff" : "#0f172a";
    svg = `<svg viewBox="0 0 22 20" width="18" height="17" aria-hidden="true"><path d="M11 1.5 L20.5 18.5 H1.5 Z" fill="${fill}" stroke="${isChecked ? "#15803d" : "#a16207"}" stroke-width="1.2" stroke-linejoin="round"/><text x="11" y="16.2" text-anchor="middle" font-size="11.5" font-weight="900" fill="${textFill}">!</text></svg>`;
  } else if (info.key === "em_devolucao") {
    const fill = isChecked ? "#16a34a" : "#d97706";
    const stroke = isChecked ? "#15803d" : "#b45309";
    svg = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/><path d="M2 8 H22 M12 3 V8" stroke="#ffffff" stroke-width="1.4" opacity="0.85"/><path d="M9.5 12.2 H14.5 C16.5 12.2 16.5 17 14.5 17 H10.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><path d="M11.8 10 L9 12.2 L11.8 14.4" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  } else if (info.key === "disputa" || info.key === "extraviado_pago") {
    const fill = isChecked ? "#16a34a" : "#64748b";
    svg = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 1.8 L14.4 3.4 L17.3 3.1 L18.6 5.7 L21.2 7 L20.9 9.9 L22.5 12.3 L20.9 14.7 L21.2 17.6 L18.6 18.9 L17.3 21.5 L14.4 21.2 L12 22.8 L9.6 21.2 L6.7 21.5 L5.4 18.9 L2.8 17.6 L3.1 14.7 L1.5 12.3 L3.1 9.9 L2.8 7 L5.4 5.7 L6.7 3.1 L9.6 3.4 Z" fill="${fill}"/><path d="M8.2 12.4 L10.8 15 L16 9.5" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return `<button type="button" class="return-badge-svg-btn" data-toggle-return-check="${ret.pedido || ""}" title="${tip}">${svg}</button>`;
}

function toggleReturnChecked(pedido) {
  if (!pedido || !state.returnsMap || !state.returnsMap[pedido]) return;
  state.returnsMap[pedido].checked = !state.returnsMap[pedido].checked;
  saveToLocalStorage();
  syncReturnsToGoogleSheet();
  renderReturnsPage();
  if (state.activePlatform) renderPlatformDetail();
}

const ML_REASON_TRANSLATIONS = {
  repentant_buyer: "Comprador arrependido",
  undelivered_repentant_buyer: "Comprador arrependido (não entregue)",
  different_than_published: "Diferente do anunciado",
  purchase_wrong_item: "Comprou item errado",
  other_cancellation_wrong_product: "Cancelamento — produto errado",
  delivery_date_not_met: "Prazo de entrega não cumprido",
  other_delivery_timing_reason: "Motivo de prazo de entrega",
  damaged_product: "Produto danificado",
  missing_parts: "Peças faltando",
  defective_product: "Produto com defeito"
};

function translateMlReason(raw) {
  const key = String(raw || "").trim().toLowerCase();
  if (!key) return "";
  return ML_REASON_TRANSLATIONS[key] || raw;
}

function parseMlReturnsFromRows(rows, headerInfo, fileName) {
  const h = headerInfo.headers;
  const idxFlow = colIndexByHeader(h, ["fluxo", "flow"]);
  const idxOrder = colIndexByHeader(h, ["iddopedidoorderid", "orderid"]);
  const idxExtRef = colIndexByHeader(h, ["referenciaexternadatransacao", "externalreference"]);
  const idxReason = colIndexByHeader(h, ["motivodetalhado", "reasondetail"]);
  const idxStatus = colIndexByHeader(h, ["statusstatus", "status"]);
  const idxStatusDetail = colIndexByHeader(h, ["detalhedostatus", "statusdetail"]);
  const idxDecision = colIndexByHeader(h, ["decisaoaplicadaa", "resolutionappliedto"]);
  const idxAmount = colIndexByHeader(h, ["valoramount", "amount"]);
  const idxOpAmount = colIndexByHeader(h, ["valordatransacao", "operationamount"]);
  const idxOpStatus = colIndexByHeader(h, ["statusdatransacao", "operationstatus"]);
  const plat = detectPlatformFromFilename(fileName) || "Mercado Livre JBC";

  // Agrupa linhas claim + refund pelo mesmo order_id
  const grouped = {};
  for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
    const row = rows[r];
    const ped = cleanOrderId(row[idxOrder !== -1 ? idxOrder : (idxExtRef !== -1 ? idxExtRef : 21)]);
    if (!ped) continue;
    const flow = String(row[idxFlow !== -1 ? idxFlow : 0] || "").trim().toLowerCase();
    const reason = idxReason !== -1 ? String(row[idxReason] || "").trim() : "";
    const status = idxStatus !== -1 ? String(row[idxStatus] || "").trim().toLowerCase() : "";
    const statusDetail = idxStatusDetail !== -1 ? String(row[idxStatusDetail] || "").trim() : "";
    const decision = idxDecision !== -1 ? String(row[idxDecision] || "").trim().toLowerCase() : "";
    const amount = idxAmount !== -1 ? parseNumber(row[idxAmount]) : 0;
    const opAmount = idxOpAmount !== -1 ? parseNumber(row[idxOpAmount]) : 0;
    const opStatus = idxOpStatus !== -1 ? String(row[idxOpStatus] || "").trim().toLowerCase() : "";

    if (!grouped[ped]) {
      grouped[ped] = {
        pedido: ped,
        plataforma: plat,
        reason: "",
        claimStatus: "",
        decision: "",
        opStatus: "",
        statusDetail: "",
        amount: 0,
        opAmount: 0
      };
    }
    const g = grouped[ped];
    if (reason) g.reason = reason;
    if (flow === "claim" && status) g.claimStatus = status;
    if (decision) g.decision = decision;
    if (opStatus) g.opStatus = opStatus;
    if (statusDetail) g.statusDetail = statusDetail;
    if (amount > 0) g.amount = amount;
    if (opAmount > 0) g.opAmount = opAmount;
  }

  let count = 0;
  Object.values(grouped).forEach(g => {
    let mappedStatus = "Aprovada";
    let solucao = g.statusDetail || "Reembolso Mercado Livre";

    if (g.opStatus === "in_mediation" || g.claimStatus === "opened") {
      mappedStatus = "Em devolução";
      solucao = "Em mediação / aberto";
    } else if (g.opStatus === "refunded" || g.decision === "complainant") {
      mappedStatus = "Aprovada";
      solucao = g.statusDetail === "bpp_refunded" ? "Reembolso (BPP)" : "Reembolso ao comprador";
    } else if (g.claimStatus === "closed" && g.opStatus === "approved") {
      if (g.decision === "respondent") {
        mappedStatus = "Disputa aprovada";
        solucao = "Decisão favorável ao vendedor";
      } else {
        mappedStatus = "Solicitação cancelada pelo comprador";
        solucao = "Reclamação encerrada sem reembolso";
      }
    }

    if (isBuyerCanceledReturnStatus(mappedStatus)) {
      delete state.returnsMap[g.pedido];
      return;
    }

    mergeReturnEntry(g.pedido, {
      pedido: g.pedido,
      plataforma: g.plataforma,
      status: mappedStatus,
      solucao,
      motivo: translateMlReason(g.reason) || (g.statusDetail ? `Reembolso (${g.statusDetail})` : "Reembolso Mercado Livre"),
      sku: "",
      valorPlanilha: g.amount > 0 ? -Math.abs(g.amount) : (g.opAmount || 0)
    });
    count++;
  });

  saveToLocalStorage();
  syncReturnsToGoogleSheet();
  const idxMlRetDate = colIndexByHeader(h, ["datadecriacao", "datecreated", "data"]);
  const mlRetDates = idxMlRetDate !== -1 ? rows.slice(headerInfo.rowIndex + 1).map(r => r[idxMlRetDate]) : [];
  recordChecklistEntry(plat, "returns", extractDateRange(mlRetDates, fileName), fileName, count);
  const statusEl = document.getElementById("status-returns");
  if (statusEl) {
    statusEl.textContent = `Devoluções salvas: ${Object.keys(state.returnsMap).length} pedido(s) indexado(s).`;
    statusEl.classList.add("ok");
  }
  renderReturnsPage();
  if (state.activePlatform) renderPlatformDetail();
  return count;
}

function mergeReturnEntry(ped, incoming) {
  const prev = state.returnsMap && state.returnsMap[ped];
  if (!prev) {
    state.returnsMap[ped] = { ...incoming };
    return;
  }
  state.returnsMap[ped] = {
    ...prev,
    ...incoming,
    checked: Boolean(prev.checked),
    observacao: prev.observacao || incoming.observacao || "",
    status: prev.statusManual ? prev.status : incoming.status,
    statusManual: Boolean(prev.statusManual),
    motivo: prev.motivoManual ? prev.motivo : (incoming.motivo || prev.motivo || ""),
    motivoManual: Boolean(prev.motivoManual),
    valorPlanilha: prev.valorManual ? prev.valorPlanilha : incoming.valorPlanilha,
    valorManual: Boolean(prev.valorManual),
    sku: prev.sku || incoming.sku || ""
  };
}

function isBuyerCanceledReturnStatus(status) {
  const norm = String(status || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
  return norm.includes("solicitacao cancelada pelo comprador");
}

function parseReturnsFromRows(rows, headerInfo, fileName) {
  const h = headerInfo.headers;
  const idxPed = colIndexByHeader(h, ["iddopedido"]);
  const idxStatus = colIndexByHeader(h, ["statusdadevolucaoreembolso", "statusdadevolucao"]);
  const idxSolucao = colIndexByHeader(h, ["solucaopararetornoereembolso", "solucaopararetorno", "solucao"]);
  const idxMotivo = colIndexByHeader(h, ["motivodadevolucao", "motivo"]);
  const idxValor = colIndexByHeader(h, ["valordoreembolso", "valortotal", "precodoproduto", "total"]);
  const idxSkuCol = colIndexByHeader(h, ["skuproduto", "sku", "nomedoproduto"]);
  const detectedPlat = detectPlatformFromFilename(fileName) || "Shopee JBC";

  let count = 0;
  for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
    const row = rows[r];
    const ped = cleanOrderId(row[idxPed !== -1 ? idxPed : 1]);
    if (!ped) continue;
    const status = String(row[idxStatus !== -1 ? idxStatus : 11] || "").trim();
    if (isBuyerCanceledReturnStatus(status)) {
      delete state.returnsMap[ped];
      continue;
    }
    const solucao = String(row[idxSolucao !== -1 ? idxSolucao : 14] || "").trim();
    const motivo = String(row[idxMotivo !== -1 ? idxMotivo : 15] || "").trim();
    const valorPlanilha = idxValor !== -1 ? parseNumber(row[idxValor]) : 0;
    const skuPlanilha = idxSkuCol !== -1 ? String(row[idxSkuCol] || "").trim() : "";

    mergeReturnEntry(ped, {
      pedido: ped,
      plataforma: detectedPlat,
      status,
      solucao,
      motivo,
      sku: skuPlanilha,
      valorPlanilha
    });
    count++;
  }

  saveToLocalStorage();
  syncReturnsToGoogleSheet();
  const idxRetDate = colIndexByHeader(h, ["datadecriacao", "data"]);
  const retDates = idxRetDate !== -1 ? rows.slice(headerInfo.rowIndex + 1).map(r => r[idxRetDate]) : [];
  recordChecklistEntry(detectedPlat, "returns", extractDateRange(retDates, fileName), fileName, count);
  const statusEl = document.getElementById("status-returns");
  if (statusEl) {
    statusEl.textContent = `Devoluções salvas: ${Object.keys(state.returnsMap).length} pedido(s) indexado(s).`;
    statusEl.classList.add("ok");
  }
  renderReturnsPage();
  if (state.activePlatform) renderPlatformDetail();
  return count;
}

document.getElementById("file-returns")?.addEventListener("change", async e => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const statusEl = document.getElementById("status-returns");
  let totalAdded = 0;
  try {
    for (const file of files) {
      const wb = await readWorkbook(file);
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

      // Verifica se e CSV de Reembolsos da Amazon
      const amzRetHeader = findHeaderRow(rows, ["tipodetransacao", "iddopedido", "tarifasdaamazon"]);
      if (amzRetHeader) {
        const h = amzRetHeader.headers;
        const idxPed = colIndexByHeader(h, ["iddopedido"]);
        const idxTipo = colIndexByHeader(h, ["tipodetransacao"]);
        const idxTarifa = colIndexByHeader(h, ["tarifasdaamazon"]);
        const idxTotal = colIndexByHeader(h, ["totalbrl", "total"]);
        const plat = detectPlatformFromFilename(file.name) || "Amazon JBC";
        const toUpdate = [];
        for (let r = amzRetHeader.rowIndex + 1; r < rows.length; r++) {
          const row = rows[r];
          const ped = cleanOrderId(row[idxPed]);
          if (!ped) continue;
          const tipo = normalizeHeader(row[idxTipo]);
          if (!tipo.includes("reembolso") && !tipo.includes("refund")) continue;
          const tarifa = parseNumber(row[idxTarifa]);
          const totalReemb = idxTotal !== -1 ? parseNumber(row[idxTotal]) : 0;
          state.amazonRefundFeeMap[ped] = { tarifa, total: totalReemb };
          state.returnsMap[ped] = {
            pedido: ped,
            plataforma: plat,
            status: "Aprovada",
            solucao: "Reembolso Amazon",
            motivo: `Reembolso Amazon${tarifa > 0 ? ` (estorno tarifa +${formatBRL(tarifa)})` : ""}`,
            sku: "",
            valorPlanilha: totalReemb
          };
          totalAdded++;
          const existing = state.processedOrders.find(o => o.pedido === ped);
          if (existing) {
            const sale = state.salesMap[ped];
            const baseLiq = (sale && sale.liqMkt !== undefined && sale.liqMkt !== 0) ? sale.liqMkt : existing.recebido;
            let corrected = existing.recebido;
            if (baseLiq < 0 && tarifa > 0) {
              corrected = Number((baseLiq + tarifa).toFixed(2));
            } else if (baseLiq > 0 && totalReemb < 0) {
              corrected = Number((baseLiq + totalReemb).toFixed(2));
            }
            if (Math.abs(existing.recebido - corrected) >= 0.01) {
              toUpdate.push({ order: existing, newRec: corrected });
            }
          }
        }
        saveToLocalStorage();
        syncReturnsToGoogleSheet();
        renderReturnsPage();
        if (state.activePlatform) renderPlatformDetail();
        if (statusEl) {
          statusEl.textContent = `Devoluções salvas: ${Object.keys(state.returnsMap).length} pedido(s) indexado(s).`;
          statusEl.classList.add("ok");
        }
        appendLog(`[Devoluções Amazon] ${file.name}: ${totalAdded} reembolso(s) carregado(s).`);

        if (toUpdate.length > 0 && state.gasUrl) {
          const ok = await showConfirmPopup("Corrigir Recebido (Amazon)?", `Encontrados ${toUpdate.length} pedido(s) Amazon já gravados na aba "${state.activeMonth}" que têm reembolso/estorno de tarifa. Deseja corrigir o Recebido deles automaticamente na planilha Google agora?`, "Sim, corrigir");
          if (ok) {
            for (let i = 0; i < toUpdate.length; i++) {
              const { order, newRec } = toUpdate[i];
              setSaveToast("saving", `Corrigindo Recebido ${i + 1}/${toUpdate.length}: ${order.pedido} → ${formatBRL(newRec)}...`, Math.round(((i + 1) / toUpdate.length) * 100));
              await fetch(state.gasUrl, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({
                  action: "updateOrder",
                  sheet: state.activeMonth || "Dez26",
                  rowIndex: order.rowIndex || 0,
                  pedido: order.pedido,
                  changes: { recebido: newRec }
                })
              });
            }
            await loadOrdersFromGoogleSheet(true);
          }
        }
        continue;
      }

      // Verifica se e planilha de Devolucoes do Mercado Livre (Fluxo + order_id)
      const mlRetHeader = findHeaderRow(rows, ["fluxo", "orderid"]);
      if (mlRetHeader) {
        totalAdded += parseMlReturnsFromRows(rows, mlRetHeader, file.name);
        appendLog(`[Devoluções ML] ${file.name} importada (${totalAdded} pedidos agrupados).`);
        continue;
      }

      const headerInfo = findHeaderRow(rows, ["iddopedido", "statusdadevolucao"]) || findHeaderRow(rows, ["iddopedido"]);
      if (!headerInfo) {
        throw new Error(`Cabeçalho 'ID do pedido' não encontrado em ${file.name}.`);
      }
      totalAdded += parseReturnsFromRows(rows, headerInfo, file.name);
      appendLog(`[Devoluções] ${file.name} importada (${totalAdded} registros).`);
    }
    setSaveToast("saved", `${totalAdded} devolução(ões) importada(s) com sucesso!`);
  } catch (err) {
    if (statusEl) statusEl.textContent = `Erro ao ler Devoluções: ${err.message}`;
  } finally {
    e.target.value = "";
  }
});

const DEFAULT_RETURNS_COLUMNS = [
  { key: "selo", label: "Selo" },
  { key: "pedido", label: "Pedido" },
  { key: "plataforma", label: "Plataforma" },
  { key: "sku", label: "SKU" },
  { key: "status", label: "Status da Devolução / Reembolso" },
  { key: "solucao", label: "Solução" },
  { key: "motivo", label: "Motivo da Devolução" },
  { key: "observacao", label: "Observação" },
  { key: "valorFinal", label: "Valor Final" },
  { key: "inOrders", label: "Na Lista?" },
  { key: "check", label: "Check" }
];

function getReturnsColPrefs() {
  let order = DEFAULT_RETURNS_COLUMNS.map(c => c.key);
  let hidden = [];
  try {
    const so = JSON.parse(localStorage.getItem("jbc_returns_col_order_v1") || "null");
    if (Array.isArray(so) && so.length) {
      order = so.filter(k => DEFAULT_RETURNS_COLUMNS.some(c => c.key === k));
      DEFAULT_RETURNS_COLUMNS.forEach(c => { if (!order.includes(c.key)) order.push(c.key); });
    }
    const sh = JSON.parse(localStorage.getItem("jbc_returns_hidden_cols_v1") || "[]");
    if (Array.isArray(sh)) hidden = sh;
  } catch (_) {}
  return { order, hidden };
}

function renderReturnsColumnMenu() {
  const menu = document.getElementById("returns-col-menu");
  if (!menu) return;
  const prefs = getReturnsColPrefs();
  const hiddenSet = new Set(prefs.hidden);
  menu.innerHTML = `
    <div class="col-picker-title">Exibir / Ocultar Colunas</div>
    <div class="col-picker-list">
      ${prefs.order.map(k => {
        const col = DEFAULT_RETURNS_COLUMNS.find(c => c.key === k);
        if (!col) return "";
        return `<label><input type="checkbox" data-ret-toggle-col="${k}" ${!hiddenSet.has(k) ? "checked" : ""} /> <span>${col.label}</span></label>`;
      }).join("")}
    </div>
    <div style="display:flex;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid #e2e8f0">
      <button type="button" id="btn-ret-cols-all" class="btn btn-secondary btn-sm" style="flex:1">Marcar Todas</button>
      <button type="button" id="btn-ret-cols-reset" class="btn btn-secondary btn-sm" style="flex:1">Padrão</button>
    </div>
  `;
}

let _draggedRetColKey = null;

function renderReturnsPage() {
  const tbody = document.getElementById("returns-tbody");
  const countBadge = document.getElementById("returns-count");
  const allRets = Object.values(state.returnsMap || {}).filter(r => !isBuyerCanceledReturnStatus(r.status));
  if (countBadge) countBadge.textContent = allRets.length;
  if (!tbody) return;

  // Indice rapido dos pedidos atuais da planilha
  const orderById = {};
  state.processedOrders.forEach(o => {
    if (o.pedido) orderById[o.pedido] = o;
  });

  // KPIs
  let cAprov = 0, cDisp = 0, cEmDev = 0, cCanc = 0;
  const enriched = allRets.map(r => {
    const info = getReturnBadgeInfo(r.status);
    if (info.key === "aprovada") cAprov++;
    else if (info.key === "disputa") cDisp++;
    else if (info.key === "em_devolucao") cEmDev++;
    else if (info.key === "cancelada") cCanc++;

    const ord = orderById[r.pedido];
    const sale = state.salesMap[r.pedido];
    const sku = (ord && ord.produto && ord.produto !== "(SKU não encontrado)")
      ? ord.produto
      : ((sale && sale.sku) || state.upsellerSkuMap[r.pedido] || r.sku || "(Sem SKU)");
    const plataforma = (ord && ord.marketplace) || (sale && sale.loja) || r.plataforma || "Shopee JBC";
    const inOrders = Boolean(ord);
    const isEmDev = info.key === "em_devolucao";
    let valorFinal = r.valorManual
      ? Number(r.valorPlanilha || 0)
      : (isEmDev ? 0 : (ord ? ord.recebido : (r.valorPlanilha || (sale ? sale.liqMkt : 0))));

    // Para pedidos Amazon fora da lista do mes atual (mes anterior), calcula o prejuizo real combinando Oquesobra + Reembolso Amazon
    if (!ord && !r.valorManual && !isEmDev) {
      const amzRef = state.amazonRefundFeeMap[r.pedido];
      if (amzRef && sale && sale.liqMkt !== undefined && sale.liqMkt !== 0) {
        const tarifa = typeof amzRef === "object" ? (amzRef.tarifa || 0) : Number(amzRef || 0);
        const totalReemb = typeof amzRef === "object" ? (amzRef.total || 0) : (r.valorPlanilha || 0);
        if (sale.liqMkt < 0 && tarifa > 0) {
          valorFinal = Number((sale.liqMkt + tarifa).toFixed(2));
        } else if (sale.liqMkt > 0 && totalReemb < 0) {
          valorFinal = Number((sale.liqMkt + totalReemb).toFixed(2));
        }
      }
    }
    return { ...r, badgeInfo: info, sku, plataforma, valorFinal, inOrders };
  });

  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("ret-kpi-total", allRets.length);
  setTxt("ret-kpi-aprovada", cAprov);
  setTxt("ret-kpi-disputa", cDisp);
  setTxt("ret-kpi-emdev", cEmDev);
  setTxt("ret-kpi-cancelada", cCanc);

  // Popula filtro de plataformas nas devolucoes preservando selecao atual
  const platSelect = document.getElementById("filter-return-platform");
  const prevPlat = platSelect ? platSelect.value : "";
  if (platSelect) {
    const plats = [...new Set(enriched.map(r => r.plataforma).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    platSelect.innerHTML = `<option value="">Todas as Plataformas</option>` + plats.map(p => `<option value="${p}">${p}</option>`).join("");
    if (plats.includes(prevPlat)) platSelect.value = prevPlat;
  }

  const q = (document.getElementById("search-returns")?.value || "").trim().toLowerCase();
  const platFilter = platSelect ? platSelect.value : "";
  const statusFilter = document.getElementById("filter-return-status")?.value || "";
  const presenceFilter = document.getElementById("filter-return-presence")?.value || "";

  const filtered = enriched.filter(r => {
    if (platFilter && r.plataforma !== platFilter) return false;
    if (statusFilter && r.badgeInfo.key !== statusFilter) return false;
    if (presenceFilter === "in_orders" && !r.inOrders) return false;
    if (presenceFilter === "only_returns" && r.inOrders) return false;
    if (q) {
      const hay = `${r.pedido} ${r.sku} ${r.plataforma} ${r.status} ${r.solucao} ${r.motivo} ${r.observacao || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const retPrefs = getReturnsColPrefs();
  const retHiddenSet = new Set(retPrefs.hidden);
  const visibleRetCols = retPrefs.order
    .map(k => DEFAULT_RETURNS_COLUMNS.find(c => c.key === k))
    .filter(c => c && !retHiddenSet.has(c.key));

  renderReturnsColumnMenu();

  const theadRow = document.getElementById("returns-thead-row");
  if (theadRow) {
    theadRow.innerHTML = visibleRetCols.map(c => `<th draggable="true" data-ret-col="${c.key}" style="cursor:grab;${c.key === "check" ? "width:68px;text-align:center" : ""}" title="Arraste para mudar a ordem da coluna">${c.label}</th>`).join("");
  }

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="${Math.max(1, visibleRetCols.length)}" class="empty-cell">Nenhuma devolução encontrada com os filtros selecionados.</td></tr>`;
    return;
  }

  const BASE_RETURN_STATUSES = [
    "Autorizada",
    "Disputa Aprovada",
    "Em Disputa",
    "Em devolução",
    "Extraviado Pago",
    "Extraviado Não Pago"
  ];
  const statusOptions = Array.from(new Set([
    ...BASE_RETURN_STATUSES,
    ...allRets.map(x => normalizeReturnStatusLabel(x.status)).filter(Boolean)
  ]));

  const BASE_RETURN_MOTIVOS = [
    "Comprador arrependido",
    "Comprador arrependido (não entregue)",
    "Produto com defeito",
    "Produto avariado no transporte",
    "Produto incorreto / diferente do anunciado",
    "Peça faltando / incompleto",
    "Extraviado / Não entregue"
  ];
  const motivoOptions = Array.from(new Set([
    ...BASE_RETURN_MOTIVOS,
    ...allRets.map(x => normalizeReturnMotivo(x.motivo)).filter(Boolean)
  ]));

  const escOpt = s => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  tbody.innerHTML = filtered.map(r => {
    const prevMonthBadge = !r.inOrders
      ? ` <span class="return-badge ${r.checked ? "return-badge-green" : "return-badge-orange"}" style="${r.checked ? "background:#16a34a;color:#fff" : ""}" title="${r.checked ? "Conferido ✓ — Mês anterior" : "Pedido liberado em mês anterior e reembolsado neste mês"}">📅</span>`
      : "";
    const curStatus = normalizeReturnStatusLabel(r.status);
    const curMotivo = normalizeReturnMotivo(r.motivo);
    const isDisputaAprov = curStatus === "Disputa Aprovada";
    const isEmDevBlank = getReturnBadgeInfo(curStatus).key === "em_devolucao" && !r.valorManual;
    const statusStyle = isDisputaAprov
      ? "min-width:155px;max-width:210px;padding:4px 6px;font-size:12.5px;color:#16a34a;font-weight:700"
      : "min-width:155px;max-width:210px;padding:4px 6px;font-size:12.5px";
    const statusSelectHtml = `<select class="inline-edit" data-return-status-edit="${r.pedido}" style="${statusStyle}" title="Alterar status da devolução">
      ${statusOptions.map(opt => `<option value="${escOpt(opt)}"${opt === curStatus ? " selected" : ""}>${escOpt(opt)}</option>`).join("")}
    </select>`;
    const motivoSelectHtml = `<select class="inline-edit" data-return-motivo-edit="${r.pedido}" style="min-width:170px;max-width:260px;padding:4px 6px;font-size:12.5px" title="Alterar motivo da devolução">
      <option value=""${!curMotivo || curMotivo === "-" ? " selected" : ""}>— Sem motivo —</option>
      ${motivoOptions.map(opt => `<option value="${escOpt(opt)}"${opt === curMotivo ? " selected" : ""}>${escOpt(opt)}</option>`).join("")}
    </select>`;
    const valorDisplay = isEmDevBlank ? "-" : formatBRL(r.valorFinal);
    const valorStyle = isDisputaAprov
      ? "width:105px;text-align:right;color:#16a34a;font-weight:700"
      : "width:105px;text-align:right";
    const cellMap = {
      selo: `<td style="white-space:nowrap">${renderReturnBadgeHtml(r)}${prevMonthBadge}</td>`,
      pedido: `<td><span class="pedido-cell"><code>${r.pedido}</code>${r.pedido ? `<button type="button" class="btn-copy-pedido" data-copy-pedido="${r.pedido}" title="Copiar pedido" aria-label="Copiar pedido">${COPY_ICON_SVG}</button>` : ""}</span></td>`,
      plataforma: `<td><button type="button" class="exec-detail-btn" data-jump-return-plat="${r.plataforma}" data-jump-return-ped="${r.pedido}" title="Abrir ${r.plataforma} filtrado neste pedido">${r.plataforma}</button></td>`,
      sku: `<td><strong>${r.sku}</strong></td>`,
      status: `<td>${statusSelectHtml}</td>`,
      solucao: `<td>${r.solucao || "-"}</td>`,
      motivo: `<td style="text-align:left">${motivoSelectHtml}</td>`,
      observacao: `<td><input type="text" class="inline-edit" data-return-obs-edit="${r.pedido}" value="${escOpt(r.observacao || "")}" placeholder="Adicionar observação..." style="min-width:160px;width:100%;padding:4px 6px;font-size:12.5px" title="Observação sobre a devolução" /></td>`,
      valorFinal: `<td><input type="text" class="inline-edit num-input ${!isEmDevBlank && !isDisputaAprov && r.valorFinal < 0 ? "num-neg" : ""}" data-return-val-edit="${r.pedido}" value="${valorDisplay}" style="${valorStyle}" title="Clique para ajustar o valor da devolução (atualiza também a planilha da plataforma)" /></td>`,
      inOrders: `<td>${r.inOrders ? '<span style="color:#16a34a;font-weight:700">Sim</span>' : '<span style="color:#ea580c;font-weight:700">📅 Mês anterior</span>'}</td>`,
      check: `<td style="text-align:center;white-space:nowrap"><input type="checkbox" data-return-check-box="${r.pedido}" ${r.checked ? "checked" : ""} style="width:17px;height:17px;cursor:pointer;accent-color:#16a34a;vertical-align:middle" title="Marcar devolução como conferida" /> <button type="button" data-return-delete="${r.pedido}" style="border:none;background:transparent;cursor:pointer;font-size:14px;padding:2px 4px;vertical-align:middle;opacity:0.7" title="Remover pedido das devoluções">🗑️</button></td>`
    };
    return `<tr>${visibleRetCols.map(c => cellMap[c.key] || "<td>-</td>").join("")}</tr>`;
  }).join("");

  // Barra de progresso de devolucoes conferidas
  const progWrap = document.getElementById("returns-progress-bar-wrap");
  if (progWrap) {
    const checkable = enriched.filter(x => getReturnBadgeInfo(x.status).key !== "cancelada");
    const totalCheck = checkable.length;
    const doneCheck = checkable.filter(x => x.checked).length;
    const pct = totalCheck > 0 ? Math.round((doneCheck / totalCheck) * 100) : 0;
    progWrap.innerHTML = totalCheck > 0 ? `
      <div style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px" class="returns-progress-card">
        <span style="font-size:13px;font-weight:700;white-space:nowrap">Progresso de Conferência: <strong style="color:#16a34a">${doneCheck} / ${totalCheck}</strong> (${pct}%)</span>
        <div style="flex:1;height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden">
          <div style="width:${pct}%;height:100%;background:#16a34a;transition:width 0.25s ease"></div>
        </div>
      </div>
    ` : "";
  }

  // Tabela Disputas / Motivos populada dinamicamente a partir das Devolucoes
  const dispTbl = document.getElementById("table-disputas");
  if (dispTbl) {
    const byReason = {};
    enriched.forEach(r => {
      const grouped = normalizeReturnMotivo(r.motivo);
      const key = grouped || normalizeReturnStatusLabel(r.status) || "Sem motivo informado";
      if (!byReason[key]) byReason[key] = { motivo: key, valor: 0, qtd: 0 };
      byReason[key].valor += Number(r.valorFinal || 0);
      byReason[key].qtd += 1;
    });
    const reasonRows = Object.values(byReason).sort((a, b) => b.qtd - a.qtd);
    const totVal = reasonRows.reduce((s, x) => s + x.valor, 0);
    const totQtd = reasonRows.reduce((s, x) => s + x.qtd, 0);
    dispTbl.innerHTML = `
      <thead>
        <tr><th colspan="3" class="exec-th-red">DISPUTAS / MOTIVOS DE DEVOLUÇÃO</th></tr>
        <tr><th class="exec-th-red-sub" style="text-align:left">Motivo</th><th class="exec-th-red-sub">Valor</th><th class="exec-th-red-sub">Qtd</th></tr>
      </thead>
      <tbody>
        ${reasonRows.length ? reasonRows.map(x => `
          <tr>
            <td style="text-align:left">${x.motivo}</td>
            <td class="${x.valor < 0 ? "num-neg" : ""}"><strong>${formatBRL(x.valor)}</strong></td>
            <td>${x.qtd}</td>
          </tr>
        `).join("") : `<tr><td colspan="3" class="empty-cell">Nenhuma devolução registrada.</td></tr>`}
        ${reasonRows.length ? `<tr class="exec-highlight"><td style="text-align:left"><strong>TOTAL</strong></td><td class="${totVal < 0 ? "num-neg" : ""}"><strong>${formatBRL(totVal)}</strong></td><td><strong>${totQtd}</strong></td></tr>` : ""}
      </tbody>
    `;
  }
}

document.addEventListener("click", e => {
  const retBtn = e.target.closest("[data-toggle-return-check]");
  if (retBtn) {
    e.stopPropagation();
    toggleReturnChecked(retBtn.dataset.toggleReturnCheck);
  }
});

document.getElementById("returns-tbody")?.addEventListener("change", e => {
  const cb = e.target.closest("input[data-return-check-box]");
  if (cb) {
    toggleReturnChecked(cb.dataset.returnCheckBox);
    return;
  }
  const statusSel = e.target.closest("select[data-return-status-edit]");
  if (statusSel) {
    const ped = statusSel.dataset.returnStatusEdit;
    if (ped && state.returnsMap && state.returnsMap[ped]) {
      state.returnsMap[ped].status = statusSel.value;
      state.returnsMap[ped].statusManual = true;
      if (getReturnBadgeInfo(statusSel.value).key === "em_devolucao") {
        state.returnsMap[ped].valorPlanilha = 0;
        state.returnsMap[ped].valorManual = false;
        const matchingOrders = (state.processedOrders || []).filter(o => o.pedido === ped);
        matchingOrders.forEach(order => {
          order.recebido = 0;
          recalcOrderMetrics(order);
          queueOrderSaveToSheet(order, { recebido: 0 });
        });
        renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
      }
      saveToLocalStorage();
      syncReturnsToGoogleSheet();
      renderReturnsPage();
      renderOverviewPage();
      if (state.activePlatform) renderPlatformDetail();
    }
    return;
  }
  const motivoSel = e.target.closest("select[data-return-motivo-edit]");
  if (motivoSel) {
    const ped = motivoSel.dataset.returnMotivoEdit;
    if (ped && state.returnsMap && state.returnsMap[ped]) {
      state.returnsMap[ped].motivo = motivoSel.value;
      state.returnsMap[ped].motivoManual = true;
      saveToLocalStorage();
      syncReturnsToGoogleSheet();
      renderReturnsPage();
      renderOverviewPage();
      if (state.activePlatform) renderPlatformDetail();
    }
    return;
  }
  const obsInp = e.target.closest("input[data-return-obs-edit]");
  if (obsInp) {
    const ped = obsInp.dataset.returnObsEdit;
    if (ped && state.returnsMap && state.returnsMap[ped]) {
      state.returnsMap[ped].observacao = obsInp.value.trim();
      saveToLocalStorage();
      syncReturnsToGoogleSheet();
    }
    return;
  }
  const valInp = e.target.closest("input[data-return-val-edit]");
  if (valInp) {
    const ped = valInp.dataset.returnValEdit;
    const newVal = parseNumber(valInp.value);
    if (ped && state.returnsMap && state.returnsMap[ped]) {
      state.returnsMap[ped].valorPlanilha = newVal;
      state.returnsMap[ped].valorManual = true;
      valInp.value = formatBRL(newVal);

      // Atualiza tambem o pedido correspondente na planilha da plataforma e salva no Sheets
      const matchingOrders = (state.processedOrders || []).filter(o => o.pedido === ped);
      matchingOrders.forEach(order => {
        order.recebido = newVal;
        recalcOrderMetrics(order);
        queueOrderSaveToSheet(order, { recebido: newVal });
      });

      saveToLocalStorage();
      syncReturnsToGoogleSheet();
      renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
      renderReturnsPage();
      renderOverviewPage();
      if (state.activePlatform) renderPlatformDetail();
    }
  }
});

document.getElementById("btn-add-return")?.addEventListener("click", () => {
  const panel = document.getElementById("add-return-panel");
  if (!panel) return;
  panel.hidden = !panel.hidden;
  if (!panel.hidden) {
    document.getElementById("new-ret-pedido")?.focus();
  }
});

document.getElementById("btn-cancel-new-return")?.addEventListener("click", () => {
  const panel = document.getElementById("add-return-panel");
  if (panel) panel.hidden = true;
});

document.getElementById("btn-save-new-return")?.addEventListener("click", () => {
  const pedRaw = document.getElementById("new-ret-pedido")?.value || "";
  const ped = cleanOrderId(pedRaw);
  if (!ped) {
    alert("Informe o número do pedido.");
    return;
  }
  const ord = (state.processedOrders || []).find(o => o.pedido === ped);
  const sale = state.salesMap ? state.salesMap[ped] : null;
  const platInput = (document.getElementById("new-ret-plat")?.value || "").trim();
  const skuInput = (document.getElementById("new-ret-sku")?.value || "").trim();
  const status = document.getElementById("new-ret-status")?.value || "Autorizada";
  const motivo = document.getElementById("new-ret-motivo")?.value || "";
  const valorRaw = (document.getElementById("new-ret-valor")?.value || "").trim();
  const observacao = (document.getElementById("new-ret-obs")?.value || "").trim();

  const plataforma = platInput || (ord && ord.marketplace) || (sale && sale.loja) || "Shopee JBC";
  const sku = skuInput || (ord && ord.produto) || (sale && sale.sku) || (state.upsellerSkuMap && state.upsellerSkuMap[ped]) || "";
  const valorPlanilha = valorRaw ? parseNumber(valorRaw) : (ord ? ord.recebido : (sale ? sale.liqMkt : 0));

  state.returnsMap[ped] = {
    pedido: ped,
    plataforma,
    status,
    solucao: "",
    motivo,
    sku,
    valorPlanilha,
    observacao,
    checked: false
  };

  saveToLocalStorage();
  syncReturnsToGoogleSheet();
  renderReturnsPage();
  renderOverviewPage();
  if (state.activePlatform) renderPlatformDetail();

  ["new-ret-pedido", "new-ret-plat", "new-ret-sku", "new-ret-valor", "new-ret-obs"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const panel = document.getElementById("add-return-panel");
  if (panel) panel.hidden = true;
});

document.getElementById("returns-tbody")?.addEventListener("click", e => {
  const delBtn = e.target.closest("[data-return-delete]");
  if (delBtn) {
    const ped = delBtn.dataset.returnDelete;
    if (ped && state.returnsMap && state.returnsMap[ped]) {
      if (!confirm(`Remover o pedido ${ped} da lista de Devoluções?`)) return;
      delete state.returnsMap[ped];
      saveToLocalStorage();
      syncReturnsToGoogleSheet();
      renderReturnsPage();
      renderOverviewPage();
      if (state.activePlatform) renderPlatformDetail();
    }
    return;
  }
  const jumpBtn = e.target.closest("[data-jump-return-plat]");
  if (jumpBtn) {
    const plat = jumpBtn.dataset.jumpReturnPlat;
    const ped = jumpBtn.dataset.jumpReturnPed;
    if (plat && typeof openPlatformDetail === "function") {
      openPlatformDetail(plat);
      const searchEl = document.getElementById("detail-filter-search");
      if (searchEl && ped) {
        searchEl.value = ped;
        renderDetailOrdersTable(getOrdersForPlatform(state.activePlatform));
      }
    }
  }
});

["search-returns", "filter-return-platform", "filter-return-status", "filter-return-presence"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener(el.tagName === "INPUT" ? "input" : "change", renderReturnsPage);
});

document.getElementById("returns-tbody")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-copy-pedido]");
  if (!btn) return;
  const ped = btn.dataset.copyPedido;
  if (!ped) return;
  navigator.clipboard.writeText(ped).then(() => {
    setSaveToast("saved", `Pedido ${ped} copiado!`);
  }).catch(() => {});
});
document.querySelector('[data-tab="returns"]')?.addEventListener("click", renderReturnsPage);

document.getElementById("btn-clear-returns")?.addEventListener("click", async () => {
  if (!(await showConfirmPopup("Limpar devoluções?", "Deseja limpar todas as devoluções carregadas da memória?", "Sim, limpar"))) return;
  state.returnsMap = {};
  saveToLocalStorage();
  syncReturnsToGoogleSheet();
  const statusEl = document.getElementById("status-returns");
  if (statusEl) {
    statusEl.textContent = "Nenhum arquivo carregado";
    statusEl.classList.remove("ok");
  }
  renderReturnsPage();
  if (state.activePlatform) renderPlatformDetail();
});

document.getElementById("btn-export-returns")?.addEventListener("click", () => {
  const allRets = Object.values(state.returnsMap || {});
  if (!allRets.length) {
    showPopup("Aviso", "Nenhuma devolução para exportar.", true);
    return;
  }
  const orderById = {};
  state.processedOrders.forEach(o => { if (o.pedido) orderById[o.pedido] = o; });
  const rows = allRets.map(r => {
    const ord = orderById[r.pedido];
    const sale = state.salesMap[r.pedido];
    return {
      "Pedido": r.pedido,
      "Plataforma": (ord && ord.marketplace) || (sale && sale.loja) || r.plataforma,
      "SKU": (ord && ord.produto) || (sale && sale.sku) || state.upsellerSkuMap[r.pedido] || r.sku || "",
      "Status da Devolução / Reembolso": r.status,
      "Solução": r.solucao,
      "Motivo da Devolução": r.motivo,
      "Valor Final": ord ? ord.recebido : (r.valorPlanilha || 0),
      "Na Lista de Pedidos": ord ? "Sim" : "Apenas Devolução"
    };
  });
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Devoluções");
  XLSX.writeFile(wb, `Devolucoes_JBC_${state.activeMonth}.xlsx`);
});

// =========================================================
// CHECKLIST DE IMPORTACOES (DATAS + DEVOLUCOES PENDENTES)
// =========================================================
function parseAnyDate(val) {
  if (!val) return null;
  if (val instanceof Date && !isNaN(val)) return val;
  if (typeof val === "number" && val > 20000 && val < 80000) {
    // Excel serial date
    return new Date(Math.round((val - 25569) * 86400 * 1000));
  }
  const s = String(val).trim();
  // dd/mm/yyyy ou dd-mm-yyyy
  const mBr = s.match(/^(\d{2})[\/\-](\d{2})[\/\-](\d{4})/);
  if (mBr) return new Date(Number(mBr[3]), Number(mBr[2]) - 1, Number(mBr[1]));
  // yyyy-mm-dd
  const mIso = s.match(/^(\d{4})[\/\-](\d{2})[\/\-](\d{2})/);
  if (mIso) return new Date(Number(mIso[1]), Number(mIso[2]) - 1, Number(mIso[3]));
  return null;
}

function extractDateRange(rawDates, fileName) {
  let minD = null, maxD = null;
  (rawDates || []).forEach(v => {
    const d = parseAnyDate(v);
    if (!d || isNaN(d)) return;
    if (!minD || d < minD) minD = d;
    if (!maxD || d > maxD) maxD = d;
  });
  // Fallback: tenta extrair datas do nome do arquivo (ex: 20261201_20261214 ou 01_12_2026_a_15_12_2026)
  if (!maxD && fileName) {
    const ymd = [...fileName.matchAll(/(20\d{2})(\d{2})(\d{2})/g)].map(m => new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    const dmy = [...fileName.matchAll(/(\d{2})[\-_](\d{2})[\-_](20\d{2})/g)].map(m => new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
    [...ymd, ...dmy].forEach(d => {
      if (!minD || d < minD) minD = d;
      if (!maxD || d > maxD) maxD = d;
    });
  }
  const fmt = d => d ? `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}` : "";
  return {
    minStr: fmt(minD),
    maxStr: fmt(maxD),
    maxDay: maxD ? maxD.getDate() : 0
  };
}

function recordChecklistEntry(platformKey, kind, range, fileName, count) {
  const m = state.activeMonth || "Dez26";
  if (!state.importChecklist[m]) state.importChecklist[m] = {};
  if (platformKey === "_oquesobra" || platformKey === "_upseller") {
    state.importChecklist[m][platformKey] = {
      ...range,
      fileName,
      count,
      updatedAt: new Date().toLocaleString("pt-BR")
    };
  } else {
    if (!state.importChecklist[m][platformKey]) state.importChecklist[m][platformKey] = {};
    state.importChecklist[m][platformKey][kind] = {
      ...range,
      fileName,
      count,
      updatedAt: new Date().toLocaleString("pt-BR")
    };
  }
  saveToLocalStorage();
  renderChecklistPage();
}

function extractDateFromFileName(fileName) {
  const s = String(fileName || "");
  // 1) YYYY-MM-DD (ex: reserve-release-...-2026-12-17-212852)
  const isoMatches = [...s.matchAll(/(20\d{2})-(\d{2})-(\d{2})/g)];
  if (isoMatches.length) {
    const m = isoMatches[isoMatches.length - 1];
    return `${m[3]}/${m[2]}/${m[1]}`;
  }
  // 2) DD_MM_YYYY ou DD-MM-YYYY (ex: 01_12_2026 a 15_12_2026 -> pega a ultima: 15/12/2026)
  const brMatches = [...s.matchAll(/(\d{2})[_-](\d{2})[_-](20\d{2})/g)];
  if (brMatches.length) {
    const m = brMatches[brMatches.length - 1];
    return `${m[1]}/${m[2]}/${m[3]}`;
  }
  // 3) YYYYMMDD (ex: 20261201_20261214 -> 14/12/2026; after_collection-20261216234908 -> 16/12/2026)
  const compactMatches = [...s.matchAll(/(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])/g)];
  if (compactMatches.length) {
    const m = compactMatches[compactMatches.length - 1];
    return `${m[3]}/${m[2]}/${m[1]}`;
  }
  return "";
}

state.checklistQueue = {
  oquesobra: null,
  upseller: null,
  m10: null,
  cells: {} // { "Platform|kind": { files: File[], platform, kind, dateStr } }
};

function renderChecklistPage() {
  const tbody = document.getElementById("checklist-tbody");
  if (!tbody) return;
  const m = state.activeMonth || "Dez26";
  const label = document.getElementById("checklist-month-label");
  if (label) label.textContent = m;

  const monthData = state.importChecklist[m] || {};
  const q = state.checklistQueue || { oquesobra: null, upseller: null, cells: {} };
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  // Cards Oquesobra, UpSeller e M10 Entregas
  const oq = monthData._oquesobra;
  const up = monthData._upseller;
  const m10Card = monthData._m10;
  const oqCount = Object.keys(state.salesMap || {}).length || (oq ? oq.count : 0);
  const upCount = Object.keys(state.upsellerMap || {}).length || (up ? up.count : 0);
  const m10Count = Object.keys(state.m10AppliedMap || {}).length + (state.m10Avulsos || []).length;

  if (q.oquesobra) {
    setTxt("chk-oquesobra-info", `⏳ Na fila: ${q.oquesobra.file.name}`);
    setTxt("chk-oquesobra-date", q.oquesobra.dateStr ? `Até ${q.oquesobra.dateStr}` : "Pronto para processar");
  } else {
    const oqDate = (oq && (oq.fileDateStr || oq.maxStr)) || "";
    setTxt("chk-oquesobra-info", oqCount ? `${oqCount} pedidos` : "0 pedidos");
    setTxt("chk-oquesobra-date", oqDate ? `Até ${oqDate}` : "-");
  }

  if (q.upseller) {
    setTxt("chk-upseller-info", `⏳ Na fila: ${q.upseller.file.name}`);
    setTxt("chk-upseller-date", q.upseller.dateStr ? `Até ${q.upseller.dateStr}` : "Pronto para processar");
  } else {
    const upDate = (up && (up.fileDateStr || up.maxStr)) || "";
    setTxt("chk-upseller-info", upCount ? `${upCount} pedidos` : "0 pedidos");
    setTxt("chk-upseller-date", upDate ? `Até ${upDate}` : "-");
  }

  if (q.m10 && q.m10.files && q.m10.files.length) {
    setTxt("chk-m10-info", `⏳ Na fila: ${q.m10.files.length} arquivo(s)`);
    setTxt("chk-m10-date", q.m10.dateStr ? `Até ${q.m10.dateStr}` : q.m10.files[0].name);
  } else {
    const m10Date = (m10Card && (m10Card.fileDateStr || m10Card.maxStr)) || "";
    setTxt("chk-m10-info", m10Count ? `${m10Count} entregas` : "0 entregas");
    setTxt("chk-m10-date", m10Date ? `Até ${m10Date}` : "-");
  }

  // Contagem da fila para o botao Processar
  const queuedCount = (q.oquesobra ? 1 : 0) + (q.upseller ? 1 : 0) + (q.m10 ? 1 : 0) + Object.keys(q.cells || {}).length;
  const btnProc = document.getElementById("btn-checklist-process");
  if (btnProc) {
    btnProc.textContent = queuedCount > 0 ? `Processar Planilhas (${queuedCount})` : "Processar Planilhas";
  }
  setTxt("chk-queue-status", queuedCount > 0
    ? `${queuedCount} planilha(s) pronta(s) na fila — clique em Processar`
    : "Clique em qualquer célula para subir uma planilha");

  // Conta pedidos, devolucoes e M10 por plataforma
  const platOrderCounts = {};
  const platM10Counts = {};
  state.processedOrders.forEach(o => {
    if (!o.marketplace) return;
    platOrderCounts[o.marketplace] = (platOrderCounts[o.marketplace] || 0) + 1;
    if (state.m10AppliedMap && state.m10AppliedMap[o.pedido]) {
      platM10Counts[o.marketplace] = (platM10Counts[o.marketplace] || 0) + 1;
    }
  });
  const platRetCounts = {};
  Object.values(state.returnsMap || {}).forEach(r => {
    if (r.plataforma) platRetCounts[r.plataforma] = (platRetCounts[r.plataforma] || 0) + 1;
  });

  const renderCell = (platName, kind, importedCount, entryObj) => {
    const qItem = q.cells[`${platName}|${kind}`];
    if (qItem) {
      const fList = qItem.files || (qItem.file ? [qItem.file] : []);
      const subText = qItem.dateStr
        ? `até ${qItem.dateStr}${fList.length > 1 ? ` (+${fList.length - 1} arq)` : ""}`
        : fList.map(f => f.name).join(", ");
      return `<td>
        <button type="button" class="chk-cell-btn" data-chk-platform="${platName}" data-chk-kind="${kind}" title="Clique para trocar os arquivos na fila">
          <span class="chk-cell-status queued">⏳ Na fila (${fList.length})</span>
          <span class="chk-cell-date">${subText}</span>
        </button>
      </td>`;
    }
    if (importedCount > 0 || entryObj) {
      const cnt = importedCount || (entryObj ? entryObj.count : 0);
      const dt = (entryObj && (entryObj.fileDateStr || entryObj.maxStr)) || "";
      return `<td>
        <div class="chk-cell-wrap">
          <button type="button" class="chk-cell-btn" data-chk-platform="${platName}" data-chk-kind="${kind}" title="Clique para subir uma nova planilha">
            <span class="chk-cell-status ok">Importado (${cnt})</span>
            ${dt ? `<span class="chk-cell-date">até ${dt}</span>` : ""}
          </button>
          <button type="button" class="chk-eye-btn" data-chk-view-platform="${platName}" data-chk-view-kind="${kind}" title="Visualizar e pesquisar pedidos desta planilha" aria-label="Visualizar planilha"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
        </div>
      </td>`;
    }
    return `<td>
      <button type="button" class="chk-cell-btn" data-chk-platform="${platName}" data-chk-kind="${kind}" title="Clique para subir planilha">
        <span class="chk-cell-empty-icon">⬆ Subir</span>
      </button>
    </td>`;
  };

  tbody.innerHTML = state.platforms.map(p => {
    const entry = monthData[p.name] || {};
    return `
      <tr>
        <td style="background:${p.bg || "#334155"};color:${p.color || "#ffffff"};font-weight:600">${p.name}</td>
        ${renderCell(p.name, "sales", platOrderCounts[p.name] || 0, entry.sales)}
        ${renderCell(p.name, "returns", platRetCounts[p.name] || 0, entry.returns)}
      </tr>
    `;
  }).join("");
}

let _pendingChkTarget = null;

document.getElementById("checklist-file-oquesobra")?.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  state.checklistQueue.oquesobra = { file, dateStr: extractDateFromFileName(file.name) };
  e.target.value = "";
  renderChecklistPage();
});

document.getElementById("checklist-file-upseller")?.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  state.checklistQueue.upseller = { file, dateStr: extractDateFromFileName(file.name) };
  e.target.value = "";
  renderChecklistPage();
});

document.getElementById("checklist-file-m10")?.addEventListener("change", e => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  state.checklistQueue.m10 = { files, dateStr: extractDateFromFileName(files[0].name) };
  e.target.value = "";
  renderChecklistPage();
});

function identifyPlanilhaFromFileName(fileName) {
  const low = String(fileName || "").toLowerCase();
  let loja = "JBC";
  if (/\biza\b|\bisa\b|izabela|isabela/.test(low)) loja = "Izabela";
  else if (/\bjere\b|jeremias/.test(low)) loja = "Jeremias";
  else if (/\bali\b|allyson/.test(low)) loja = "Allyson";
  else if (/\bjoh\b|johnathan/.test(low)) loja = "Johnathan";
  else if (/\bjbc\b/.test(low)) loja = "JBC";

  if (/reserve[-_ ]?release/.test(low)) {
    return { platform: `Mercado Livre ${loja}`, kind: "sales" };
  }
  if (/after[-_ ]?collection/.test(low)) {
    return { platform: `Mercado Livre ${loja}`, kind: "returns" };
  }
  if (/acelera/.test(low)) {
    return { platform: `Shopee ${loja}`, kind: "sales", isAcelera: true };
  }
  if (/income/.test(low)) {
    return { platform: `Shopee ${loja}`, kind: "sales" };
  }
  if (/order\.?(return|canc)/.test(low)) {
    return { platform: `Shopee ${loja}`, kind: "returns" };
  }
  if (/transa[cç][oõ]es/.test(low)) {
    return { platform: `Amazon ${loja}`, kind: "sales" };
  }
  return null;
}

document.getElementById("checklist-file-allzip")?.addEventListener("change", async e => {
  const rawFiles = Array.from(e.target.files || []);
  if (!rawFiles.length) return;
  e.target.value = "";

  const infoEl = document.getElementById("chk-allzip-info");
  const dateEl = document.getElementById("chk-allzip-date");
  if (infoEl) infoEl.textContent = "Descompactando...";

  const unpacked = await expandM10ZipFiles(rawFiles);
  let matched = 0;
  let unmatched = [];

  unpacked.forEach(file => {
    const id = identifyPlanilhaFromFileName(file.name);
    if (!id) {
      unmatched.push(file.name);
      return;
    }
    const key = `${id.platform}|${id.kind}`;
    const existing = state.checklistQueue.cells[key];
    const fileDate = extractDateFromFileName(file.name);
    if (existing) {
      const prevFiles = existing.files || (existing.file ? [existing.file] : []);
      existing.files = [...prevFiles, file];
      if (!existing.dateStr && fileDate) existing.dateStr = fileDate;
    } else {
      state.checklistQueue.cells[key] = {
        files: [file],
        platform: id.platform,
        kind: id.kind,
        dateStr: fileDate
      };
    }
    matched++;
  });

  if (infoEl) infoEl.textContent = `${matched} planilha(s) na fila`;
  if (dateEl) dateEl.textContent = unmatched.length ? `${unmatched.length} não identificada(s)` : "Pronto para Processar!";
  renderChecklistPage();
});

document.getElementById("checklist-tbody")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-chk-platform]");
  if (!btn) return;
  _pendingChkTarget = { platform: btn.dataset.chkPlatform, kind: btn.dataset.chkKind };
  const inp = document.getElementById("checklist-cell-file-input");
  if (inp) inp.click();
});

document.getElementById("checklist-cell-file-input")?.addEventListener("change", e => {
  const files = Array.from(e.target.files || []);
  if (!files.length || !_pendingChkTarget) return;
  const { platform, kind } = _pendingChkTarget;
  // Extrai data do primeiro arquivo que nao seja Acelera (ou do primeiro disponivel)
  const mainFile = files.find(f => !/acelera/i.test(f.name)) || files[0];
  state.checklistQueue.cells[`${platform}|${kind}`] = {
    files,
    platform,
    kind,
    dateStr: extractDateFromFileName(mainFile.name)
  };
  e.target.value = "";
  renderChecklistPage();
});

document.getElementById("btn-checklist-process")?.addEventListener("click", async () => {
  const q = state.checklistQueue;
  const cellItems = Object.values(q.cells || {});
  if (!q.oquesobra && !q.upseller && !q.m10 && !cellItems.length) {
    showConfirmPopup("Fila vazia", "Suba ao menos uma planilha no Checklist antes de clicar em Processar.", "OK");
    return;
  }

  const m = state.activeMonth || "Dez26";
  if (!state.importChecklist[m]) state.importChecklist[m] = {};
  const btn = document.getElementById("btn-checklist-process");
  if (btn) { btn.disabled = true; btn.textContent = "Processando..."; }

  try {
    // 1) Base Oquesobra
    if (q.oquesobra) {
      const dt = new DataTransfer();
      dt.items.add(q.oquesobra.file);
      const inp = document.getElementById("file-sales");
      if (inp) {
        inp.files = dt.files;
        inp.dispatchEvent(new Event("change"));
        await new Promise(r => setTimeout(r, 800));
      }
      if (state.importChecklist[m]._oquesobra) {
        state.importChecklist[m]._oquesobra.fileDateStr = q.oquesobra.dateStr;
      } else {
        state.importChecklist[m]._oquesobra = { fileDateStr: q.oquesobra.dateStr, count: Object.keys(state.salesMap || {}).length };
      }
      q.oquesobra = null;
    }

    // 2) Base UpSeller
    if (q.upseller) {
      const dt = new DataTransfer();
      dt.items.add(q.upseller.file);
      const inp = document.getElementById("file-upseller");
      if (inp) {
        inp.files = dt.files;
        inp.dispatchEvent(new Event("change"));
        await new Promise(r => setTimeout(r, 800));
      }
      if (state.importChecklist[m]._upseller) {
        state.importChecklist[m]._upseller.fileDateStr = q.upseller.dateStr;
      } else {
        state.importChecklist[m]._upseller = { fileDateStr: q.upseller.dateStr, count: Object.keys(state.upsellerMap || {}).length };
      }
      q.upseller = null;
    }

    // 3) Vendas, Devolucoes e Shopee Acelera (se subido junto com Shopee Vendas)
    const aceleraFiles = [];
    const salesAndRetFiles = [];
    cellItems.forEach(it => {
      const fList = it.files || (it.file ? [it.file] : []);
      fList.forEach(f => {
        if (/acelera/i.test(f.name)) {
          aceleraFiles.push(f);
        } else {
          const newName = `${it.platform} - ${f.name}`;
          salesAndRetFiles.push(new File([f], newName, { type: f.type }));
        }
      });
    });

    if (salesAndRetFiles.length) {
      if (typeof handleBulkFiles === "function") {
        await handleBulkFiles(salesAndRetFiles);
      }
      const btnBulk = document.getElementById("btn-process");
      if (btnBulk && !btnBulk.disabled) {
        btnBulk.click();
        await new Promise(r => setTimeout(r, 1500));
      }
    }

    cellItems.forEach(it => {
      if (!state.importChecklist[m][it.platform]) state.importChecklist[m][it.platform] = {};
      const prev = state.importChecklist[m][it.platform][it.kind] || {};
      state.importChecklist[m][it.platform][it.kind] = { ...prev, fileDateStr: it.dateStr };
      delete q.cells[`${it.platform}|${it.kind}`];
    });

    if (aceleraFiles.length) {
      await handleShopeeAceleraFiles(aceleraFiles, null);
    }

    // 4) Base M10 Entregas (.zip com todos os CSVs ou .csv/.xlsx avulso)
    if (q.m10 && q.m10.files && q.m10.files.length) {
      await handleM10EntregasFiles(q.m10.files, null);
      state.importChecklist[m]._m10 = {
        fileDateStr: q.m10.dateStr,
        count: Object.keys(state.m10AppliedMap || {}).length + (state.m10Avulsos || []).length
      };
      q.m10 = null;
    }

    saveToLocalStorage();
    renderChecklistPage();
  } finally {
    if (btn) { btn.disabled = false; renderChecklistPage(); }
  }
});

document.querySelector('[data-tab="checklist"]')?.addEventListener("click", renderChecklistPage);
document.getElementById("btn-clear-checklist")?.addEventListener("click", async () => {
  const m = state.activeMonth || "Dez26";
  if (!(await showConfirmPopup("Limpar Checklist?", `Limpar o checklist de importações do mês "${m}"?`, "Sim, limpar"))) return;
  delete state.importChecklist[m];
  saveToLocalStorage();
  renderChecklistPage();
});

// Importar Planilha direto de dentro da pagina da plataforma
document.getElementById("file-detail-import")?.addEventListener("change", async e => {
  const files = Array.from(e.target.files || []);
  e.target.value = "";
  if (!files.length) return;
  const plat = state.activePlatform;
  if (!plat) return;

  // Limpa fila anterior para importar somente o arquivo escolhido aqui
  state.bulkQueue = [];
  state.incomeRows = [];
  await handleBulkFiles(files);

  // Forca a plataforma ativa nos itens importados
  state.bulkQueue.forEach(item => {
    if (item.type === "income") item.platform = plat;
  });
  rebuildIncomeFromBulk();

  if (!state.incomeRows.length) {
    showPopup("Aviso", "Nenhum pedido de venda reconhecido no arquivo selecionado.", true);
    return;
  }

  const onlyNew = await showConfirmPopup(
    `Importar para ${plat}`,
    `Foram lidos ${state.incomeRows.length} pedido(s) para "${plat}". Deseja importar APENAS pedidos novos (ignorando os que já existem na aba "${state.activeMonth}")?`,
    "Sim, apenas novos"
  );

  const chk = document.getElementById("chk-only-new-orders");
  if (chk) chk.checked = onlyNew;

  document.getElementById("btn-process")?.click();
});

// Aplica desconto de Envio Proprio (aba Note) nos pedidos ja gravados na planilha Google
async function offerApplyEnvioProprioToSheet() {
  const epMap = state.noteData && state.noteData.envioProprioMap ? state.noteData.envioProprioMap : {};
  if (!state.gasUrl || !Object.keys(epMap).length) return;

  const pending = [];
  state.processedOrders.forEach(o => {
    if (!o.pedido || !epMap[o.pedido] || state.envioProprioApplied[o.pedido]) return;
    const frete = Number(epMap[o.pedido].valor) || 0;
    if (frete <= 0) return;
    const origRec = Number(o.recebido) || 0;
    const newRec = Number((origRec - frete).toFixed(2));
    pending.push({ order: o, origRec, frete, newRec });
  });

  if (!pending.length) return;

  const ok = await showConfirmPopup(
    "Envio Próprio encontrado na aba Note!",
    `Encontrados ${pending.length} pedido(s) com Envio Próprio na aba "Note" que ainda não tiveram o frete descontado do Recebido na aba "${state.activeMonth}". Deseja descontar e gravar direto na planilha Google agora?`,
    "Descontar agora"
  );
  if (!ok) return;

  let updated = 0;
  for (let i = 0; i < pending.length; i++) {
    const { order, origRec, frete, newRec } = pending[i];
    setSaveToast("saving", `Descontando Envio Próprio ${i + 1}/${pending.length}: ${order.pedido}...`, Math.round(((i + 1) / pending.length) * 100));
    try {
      const res = await fetch(state.gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "updateOrder",
          sheet: state.activeMonth || "Dez26",
          rowIndex: order.rowIndex || 0,
          pedido: order.pedido,
          changes: { recebido: newRec }
        })
      });
      const data = await res.json();
      if (data.ok) {
        state.envioProprioApplied[order.pedido] = { originalRecebido: origRec, fretePago: frete };
        updated++;
      }
    } catch (_) {}
  }

  saveToLocalStorage();
  setSaveToast("saved", `${updated} pedido(s) com Envio Próprio atualizados na aba ${state.activeMonth}!`, 100);
  await loadOrdersFromGoogleSheet(true);
}

// Confirmar SKU importado da plataforma (quando ja existe igual na Coluna S) ao clicar no icone azul
document.getElementById("detail-orders-tbody")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-confirm-sku]");
  if (!btn) return;
  const ped = btn.dataset.confirmSku;
  if (!ped) return;
  delete state.platformSkuHints[ped];
  state.processedOrders.forEach(o => {
    if (o.pedido === ped) {
      o.skuFromPlatform = false;
      const mappedCost = o.produto ? state.costMap[o.produto.toLowerCase()] : undefined;
      if (mappedCost !== undefined) {
        o.custoUnit = mappedCost;
        o.lucroBruto = o.recebido - (o.unid * mappedCost);
        o.comissao = o.lucroBruto < 0 ? o.lucroBruto : o.lucroBruto * 0.25;
        o.lucroLiq = o.lucroBruto - o.comissao;
        o.margem = o.preco > 0 ? o.lucroLiq / o.preco : 0;
      }
    }
  });
  saveToLocalStorage();
  renderPlatformDetail();
  setSaveToast("saved", `SKU do pedido ${ped} confirmado!`);
});

async function syncReturnsToGoogleSheet() {
  if (!state.gasUrl) return;
  try {
    const items = Object.values(state.returnsMap || {})
      .filter(r => !isBuyerCanceledReturnStatus(r.status))
      .map(r => ({
        ...r,
        mes: r.mes || state.activeMonth || "Dez26"
      }));
    await fetch(state.gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "saveReturns",
        sheet: state.activeMonth || "Dez26",
        returns: items
      })
    });
  } catch (_) {}
}

// Modal de detalhamento ao clicar em qualquer item de DESPESAS E PREJUIZOS
function openExpenseDetailModal(key) {
  const overlay = document.getElementById("expense-detail-overlay");
  const titleEl = document.getElementById("expense-detail-title");
  const tbody = document.getElementById("expense-detail-tbody");
  const footer = document.getElementById("expense-detail-footer");
  if (!overlay || !tbody) return;

  const notesList = (state.noteData && Array.isArray(state.noteData.notes)) ? state.noteData.notes : [];
  const orders = state.processedOrders || [];
  let title = "Detalhes";
  let items = [];

  if (key === "despesa_fixa") {
    title = "Despesas Fixas";
    const fromNotes = notesList.filter(n => {
      const nm = normalizeHeader(n.marcador || "");
      return nm.includes("despesafixa") || nm.includes("gastofixo") || nm.includes("imposto");
    });
    items = fromNotes.length
      ? fromNotes.map(n => ({ data: n.data || "-", desc: n.descricao || n.marcador, plat: n.plataforma || "-", valor: n.valor }))
      : DEFAULT_DESPESAS_FIXAS.map(d => ({ data: "Mensal", desc: d.nome, plat: "-", valor: d.valor }));
  } else if (key === "despesa_pontual") {
    title = "Despesas Pontuais (inclui Uber)";
    items = notesList.filter(n => {
      const nm = normalizeHeader(n.marcador || "");
      return nm.includes("gastopontual") || nm.includes("despesapontual") || nm.includes("uber");
    }).map(n => ({ data: n.data || "-", desc: n.descricao || n.marcador, plat: n.plataforma || "-", valor: n.valor }));
  } else if (key === "retirada_fabrica") {
    title = "Retirada Fábrica";
    items = notesList.filter(n => normalizeHeader(n.marcador || "").includes("retiradafabrica"))
      .map(n => ({ data: n.data || "-", desc: n.descricao || "Retirada Fábrica", plat: n.plataforma || "-", valor: n.valor }));
  } else if (key === "m10_avulso") {
    title = "Pedidos Avulso M10";
    items = (state.m10Avulsos || []).map(x => ({
      data: x.data || "-",
      desc: `${x.identificador || "-"} — ${x.destinatario || "Sem destinatário"}`,
      plat: x.plataforma || x.regiao || "M10 Avulso",
      valor: Number(x.total) || 0
    }));
  } else if (key === "entrega_local") {
    title = "Entrega Local";
    items = notesList.filter(n => normalizeHeader(n.marcador || "").includes("entregalocal"))
      .map(n => ({ data: n.data || "-", desc: n.descricao || "Entrega Local", plat: n.plataforma || "-", valor: n.valor }));
  } else if (key === "prejuizo") {
    title = "Prejuízos";
    items = notesList.filter(n => {
      const nm = normalizeHeader(n.marcador || "");
      const nd = normalizeHeader(n.descricao || "");
      return nm.includes("prejuizo") && !nd.includes("juros") && !nd.includes("antecipacao") && !nd.includes("cartao");
    }).map(n => ({ data: n.data || "-", desc: n.descricao || "Prejuízo", plat: n.plataforma || "-", valor: n.valor }));
  } else if (key === "juros") {
    title = "Juros (Antecipação, Juros e Cartão)";
    items = notesList.filter(n => {
      const nm = normalizeHeader(n.marcador || "");
      const nd = normalizeHeader(n.descricao || "");
      return nm.includes("juros") || (nm.includes("prejuizo") && (nd.includes("juros") || nd.includes("antecipacao") || nd.includes("cartao")));
    }).map(n => ({ data: n.data || "-", desc: n.descricao || "Juros", plat: n.plataforma || "-", valor: n.valor }));
  } else if (key === "cancelamento") {
    title = "Cancelamentos (Devoluções Negativas)";
    items = Object.values(state.returnsMap || {})
      .map(ret => {
        const ord = orders.find(o => o.pedido === ret.pedido);
        const val = (Number(ret.valorFinal) < 0) ? Number(ret.valorFinal) : (ord && ord.recebido < 0 ? ord.recebido : 0);
        return { data: ret.pedido, desc: `${ret.sku || (ord ? ord.produto : "-")} (${ret.status || "Devolução"})`, plat: ret.plataforma || (ord ? ord.marketplace : "-"), valor: val };
      })
      .filter(x => x.valor < 0);
  } else if (key === "lucro_negativo") {
    title = "Pedidos com Lucro Negativo";
    items = orders.filter(o => o.lucroLiq < 0)
      .map(o => ({ data: o.pedido, desc: o.produto || "-", plat: o.marketplace || "-", valor: o.lucroLiq }));
  } else if (key === "disputa_ganha") {
    title = "Disputas Ganhas";
    items = orders.filter(o => String(o.situacao || "").toLowerCase().includes("disputa ganha"))
      .map(o => ({ data: o.pedido, desc: o.produto || "-", plat: o.marketplace || "-", valor: o.recebido }));
  }

  titleEl.textContent = title;
  const total = items.reduce((a, it) => a + (Number(it.valor) || 0), 0);
  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-cell">Nenhum lançamento encontrado para ${title} no mês ${state.activeMonth}.</td></tr>`;
  } else {
    tbody.innerHTML = items.map(it => `
      <tr>
        <td style="white-space:nowrap">${it.data}</td>
        <td style="text-align:left">${it.desc}</td>
        <td>${it.plat}</td>
        <td class="${it.valor < 0 ? "num-neg" : ""}">${formatBRL(it.valor)}</td>
      </tr>
    `).join("");
  }
  if (footer) footer.textContent = `Total (${items.length} item(ns)): ${formatBRL(total)}`;
  overlay.hidden = false;
}

document.getElementById("table-resumo-mensal")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-expense-detail]");
  if (!btn) return;
  openExpenseDetailModal(btn.dataset.expenseDetail);
});
document.getElementById("expense-detail-close")?.addEventListener("click", () => {
  document.getElementById("expense-detail-overlay").hidden = true;
});
document.getElementById("expense-detail-overlay")?.addEventListener("click", e => {
  if (e.target.id === "expense-detail-overlay") e.target.hidden = true;
});

function isDirectOrFlex(o) {
  const ent = String((o && o.entrega) || "").toLowerCase();
  return ent.includes("entrega direta") || ent.includes("flex");
}

function getOrderLogisticsCost(o, custoPedido, isCanceled, rates) {
  if (isCanceled || !custoPedido || !rates) return 0;
  if (String((o && o.marketplace) || "").trim().toLowerCase() === "facebook") return 0;
  const hasM10 = !!(state.m10AppliedMap && state.m10AppliedMap[o.pedido]);
  const hasEp = !!((state.envioProprioApplied && state.envioProprioApplied[o.pedido]) || (state.noteData && state.noteData.envioProprioMap && state.noteData.envioProprioMap[o.pedido]));
  if (isDirectOrFlex(o) || hasM10 || hasEp) {
    return custoPedido * (rates.retiradaFabricaRate || 0);
  }
  return custoPedido * ((rates.entregaLocalRate || 0) + (rates.retiradaFabricaRate || 0));
}

function computeGlobalRates(orders) {
  let fatEfetivado = 0;
  let cmvTotal = 0;
  let cmvEntregaLocal = 0;
  (orders || []).forEach(o => {
    const preco = Number(o.preco || 0);
    const rec = Number(o.recebido || 0);
    const retInfo = state.returnsMap ? state.returnsMap[o.pedido] : null;
    const isCanceled = rec <= 0 || (retInfo && /aprovada|autorizada|reembolso/i.test(String(retInfo.status || "")));
    const isFacebook = String(o.marketplace || "").trim().toLowerCase() === "facebook";
    if (!isCanceled && !isFacebook && preco > 0) {
      fatEfetivado += preco;
      const skuK = String(o.produto || "").trim().toLowerCase();
      const unitC = Number(o.custoUnit || 0) || (skuK ? Number(state.costMap[skuK] || 0) : 0);
      const cPed = unitC * (Number(o.unid || 1) || 1);
      cmvTotal += cPed;
      if (!isDirectOrFlex(o)) cmvEntregaLocal += cPed;
    }
  });

  // Imposto: busca em Despesas e Prejuizos do Sheets (executive.despesas / despesasDetalhe) e depois em Note
  const execDesp = (state.executive && state.executive.despesas) ? state.executive.despesas : {};
  const execFixas = (state.executive && state.executive.despesasDetalhe && Array.isArray(state.executive.despesasDetalhe.fixas))
    ? state.executive.despesasDetalhe.fixas : [];
  const notes = (state.noteData && state.noteData.notes) ? state.noteData.notes : [];
  let entregaLocal = 0;
  let retiradaFabrica = 0;
  let jurosTotal = 0;
  let imposto = Number(execDesp.imposto || 0);
  if (imposto <= 0) {
    execFixas.forEach(item => {
      if (String(item.nome || "").toLowerCase().includes("imposto")) imposto += Number(item.valor || 0);
    });
  }
  notes.forEach(n => {
    const m = String(n.marcador || "").toLowerCase();
    const d = String(n.descricao || "").toLowerCase();
    const mNorm = normalizeHeader(n.marcador || "");
    const dNorm = normalizeHeader(n.descricao || "");
    const v = Number(n.valor || 0);
    if (m.includes("entrega local")) entregaLocal += v;
    else if (m.includes("retirada") || m.includes("fábrica") || m.includes("fabrica")) retiradaFabrica += v;
    else if (mNorm.includes("juros") || (mNorm.includes("prejuizo") && (dNorm.includes("juros") || dNorm.includes("antecipacao") || dNorm.includes("cartao")))) jurosTotal += v;
    else if (imposto <= 0 && (m.includes("imposto") || d.includes("imposto"))) imposto += v;
  });
  if (entregaLocal <= 0) entregaLocal = Number(execDesp.entregaLocal || 0);
  if (retiradaFabrica <= 0) retiradaFabrica = Number(execDesp.retiradaFabrica || 0);
  if (jurosTotal <= 0) jurosTotal = Number(execDesp.juros || 0);
  if (imposto <= 0) imposto = 8000;

  // Permite override manual editavel do Imposto do mes direto no Termometro
  try {
    const manualImpMap = JSON.parse(localStorage.getItem("jbc_manual_imposto_v1") || "{}") || {};
    const mKey = state.activeMonth || "Dez26";
    if (manualImpMap[mKey] !== undefined && manualImpMap[mKey] !== null && manualImpMap[mKey] !== "") {
      imposto = Number(manualImpMap[mKey]);
    }
  } catch (_) {}

  const IMPOSTO_RATEIO_TETO = 4000;
  const impostoRateio = Math.min(Math.max(0, imposto), IMPOSTO_RATEIO_TETO);
  const impostoExcedenteEmpresa = Math.max(0, imposto - IMPOSTO_RATEIO_TETO);

  const taxRate = fatEfetivado > 0 ? impostoRateio / fatEfetivado : 0;
  const entregaLocalRate = cmvEntregaLocal > 0 ? entregaLocal / cmvEntregaLocal : 0;
  const retiradaFabricaRate = cmvTotal > 0 ? retiradaFabrica / cmvTotal : 0;
  const jurosRate = cmvTotal > 0 ? jurosTotal / cmvTotal : 0;
  const logisticsRate = entregaLocalRate + retiradaFabricaRate;
  return { taxRate, logisticsRate, entregaLocalRate, retiradaFabricaRate, jurosRate, fatEfetivado, cmvTotal, imposto, impostoRateio, impostoExcedenteEmpresa, entregaLocal, retiradaFabrica, jurosTotal };
}

function saveQtyDismissed() {
  try {
    localStorage.setItem("jbc_qty_dismissed_v1", JSON.stringify(state.qtySuggestionDismissed || {}));
  } catch {}
}

function buildBasePriceBySku(orders) {
  const bySku = {};
  (orders || []).forEach(o => {
    const sku = String(o.produto || "").trim().toLowerCase();
    const preco = Number(o.preco || 0);
    const unid = Number(o.unid || 1);
    if (!sku || sku === "(sku não encontrado)" || preco <= 0 || unid <= 0) return;
    const unitP = preco / unid;
    if (!bySku[sku]) bySku[sku] = [];
    bySku[sku].push(unitP);
  });
  const base = {};
  Object.keys(bySku).forEach(sku => {
    const arr = bySku[sku].sort((a, b) => a - b);
    if (arr.length >= 2) {
      // Usa o 20º percentil como referencia de preco unitario (evita distorcao por pedidos 2x/3x)
      base[sku] = arr[Math.floor(arr.length * 0.2)];
    }
  });
  return base;
}

function extractKitSizeFromSku(sku) {
  const m = String(sku || "").match(/\b(\d+)\s*un\b/i);
  if (!m) return 1;
  const n = parseInt(m[1], 10);
  return (n >= 2 && n <= 100) ? n : 1;
}

function getQuantitySuggestion(order, basePriceBySku) {
  if (!order || !order.pedido) return null;
  if (state.qtySuggestionDismissed && state.qtySuggestionDismissed[order.pedido]) return null;
  if (Number(order.unid) !== 1) return null;

  const kitSize = extractKitSizeFromSku(order.produto);

  // 1) UpSeller (Quantidade de Produtos dividida pelo tamanho do kit no SKU)
  const upQty = state.upsellerQtyMap ? Number(state.upsellerQtyMap[order.pedido] || 0) : 0;
  if (upQty >= 2 && upQty <= 200) {
    const kits = upQty / kitSize;
    const roundedKits = Math.round(kits);
    if (roundedKits >= 2 && roundedKits <= 20 && Math.abs(kits - roundedKits) <= 0.05) {
      const reason = kitSize > 1
        ? `UpSeller indica ${upQty} peças (${roundedKits}× kit de ${kitSize} un)`
        : `UpSeller indica ${roundedKits} un`;
      return { qty: roundedKits, reason };
    }
    // Se upQty == kitSize (ex.: 2 pecas para "Queim 2 un"), ja e 1 kit exato -> nao sugere nada
    if (kitSize > 1 && Math.abs(kits - 1) <= 0.05) return null;
  }

  const skuLower = String(order.produto || "").trim().toLowerCase();
  const unitCost = skuLower ? Number(state.costMap[skuLower] || 0) : 0;

  // 2) Oquesobra (CUSTO P. ÷ Custo Unitário)
  const oq = state.salesMap ? state.salesMap[order.pedido] : null;
  const oqCusto = oq ? Number(oq.custo || oq.custoP || 0) : 0;
  if (unitCost > 0 && oqCusto > unitCost * 1.6) {
    const ratio = oqCusto / unitCost;
    const rounded = Math.round(ratio);
    if (rounded >= 2 && rounded <= 20 && Math.abs(ratio - rounded) <= 0.25) {
      return { qty: rounded, reason: `Oquesobra (Custo ÷ Unit.) indica ${rounded} un` };
    }
  }

  // 3) Heuristica de Preco (pedido com preco ~2x, ~3x... do preco unitario do mesmo SKU)
  const basePrice = skuLower && basePriceBySku ? Number(basePriceBySku[skuLower] || 0) : 0;
  const preco = Number(order.preco || 0);
  if (basePrice > 0 && preco > basePrice * 1.75) {
    const ratio = preco / basePrice;
    const rounded = Math.round(ratio);
    if (rounded >= 2 && rounded <= 10 && Math.abs(ratio - rounded) <= 0.18) {
      return { qty: rounded, reason: `Preço (~${rounded}x o unitário ${formatBRL(basePrice)})` };
    }
  }

  return null;
}

document.addEventListener("click", e => {
  const acceptBtn = e.target.closest("[data-accept-qty]");
  if (acceptBtn) {
    e.stopPropagation();
    const idx = Number(acceptBtn.dataset.orderIdx);
    const newQty = Number(acceptBtn.dataset.acceptQty);
    const order = state.processedOrders[idx];
    if (!order || !newQty) return;
    order.unid = newQty;
    if (order.pedido) {
      state.qtySuggestionDismissed[order.pedido] = true;
      saveQtyDismissed();
    }
    const mappedCost = order.produto ? state.costMap[order.produto.toLowerCase()] : undefined;
    const custoUnit = mappedCost !== undefined ? mappedCost : (order.custoUnit || 0);
    order.custoUnit = custoUnit;
    order.lucroBruto = order.recebido - (order.unid * custoUnit);
    order.comissao = order.lucroBruto < 0 ? order.lucroBruto : order.lucroBruto * 0.25;
    order.lucroLiq = order.lucroBruto - order.comissao;
    order.margem = order.preco > 0 ? order.lucroLiq / order.preco : 0;

    saveToLocalStorage();
    renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
    renderPlatformDetail();
    queueOrderSaveToSheet(order, { unid: newQty });
    return;
  }

  const rejectBtn = e.target.closest("[data-reject-qty]");
  if (rejectBtn) {
    e.stopPropagation();
    const pedido = rejectBtn.dataset.rejectQty;
    if (pedido) {
      state.qtySuggestionDismissed[pedido] = true;
      saveQtyDismissed();
      renderPlatformDetail();
    }
  }
});

function renderHomeColumnMenu() {
  const menu = document.getElementById("home-col-menu");
  if (!menu) return;
  const hiddenSet = new Set(state.hiddenHomeCols || []);
  const itemsHtml = DEFAULT_COLUMNS.filter(c => c.key !== "name").map(c => {
    const checked = !hiddenSet.has(c.key);
    return `<label>
      <input type="checkbox" data-home-col="${c.key}" ${checked ? "checked" : ""} />
      <span>${c.label}</span>
    </label>`;
  }).join("");
  menu.innerHTML = `
    <div class="col-picker-title">Colunas Visíveis</div>
    <div class="col-picker-list">${itemsHtml}</div>
    <div style="display:flex;gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid #e2e8f0">
      <button type="button" id="btn-home-cols-all" class="btn btn-secondary" style="flex:1;padding:5px 8px;font-size:11.5px">Marcar Todas</button>
      <button type="button" id="btn-home-cols-save-tpl" class="btn btn-primary" style="flex:1;padding:5px 8px;font-size:11.5px">Salvar Modelo</button>
    </div>
    <button type="button" id="btn-home-cols-reset" class="btn btn-secondary" style="width:100%;margin-top:6px;padding:5px 8px;font-size:11.5px">Resetar Colunas</button>
  `;
}

document.getElementById("home-col-menu")?.addEventListener("click", e => {
  if (e.target.id === "btn-home-cols-all") {
    state.hiddenHomeCols = [];
    try { localStorage.setItem("jbc_home_hidden_cols_v1", JSON.stringify([])); } catch {}
    renderHomeColumnMenu();
    refreshUI();
  } else if (e.target.id === "btn-home-cols-reset") {
    try {
      const tpl = JSON.parse(localStorage.getItem("jbc_home_col_template_v1") || "null");
      if (tpl && Array.isArray(tpl.order) && Array.isArray(tpl.hidden)) {
        state.columnOrder = tpl.order;
        state.hiddenHomeCols = tpl.hidden;
        localStorage.setItem("jbc_home_hidden_cols_v1", JSON.stringify(state.hiddenHomeCols));
      } else {
        state.columnOrder = DEFAULT_COLUMNS.map(c => c.key);
        state.hiddenHomeCols = [];
        localStorage.setItem("jbc_home_hidden_cols_v1", JSON.stringify([]));
      }
    } catch {
      state.columnOrder = DEFAULT_COLUMNS.map(c => c.key);
      state.hiddenHomeCols = [];
    }
    state.sortKey = null;
    state.sortDir = null;
    saveToLocalStorage();
    renderHomeColumnMenu();
    refreshUI();
  } else if (e.target.id === "btn-home-cols-save-tpl") {
    const tpl = {
      order: [...state.columnOrder],
      hidden: [...(state.hiddenHomeCols || [])]
    };
    try { localStorage.setItem("jbc_home_col_template_v1", JSON.stringify(tpl)); } catch {}
    const menu = document.getElementById("home-col-menu");
    if (menu) menu.hidden = true;
    showPopup("Modelo salvo", "O modelo atual de colunas foi salvo! Sempre que clicar em 'Resetar Colunas', ele voltará para este modelo.");
  }
});

document.getElementById("btn-home-columns")?.addEventListener("click", e => {
  e.stopPropagation();
  const menu = document.getElementById("home-col-menu");
  if (!menu) return;
  renderHomeColumnMenu();
  menu.hidden = !menu.hidden;
});

document.getElementById("home-col-menu")?.addEventListener("change", e => {
  const cb = e.target.closest("input[data-home-col]");
  if (!cb) return;
  const key = cb.dataset.homeCol;
  const set = new Set(state.hiddenHomeCols || []);
  if (cb.checked) set.delete(key);
  else set.add(key);
  state.hiddenHomeCols = Array.from(set);
  try { localStorage.setItem("jbc_home_hidden_cols_v1", JSON.stringify(state.hiddenHomeCols)); } catch {}
  refreshUI();
});

document.addEventListener("click", e => {
  const menu = document.getElementById("home-col-menu");
  const btn = document.getElementById("btn-home-columns");
  if (menu && !menu.hidden && !menu.contains(e.target) && e.target !== btn) {
    menu.hidden = true;
  }
});

let _lastExpensesSyncSig = "";
function syncExpensesToSheetFromApp(expenses) {
  if (!state.gasUrl) return;
  const sheet = state.activeMonth || "Dez26";
  const sig = sheet + "|" + JSON.stringify(expenses);
  if (sig === _lastExpensesSyncSig) return;
  _lastExpensesSyncSig = sig;
  fetch(state.gasUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "syncExpenses", sheet, expenses })
  }).catch(() => {});
}

document.getElementById("btn-detail-select-all-cols")?.addEventListener("click", () => {
  ensureNewDetailColsSynced();
  state.detailHiddenCols = [];
  saveToLocalStorage();
  renderDetailColumnPicker();
  renderPlatformDetail();
});

document.getElementById("btn-detail-save-cols")?.addEventListener("click", () => {
  saveToLocalStorage();
  const menu = document.getElementById("detail-col-menu");
  if (menu) menu.hidden = true;
  if (typeof setSaveToast === "function") {
    setSaveToast("ok", "Filtro de colunas salvo!");
  }
});

function parseAceleraNum(val) {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  const s = String(val || "").replace(/R\$/gi, "").replace(/\s+/g, "").trim();
  if (!s) return 0;
  if (s.includes(".") && !s.includes(",")) {
    const n = Number(s);
    if (!isNaN(n)) return n;
  }
  return parseNumber(s);
}

async function handleShopeeAceleraFiles(fileList, statusEl) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  if (statusEl) statusEl.textContent = "Lendo Informativo Shopee Acelera...";

  const aceleraMap = {};
  let totalRowsParsed = 0;

  for (const file of files) {
    try {
      const wb = await readWorkbook(file);
      const firstSheet = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "", raw: false });
      const headerInfo = findHeaderRow(rows, ["iddopedido", "valorrecebido"]);
      if (!headerInfo) continue;

      const h = headerInfo.headers;
      const idxPed = h.findIndex(x => x === "iddopedido" || x.includes("iddopedido"));
      const idxRec = h.findIndex(x => x === "valorrecebido" || x.includes("valorrecebido"));
      const idxTaxa = h.findIndex(x => x.includes("taxadeservico"));
      if (idxPed === -1 || idxRec === -1) continue;

      for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
        const row = rows[r];
        if (!row) continue;
        const ped = String(row[idxPed] || "").replace(/^="/, "").replace(/"$/, "").trim();
        if (!ped || ped.length < 6) continue;
        const valRec = parseAceleraNum(row[idxRec]);
        const taxaServ = idxTaxa !== -1 ? parseAceleraNum(row[idxTaxa]) : 0;
        if (valRec > 0) {
          aceleraMap[ped] = { valorRecebido: valRec, taxaServico: taxaServ };
          totalRowsParsed++;
        }
      }
    } catch (err) {
      appendLog(`[Shopee Acelera] Erro ao ler ${file.name}: ${err.message}`);
    }
  }

  let updatedCount = 0;
  let totalDiff = 0;

  state.processedOrders.forEach(o => {
    const pedKey = String(o.pedido || "").trim();
    const entry = aceleraMap[pedKey];
    if (!entry) return;
    if (!state.shopeeAceleraMap) state.shopeeAceleraMap = {};
    state.shopeeAceleraMap[pedKey] = {
      valorRecebido: entry.valorRecebido,
      taxaServico: entry.taxaServico
    };
    if (Math.abs((Number(o.recebido) || 0) - entry.valorRecebido) < 0.009) return;

    totalDiff += ((Number(o.recebido) || 0) - entry.valorRecebido);
    o.recebido = Number(entry.valorRecebido.toFixed(2));
    const skuK = String(o.produto || "").trim().toLowerCase();
    const custoUnit = Number(o.custoUnit || 0) || (skuK ? Number(state.costMap[skuK] || 0) : 0);
    o.custoUnit = custoUnit;
    o.lucroBruto = o.recebido - (o.unid * custoUnit);
    o.comissao = o.lucroBruto < 0 ? o.lucroBruto : o.lucroBruto * 0.25;
    o.lucroLiq = o.lucroBruto - o.comissao;
    o.margem = o.preco > 0 ? o.lucroLiq / o.preco : 0;

    queueOrderSaveToSheet(o, { recebido: o.recebido });
    updatedCount++;
  });

  try { localStorage.setItem("jbc_shopee_acelera_v1", JSON.stringify(state.shopeeAceleraMap || {})); } catch {}
  if (updatedCount > 0 || totalRowsParsed > 0) {
    saveToLocalStorage();
    refreshUI();
    if (state.activePlatform) renderPlatformDetail();
  }

  const msg = `${totalRowsParsed} pedidos lidos do Shopee Acelera • ${updatedCount} pedido(s) atualizados na planilha (diferença total: ${formatBRL(totalDiff)}).`;
  if (statusEl) statusEl.textContent = msg;
  appendLog(`[Shopee Acelera] ${msg}`);
  if (typeof showConfirmPopup === "function") {
    showConfirmPopup(
      updatedCount > 0 ? "Shopee Acelera aplicado!" : "Shopee Acelera lido",
      msg,
      "OK"
    );
  }
}

document.getElementById("file-shopee-acelera")?.addEventListener("change", async e => {
  const statusEl = document.getElementById("status-shopee-acelera");
  await handleShopeeAceleraFiles(e.target.files, statusEl);
  e.target.value = "";
});

document.getElementById("file-detail-acelera")?.addEventListener("change", async e => {
  await handleShopeeAceleraFiles(e.target.files, null);
  e.target.value = "";
});

async function expandM10ZipFiles(rawFiles) {
  const expanded = [];
  for (const f of rawFiles) {
    if (/\.zip$/i.test(f.name) && typeof JSZip !== "undefined") {
      try {
        const zip = await JSZip.loadAsync(f);
        const entries = Object.values(zip.files).filter(z => !z.dir && /\.(csv|xlsx|xls)$/i.test(z.name));
        for (const entry of entries) {
          const blob = await entry.async("blob");
          const baseName = entry.name.split("/").pop() || entry.name;
          expanded.push(new File([blob], baseName, { type: blob.type || "text/csv" }));
        }
      } catch (err) {
        appendLog(`[M10 Entregas] Erro ao descompactar ZIP ${f.name}: ${err.message}`);
      }
    } else {
      expanded.push(f);
    }
  }
  return expanded;
}

async function handleM10EntregasFiles(fileList, statusEl) {
  const rawFiles = Array.from(fileList || []);
  if (!rawFiles.length) return;
  if (statusEl) statusEl.textContent = "Lendo arquivos da M10 Entregas...";

  const files = await expandM10ZipFiles(rawFiles);
  const trackMap = state.upsellerTrackToOrderMap || {};
  const m10ByOrder = {}; // { pedidoId: { freteM10, rastreio } }
  const avulsosList = [];
  let totalM10Rows = 0;
  let matchedByTrack = 0;

  // Mapa rapido de pedidos Shopee/ML existentes na aba ativa
  const shopeeMlOrderSet = new Set();
  state.processedOrders.forEach(o => {
    const mkt = String(o.marketplace || "").toLowerCase();
    if (mkt.includes("shopee") || mkt.includes("mercado livre")) {
      if (o.pedido) shopeeMlOrderSet.add(String(o.pedido).trim());
    }
  });

  for (const file of files) {
    try {
      const wb = await readWorkbook(file);
      const firstSheet = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "", raw: false });
      const headerInfo = findHeaderRow(rows, ["identificador", "total"]);
      if (!headerInfo) continue;

      const h = headerInfo.headers;
      const idxId = colIndexByHeader(h, ["identificador"]);
      const idxDest = colIndexByHeader(h, ["destinatario"]);
      const idxReg = colIndexByHeader(h, ["regiao"]);
      const idxPlat = colIndexByHeader(h, ["plataforma"]);
      const idxData = colIndexByHeader(h, ["entregue", "coletado", "criacao"]);
      const idxTotal = colIndexByHeader(h, ["total", "valor"]);
      if (idxId === -1 || idxTotal === -1) continue;

      for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
        const row = rows[r];
        if (!row) continue;
        const rastreio = String(row[idxId] || "").trim().toUpperCase();
        const totalFrete = parseNumber(row[idxTotal]);
        if (!rastreio || totalFrete <= 0) continue;
        totalM10Rows++;

        const platRaw = idxPlat !== -1 ? String(row[idxPlat] || "").trim() : "";
        const platNorm = platRaw.toLowerCase();
        const isShopeeOrMl = platNorm.includes("shopee") || platNorm.includes("mercado");
        const pedidoId = trackMap[rastreio] || "";

        if (pedidoId && shopeeMlOrderSet.has(pedidoId)) {
          m10ByOrder[pedidoId] = { freteM10: totalFrete, rastreio };
          matchedByTrack++;
        } else if (!isShopeeOrMl || !pedidoId) {
          // Pedido avulso M10 (nao vinculado a Shopee ou Mercado Livre)
          avulsosList.push({
            identificador: rastreio,
            destinatario: idxDest !== -1 ? String(row[idxDest] || "").trim() : "",
            regiao: idxReg !== -1 ? String(row[idxReg] || "").trim() : "",
            plataforma: platRaw || "Avulso",
            data: idxData !== -1 ? String(row[idxData] || "").trim() : "-",
            total: Number(totalFrete.toFixed(2))
          });
        }
      }
    } catch (err) {
      appendLog(`[M10 Entregas] Erro ao ler ${file.name}: ${err.message}`);
    }
  }

  // Salva pedidos avulsos M10 (deduplicados por identificador)
  const avulsoMap = {};
  (state.m10Avulsos || []).forEach(a => { if (a.identificador) avulsoMap[a.identificador] = a; });
  avulsosList.forEach(a => { avulsoMap[a.identificador] = a; });
  state.m10Avulsos = Object.values(avulsoMap);

  let updatedCount = 0;
  let totalFreteDescontado = 0;
  if (!state.m10AppliedMap) state.m10AppliedMap = {};

  state.processedOrders.forEach(o => {
    const pedKey = String(o.pedido || "").trim();
    const info = m10ByOrder[pedKey];
    if (!info) return;

    // Evita descontar duas vezes caso importe o mesmo CSV novamente
    const prev = state.m10AppliedMap[pedKey];
    const baseRec = prev ? Number(prev.originalRecebido || 0) : Number(o.recebido || 0);
    const novoRec = Number((baseRec - info.freteM10).toFixed(2));

    state.m10AppliedMap[pedKey] = {
      originalRecebido: baseRec,
      freteM10: info.freteM10,
      rastreio: info.rastreio
    };

    if (Math.abs((Number(o.recebido) || 0) - novoRec) < 0.009) return;

    o.recebido = novoRec;
    const skuK = String(o.produto || "").trim().toLowerCase();
    const custoUnit = Number(o.custoUnit || 0) || (skuK ? Number(state.costMap[skuK] || 0) : 0);
    o.custoUnit = custoUnit;
    o.lucroBruto = o.recebido - (o.unid * custoUnit);
    o.comissao = o.lucroBruto < 0 ? o.lucroBruto : o.lucroBruto * 0.25;
    o.lucroLiq = o.lucroBruto - o.comissao;
    o.margem = o.preco > 0 ? o.lucroLiq / o.preco : 0;

    queueOrderSaveToSheet(o, { recebido: o.recebido });
    updatedCount++;
    totalFreteDescontado += info.freteM10;
  });

  saveToLocalStorage();
  if (updatedCount > 0 || matchedByTrack > 0) {
    refreshUI();
    if (state.activePlatform) renderPlatformDetail();
  }

  const msg = `${totalM10Rows} entrega(s) M10 lidas • ${matchedByTrack} cruzadas via UpSeller • ${updatedCount} pedido(s) atualizados na planilha (frete total descontado: ${formatBRL(totalFreteDescontado)}).`;
  if (statusEl) statusEl.textContent = msg;
  appendLog(`[M10 Entregas] ${msg}`);
  if (typeof showConfirmPopup === "function") {
    showConfirmPopup(
      updatedCount > 0 ? "M10 Entregas aplicada!" : "M10 Entregas lida",
      Object.keys(trackMap).length === 0
        ? "Suba primeiro a planilha do UpSeller com a coluna 'Nº de Rastreio' (ou a planilha do ML com 'shipping_id') para cruzar os códigos da M10."
        : msg,
      "OK"
    );
  }
}

document.getElementById("file-m10-entregas")?.addEventListener("change", async e => {
  const statusEl = document.getElementById("status-m10-entregas");
  await handleM10EntregasFiles(e.target.files, statusEl);
  e.target.value = "";
});

document.getElementById("file-detail-m10")?.addEventListener("change", async e => {
  await handleM10EntregasFiles(e.target.files, null);
  e.target.value = "";
});

let _detailDeliveryChart = null;
let _summaryDeliveryGroupCharts = [];

const DELIVERY_CHART_PALETTE = [
  "#2563eb", "#f97316", "#16a34a", "#8b5cf6", "#ec4899",
  "#0d9488", "#eab308", "#ef4444", "#6366f1", "#64748b"
];

function getDeliveryChartColor(label) {
  const s = normalizeHeader(label || "");
  if (s.includes("full") || s.includes("fulfill") || s.includes("fufill") || s.includes("fba")) return "#2563eb"; // Azul
  if (s.includes("flex") || s.includes("entregadireta")) return "#16a34a"; // Verde
  if (s.includes("mercadoenvios") || s.includes("agencia") || s.includes("shopee") || s.includes("dba") || s.includes("imile")) return "#f97316"; // Laranja
  return "#9333ea"; // Roxo (Outros)
}

function renderDetailDeliveryChart(orders) {
  const canvas = document.getElementById("chart-detail-delivery");
  if (!canvas || typeof Chart === "undefined") return;
  if (_detailDeliveryChart) {
    _detailDeliveryChart.destroy();
    _detailDeliveryChart = null;
  }
  const counts = {};
  (orders || []).forEach(o => {
    const key = (o.entrega || "(Sem entrega)").trim() || "(Sem entrega)";
    counts[key] = (counts[key] || 0) + 1;
  });
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((a, e) => a + e[1], 0);
  if (!total) return;

  _detailDeliveryChart = new Chart(canvas.getContext("2d"), {
    type: "doughnut",
    data: {
      labels: entries.map(([k, v]) => `${k} (${((v / total) * 100).toFixed(1).replace(".", ",")}%)`),
      datasets: [{
        data: entries.map(e => e[1]),
        backgroundColor: entries.map(([k]) => getDeliveryChartColor(k)),
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "58%",
      plugins: {
        legend: {
          position: "right",
          labels: { boxWidth: 10, font: { size: 11, family: "Montserrat" }, padding: 8 }
        },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.raw} pedido(s) (${((ctx.raw / total) * 100).toFixed(1).replace(".", ",")}%)`
          }
        }
      }
    }
  });
}

function getPlatformFamily(marketplaceName) {
  const s = String(marketplaceName || "").toLowerCase();
  if (s.includes("shopee")) return "Shopee";
  if (s.includes("mercado livre")) return "Mercado Livre";
  if (s.includes("amazon")) return "Amazon";
  if (s.includes("tiktok")) return "TikTok";
  if (s.includes("facebook")) return "Facebook";
  return marketplaceName || "Outros";
}

function renderSummaryDeliveryGroupCharts(orders) {
  const grid = document.getElementById("summary-delivery-charts-grid");
  if (!grid || typeof Chart === "undefined") return;

  _summaryDeliveryGroupCharts.forEach(c => c.destroy());
  _summaryDeliveryGroupCharts = [];

  const families = {};
  (orders || []).forEach(o => {
    const fam = getPlatformFamily(o.marketplace);
    if (!families[fam]) families[fam] = {};
    const ent = (o.entrega || "(Sem entrega)").trim() || "(Sem entrega)";
    families[fam][ent] = (families[fam][ent] || 0) + 1;
  });

  const orderPref = ["Shopee", "Mercado Livre", "Amazon", "TikTok", "Facebook"];
  const famKeys = Object.keys(families).sort((a, b) => {
    const ia = orderPref.indexOf(a);
    const ib = orderPref.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  if (!famKeys.length) {
    grid.innerHTML = `<div class="muted">Sem pedidos carregados para exibir gráficos de entrega.</div>`;
    return;
  }

  grid.innerHTML = famKeys.map((fam, idx) => {
    const totalFam = Object.values(families[fam]).reduce((a, v) => a + v, 0);
    return `<div class="chart-card">
      <h3>${fam} — Entregas (${totalFam} pedidos)</h3>
      <div class="chart-wrap" style="height:210px"><canvas id="chart-fam-del-${idx}"></canvas></div>
    </div>`;
  }).join("");

  famKeys.forEach((fam, idx) => {
    const canvas = document.getElementById(`chart-fam-del-${idx}`);
    if (!canvas) return;
    const entries = Object.entries(families[fam]).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((a, e) => a + e[1], 0);
    const chart = new Chart(canvas.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: entries.map(([k, v]) => `${k} (${((v / total) * 100).toFixed(1).replace(".", ",")}%)`),
        datasets: [{
          data: entries.map(e => e[1]),
          backgroundColor: entries.map(([k]) => getDeliveryChartColor(k)),
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "55%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 10, font: { size: 11, family: "Montserrat" }, padding: 8 }
          },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.raw} pedido(s) (${((ctx.raw / total) * 100).toFixed(1).replace(".", ",")}%)`
            }
          }
        }
      }
    });
    _summaryDeliveryGroupCharts.push(chart);
  });
}

// =========================================================
// INICIALIZACAO FINAL (apos todas as constantes e listeners)
// =========================================================
const savedTheme = localStorage.getItem("jbc_theme_color");
if (savedTheme) applyThemeColor(savedTheme, false);
function renderPricingThermometer(orders) {
  const el = document.getElementById("overview-pricing-thermometer");
  if (!el) return;

  const rates = computeGlobalRates(orders || []);
  const fat = Number(rates.fatEfetivado || 0);
  const imposto = Number(rates.imposto || 0);
  const entLocal = Number(rates.entregaLocal || 0);
  const retFab = Number(rates.retiradaFabrica || 0);
  const juros = Number(rates.jurosTotal || 0);
  const totalReal = imposto + entLocal + retFab + juros;

  const TARGET_RATE = 0.04; // 4% padrao de precificacao
  const reserva4 = fat * TARGET_RATE;
  const saldo = reserva4 - totalReal; // > 0 = Folga | < 0 = Tirou da margem
  const taxaRealPct = fat > 0 ? (totalReal / fat) : 0;
  const diffPct = TARGET_RATE - taxaRealPct;

  const pctOfFat = v => fat > 0 ? ((v / fat) * 100).toFixed(2).replace(".", ",") + "%" : "0,00%";

  // Detecta se o mes ainda esta em andamento (com base na data atual ou ultimo dia do checklist)
  const now = new Date();
  const activeM = state.activeMonth || "Dez26";
  const monthIdxMap = { Jan: 0, Fev: 1, Mar: 2, Abr: 3, Mai: 4, Jun: 5, Jul: 6, Ago: 7, Set: 8, Out: 9, Nov: 10, Dez: 11, Dez26: 11 };
  const mIdx = monthIdxMap[activeM] !== undefined ? monthIdxMap[activeM] : now.getMonth();
  const yearNum = activeM === "Dez26" ? 2026 : now.getFullYear();
  const daysInMonth = new Date(yearNum, mIdx + 1, 0).getDate();
  const isCurrentMonth = (now.getFullYear() === yearNum && now.getMonth() === mIdx && now.getDate() < daysInMonth);

  // Tenta detectar ultimo dia importado no checklist para maior precisao
  let dayRef = isCurrentMonth ? now.getDate() : daysInMonth;
  if (isCurrentMonth && state.importChecklist && state.importChecklist[activeM]) {
    let maxDay = 0;
    Object.values(state.importChecklist[activeM]).forEach(entry => {
      const candidates = [entry?.sales?.maxDate, entry?.maxDate].filter(Boolean);
      candidates.forEach(dStr => {
        const m = String(dStr).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
        if (m && parseInt(m[2], 10) - 1 === mIdx) {
          const d = parseInt(m[1], 10);
          if (d > maxDay && d <= daysInMonth) maxDay = d;
        }
      });
    });
    if (maxDay >= 1 && maxDay < daysInMonth) dayRef = maxDay;
  }

  let projHtml = "";
  if (isCurrentMonth && dayRef >= 1 && dayRef < daysInMonth && fat > 0) {
    const fator = daysInMonth / dayRef;
    const fatProj = fat * fator;
    const fatProjMin = fatProj * 0.90; // margem de erro -10%
    const fatProjMax = fatProj * 1.10; // margem de erro +10%
    // Imposto fixo + Logistica e Juros projetados proporcionalmente
    const custoProj = imposto + (entLocal + retFab + juros) * fator;
    const taxaProj = custoProj / fatProj;
    const taxaProjPess = custoProj / fatProjMin;
    const taxaProjOtim = custoProj / fatProjMax;
    const saldoProj = (fatProj * TARGET_RATE) - custoProj;
    const saldoColor = saldoProj >= 0 ? "#16a34a" : "#dc2626";
    projHtml = `
      <div style="margin-top:14px;padding:14px 16px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1">
        <div style="font-size:15px;font-weight:800;color:#0f172a;margin-bottom:10px">
          📈 Estimativa de Fechamento do Mês <span style="font-size:12.5px;font-weight:500;color:#64748b">(base: dia ${dayRef} de ${daysInMonth} · margem de erro ±10%)</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px">
            <div class="muted" style="font-size:12px">Faturamento Projetado</div>
            <div style="font-size:19px;font-weight:800;color:#0f172a">${formatBRL(fatProj)}</div>
            <div class="muted" style="font-size:11.5px">${formatBRL(fatProjMin)} a ${formatBRL(fatProjMax)}</div>
          </div>
          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px">
            <div class="muted" style="font-size:12px">Taxa Projetada</div>
            <div style="font-size:19px;font-weight:800;color:#2563eb">${(taxaProj * 100).toFixed(2).replace(".", ",")}%</div>
            <div class="muted" style="font-size:11.5px">${(taxaProjOtim * 100).toFixed(2).replace(".", ",")}% a ${(taxaProjPess * 100).toFixed(2).replace(".", ",")}%</div>
          </div>
          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:10px 14px">
            <div class="muted" style="font-size:12px">Resultado Estimado vs 4%</div>
            <div style="font-size:19px;font-weight:800;color:${saldoColor}">${saldoProj >= 0 ? "Folga de +" : "Déficit de "}${formatBRL(saldoProj)}</div>
            <div class="muted" style="font-size:11.5px">${saldoProj >= 0 ? "Dentro da meta de 4%" : "Acima da meta de 4%"}</div>
          </div>
        </div>
      </div>
    `;
  }

  const isFolga = saldo >= 0;
  const badgeBg = isFolga ? "#dcfce7" : "#fee2e2";
  const badgeColor = isFolga ? "#15803d" : "#b91c1c";
  const statusTitle = isFolga
    ? `Folga na Margem (+${formatBRL(saldo)})`
    : `Tirou da Margem (${formatBRL(saldo)})`;
  const statusDesc = isFolga
    ? `Os 4% cobriram todos os custos extras e ainda sobrou ${(diffPct * 100).toFixed(2).replace(".", ",")}% (${formatBRL(saldo)}).`
    : `Os 4% não foram suficientes: faltou ${formatBRL(Math.abs(saldo))} (${(Math.abs(diffPct) * 100).toFixed(2).replace(".", ",")}% acima dos 4%).`;

  el.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
      <div>
        <h3 style="margin:0;font-size:16px">Termômetro da Taxa de Precificação (Meta: 4,00%)</h3>
        <span class="muted" style="font-size:12px">Composição dos custos extras sobre o Faturamento Efetivado (${formatBRL(fat)} — sem Facebook/cancelados)</span>
      </div>
      <div style="padding:6px 12px;border-radius:999px;background:${badgeBg};color:${badgeColor};font-weight:800;font-size:13px">
        ${isFolga ? "✓" : "⚠"} ${statusTitle}
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:10px">
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px">
        <div class="muted" style="font-size:11.5px">Imposto (teto R$ 4.000 nos pedidos)</div>
        <input type="text" id="input-thermometer-imposto" class="inline-edit num-input" value="${formatBRL(imposto)}" style="font-size:16px;font-weight:800;width:100%;padding:2px 4px;margin:2px 0;text-align:left" title="Clique para editar o imposto do mês (até R$ 4.000 rateado nos pedidos; excedente assumido pela empresa)" />
        <div style="font-size:11.5px;font-weight:700;color:#475569">${pctOfFat(rates.impostoRateio)} nos pedidos${rates.impostoExcedenteEmpresa > 0 ? ` · <span class="num-neg">+${formatBRL(rates.impostoExcedenteEmpresa)} empresa</span>` : ""}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px">
        <div class="muted" style="font-size:11.5px">Entrega Local</div>
        <div style="font-size:16px;font-weight:800">${formatBRL(entLocal)}</div>
        <div style="font-size:12px;font-weight:700;color:#475569">${pctOfFat(entLocal)}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px">
        <div class="muted" style="font-size:11.5px">Retirada Fábrica</div>
        <div style="font-size:16px;font-weight:800">${formatBRL(retFab)}</div>
        <div style="font-size:12px;font-weight:700;color:#475569">${pctOfFat(retFab)}</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px">
        <div class="muted" style="font-size:11.5px">Juros / Antecip. / Cartão</div>
        <div style="font-size:16px;font-weight:800">${formatBRL(juros)}</div>
        <div style="font-size:12px;font-weight:700;color:#475569">${pctOfFat(juros)}</div>
      </div>
      <div style="background:#0f172a;color:#fff;border-radius:8px;padding:10px 12px">
        <div style="font-size:11.5px;color:#cbd5e1">Total Custos Extras</div>
        <div style="font-size:16px;font-weight:800">${formatBRL(totalReal)}</div>
        <div style="font-size:12px;font-weight:700;color:#93c5fd">${(taxaRealPct * 100).toFixed(2).replace(".", ",")}% vs 4,00%</div>
      </div>
      <div style="background:${badgeBg};border:1px solid ${badgeColor}33;border-radius:8px;padding:10px 12px">
        <div style="font-size:11.5px;color:${badgeColor};font-weight:700">Reserva 4% (${formatBRL(reserva4)})</div>
        <div style="font-size:16px;font-weight:800;color:${badgeColor}">${saldo >= 0 ? "+" : ""}${formatBRL(saldo)}</div>
        <div style="font-size:11.5px;color:${badgeColor}">${isFolga ? "Folga no caixa" : "Tirou da margem"}</div>
      </div>
    </div>
    <div class="muted" style="font-size:12px">${statusDesc}</div>
    ${projHtml}
  `;
}

let _lastAbcSkuList = [];
function renderOverviewAbcCurve(skuList) {
  if (Array.isArray(skuList)) _lastAbcSkuList = skuList;
  const kpisEl = document.getElementById("overview-abc-kpis");
  const tbody = document.getElementById("overview-abc-tbody");
  if (!kpisEl || !tbody) return;

  const list = (_lastAbcSkuList || []).slice().sort((a, b) => b.lucro - a.lucro);
  if (!list.length) {
    kpisEl.innerHTML = "";
    tbody.innerHTML = `<tr><td colspan="9" class="muted" style="text-align:center;padding:18px">Carregue ou sincronize os pedidos para visualizar a Curva ABC.</td></tr>`;
    return;
  }

  const totalPosProfit = list.reduce((s, x) => s + (x.lucro > 0 ? x.lucro : 0), 0);
  let acc = 0;
  const classified = list.map((item, idx) => {
    const share = (totalPosProfit > 0 && item.lucro > 0) ? (item.lucro / totalPosProfit) : 0;
    const prevAcc = acc;
    acc += share;
    let cls = "C";
    if (item.lucro > 0) {
      if (prevAcc < 0.80) cls = "A";
      else if (prevAcc < 0.95) cls = "B";
      else cls = "C";
    }
    return { ...item, rank: idx + 1, share, acc: item.lucro > 0 ? Math.min(1, acc) : 1, cls };
  });

  const stats = {
    A: { count: 0, lucro: 0, fat: 0, color: "#16a34a", bg: "#dcfce7", label: "Classe A (até 80% do lucro)" },
    B: { count: 0, lucro: 0, fat: 0, color: "#ca8a04", bg: "#fef9c3", label: "Classe B (80% a 95%)" },
    C: { count: 0, lucro: 0, fat: 0, color: "#dc2626", bg: "#fee2e2", label: "Classe C (95%+ / prejuízo)" }
  };
  classified.forEach(x => {
    stats[x.cls].count++;
    stats[x.cls].lucro += x.lucro;
    stats[x.cls].fat += x.fat;
  });

  kpisEl.innerHTML = ["A", "B", "C"].map(k => {
    const st = stats[k];
    const pctProfit = totalPosProfit > 0 ? (st.lucro / totalPosProfit) * 100 : 0;
    return `
      <div style="border:1px solid #e2e8f0;border-left:4px solid ${st.color};border-radius:10px;padding:10px 12px;background:#fff">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <span style="font-size:12px;font-weight:700;color:${st.color}">${st.label}</span>
          <span style="background:${st.bg};color:${st.color};font-weight:800;font-size:11px;padding:2px 8px;border-radius:999px">${st.count} SKUs</span>
        </div>
        <div style="font-size:18px;font-weight:800;color:${st.lucro < 0 ? "#dc2626" : "#0f172a"}">${formatBRL(st.lucro)}</div>
        <div class="muted" style="font-size:11.5px">Fat.: ${formatBRL(st.fat)} · ${pctProfit.toFixed(1).replace(".", ",")}% do lucro positivo</div>
      </div>
    `;
  }).join("");

  const clsFilter = (document.getElementById("abc-class-filter")?.value || "").trim();
  const q = (document.getElementById("abc-search")?.value || "").trim().toLowerCase();
  const filtered = classified.filter(x => {
    if (clsFilter && x.cls !== clsFilter) return false;
    if (q && !String(x.sku || "").toLowerCase().includes(q)) return false;
    return true;
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="muted" style="text-align:center;padding:16px">Nenhum produto encontrado para o filtro selecionado.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(x => {
    const st = stats[x.cls];
    const accPct = (x.acc * 100).toFixed(1).replace(".", ",");
    const sharePct = (x.share * 100).toFixed(1).replace(".", ",");
    return `
      <tr>
        <td class="muted">${x.rank}</td>
        <td><span style="display:inline-block;min-width:26px;text-align:center;font-weight:800;font-size:12px;padding:2px 8px;border-radius:999px;background:${st.bg};color:${st.color}">${x.cls}</span></td>
        <td><strong>${x.sku}</strong></td>
        <td>${x.qtd}</td>
        <td>${formatBRL(x.fat)}</td>
        <td class="${x.lucro < 0 ? "num-neg" : ""}"><strong>${formatBRL(x.lucro)}</strong></td>
        <td><span class="margin-badge ${getMarginColorClass(x.margem)}">${formatPct(x.margem)}</span></td>
        <td>${x.lucro > 0 ? sharePct + "%" : "—"}</td>
        <td>
          <div style="display:flex;align-items:center;gap:6px">
            <div style="flex:1;height:7px;background:#e2e8f0;border-radius:999px;overflow:hidden">
              <div style="width:${Math.min(100, x.acc * 100)}%;height:100%;background:${st.color}"></div>
            </div>
            <span style="font-size:11.5px;min-width:42px;text-align:right">${x.lucro > 0 ? accPct + "%" : "—"}</span>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

["abc-class-filter", "abc-search"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener(el.type === "text" ? "input" : "change", () => renderOverviewAbcCurve());
});

// Destaque de linha ao clicar dentro da tabela de pedidos da plataforma
document.getElementById("detail-orders-tbody")?.addEventListener("click", e => {
  const tr = e.target.closest("tr");
  if (!tr) return;
  document.querySelectorAll("#detail-orders-tbody tr.row-selected").forEach(r => {
    if (r !== tr) r.classList.remove("row-selected");
  });
  tr.classList.add("row-selected");
});

document.addEventListener("click", e => {
  if (!e.target.closest("#detail-orders-tbody")) {
    document.querySelectorAll("#detail-orders-tbody tr.row-selected").forEach(r => r.classList.remove("row-selected"));
  }
});

// Selecao de linha na tabela Resumo Mensal (clique no valor + setas + Enter + clique fora)
document.getElementById("table-resumo-mensal")?.addEventListener("click", e => {
  if (e.target.closest("[data-expense-detail]")) return;
  const tr = e.target.closest("tbody tr:not(.exec-subhead):not(.exec-highlight)");
  if (!tr) return;
  const wasSelected = tr.classList.contains("row-selected");
  document.querySelectorAll("#table-resumo-mensal tbody tr.row-selected").forEach(r => r.classList.remove("row-selected"));
  if (!wasSelected) tr.classList.add("row-selected");
});

document.addEventListener("click", e => {
  if (!e.target.closest("#table-resumo-mensal")) {
    document.querySelectorAll("#table-resumo-mensal tbody tr.row-selected").forEach(r => r.classList.remove("row-selected"));
  }
});

document.addEventListener("keydown", e => {
  const ov = document.getElementById("tab-overview");
  if (!ov || !ov.classList.contains("active")) return;
  const selected = document.querySelector("#table-resumo-mensal tbody tr.row-selected");
  if (!selected) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const rows = Array.from(document.querySelectorAll("#table-resumo-mensal tbody tr:not(.exec-subhead):not(.exec-highlight)"));
    const idx = rows.indexOf(selected);
    const nextIdx = e.key === "ArrowDown" ? Math.min(rows.length - 1, idx + 1) : Math.max(0, idx - 1);
    if (rows[nextIdx]) {
      selected.classList.remove("row-selected");
      rows[nextIdx].classList.add("row-selected");
      rows[nextIdx].scrollIntoView({ block: "nearest" });
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    const btn = selected.querySelector("[data-expense-detail]");
    if (btn) btn.click();
  } else if (e.key === "Escape") {
    selected.classList.remove("row-selected");
  }
});

// Selecao de linha na tabela Marketplaces (clique nos numeros + setas + Enter + clique fora)
document.getElementById("marketplaces-tbody")?.addEventListener("click", e => {
  if (e.target.closest("[data-open-platform]")) return;
  const tr = e.target.closest("tr[data-row-platform]");
  if (!tr) return;
  const wasSelected = tr.classList.contains("row-selected");
  document.querySelectorAll("#marketplaces-tbody tr.row-selected").forEach(r => r.classList.remove("row-selected"));
  if (!wasSelected) tr.classList.add("row-selected");
});

document.addEventListener("click", e => {
  if (!e.target.closest("#marketplaces-table")) {
    document.querySelectorAll("#marketplaces-tbody tr.row-selected").forEach(r => r.classList.remove("row-selected"));
  }
});

document.addEventListener("keydown", e => {
  // Dentro da plataforma: Esc, Backspace ou Alt+Seta Esquerda volta para Marketplaces; Seta Esquerda/Direita troca de plataforma
  const detailTab = document.getElementById("tab-platform-detail");
  if (detailTab && detailTab.classList.contains("active")) {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    const isTyping = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
    if (e.key === "Escape" || (e.altKey && e.key === "ArrowLeft") || (!isTyping && e.key === "Backspace")) {
      e.preventDefault();
      document.getElementById("btn-back-marketplaces")?.click();
      return;
    }
    if (!isTyping && !e.altKey && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      e.preventDefault();
      const plats = (state.platforms || []).map(p => p.name);
      const curIdx = plats.indexOf(state.activePlatform);
      if (plats.length > 1 && curIdx !== -1) {
        const nextIdx = e.key === "ArrowRight"
          ? (curIdx + 1) % plats.length
          : (curIdx - 1 + plats.length) % plats.length;
        openPlatformDetail(plats[nextIdx]);
      }
      return;
    }
  }

  const dash = document.getElementById("tab-dashboard");
  if (!dash || !dash.classList.contains("active")) return;
  const selected = document.querySelector("#marketplaces-tbody tr.row-selected");
  if (!selected) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const rows = Array.from(document.querySelectorAll("#marketplaces-tbody tr[data-row-platform]"));
    const idx = rows.indexOf(selected);
    const nextIdx = e.key === "ArrowDown" ? Math.min(rows.length - 1, idx + 1) : Math.max(0, idx - 1);
    if (rows[nextIdx]) {
      selected.classList.remove("row-selected");
      rows[nextIdx].classList.add("row-selected");
      rows[nextIdx].scrollIntoView({ block: "nearest" });
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    const plat = selected.dataset.rowPlatform;
    if (plat && typeof openPlatformDetail === "function") openPlatformDetail(plat);
  } else if (e.key === "Escape") {
    selected.classList.remove("row-selected");
  }
});

// Clique nos cards de KPI de Devolucoes para filtrar por status
document.getElementById("returns-kpi-grid")?.addEventListener("click", e => {
  const card = e.target.closest("[data-ret-status]");
  if (!card) return;
  const st = card.dataset.retStatus || "";
  const sel = document.getElementById("filter-return-status");
  if (sel) {
    sel.value = (st && sel.value === st) ? "" : st;
    sel.dispatchEvent(new Event("change"));
  }
});

// =========================================================
// RESUMO GERAL: BLOCOS KPI ARRASTAVEIS + PAINEL DESTAQUE INLINE
// =========================================================
const DEFAULT_OVERVIEW_BLOCKS = [
  "faturamento", "recebido", "lucro_bruto", "lucro_bruto_real", "lucro_liq_final", "margem_liq_final",
  "ticket_medio", "unidades", "taxa_extra",
  "desp_fixa", "desp_pontual", "ret_fabrica", "entrega_local", "m10_avulso",
  "trafego", "prejuizo", "juros", "devol_mes_ant", "cancelamento", "lucro_negativo", "disputa_ganha"
];
let _overviewActiveSpotlight = null;
let _overviewDragBlockKey = null;
let _lastOverviewBlocksCtx = null;

function getOverviewBlockPrefs() {
  let order = [...DEFAULT_OVERVIEW_BLOCKS];
  let hidden = [];
  try {
    const savedOrder = JSON.parse(localStorage.getItem("jbc_ov_blocks_order_v1") || "null");
    if (Array.isArray(savedOrder) && savedOrder.length) {
      order = savedOrder.filter(k => DEFAULT_OVERVIEW_BLOCKS.includes(k));
      DEFAULT_OVERVIEW_BLOCKS.forEach(k => { if (!order.includes(k)) order.push(k); });
    }
    const savedHidden = JSON.parse(localStorage.getItem("jbc_ov_blocks_hidden_v1") || "[]");
    if (Array.isArray(savedHidden)) hidden = savedHidden;
  } catch (_) {}
  return { order, hidden };
}

function getManualPlatMap(storagePrefix) {
  const m = state.activeMonth || "Dez26";
  try { return JSON.parse(localStorage.getItem(`${storagePrefix}_${m}`) || "{}"); } catch { return {}; }
}

function saveManualPlatMap(storagePrefix, mapObj) {
  const m = state.activeMonth || "Dez26";
  try { localStorage.setItem(`${storagePrefix}_${m}`, JSON.stringify(mapObj || {})); } catch (_) {}
}

function renderOverviewKpiBlocksAndSpotlight(summaryRows, orders) {
  const kpisEl = document.getElementById("overview-kpis");
  const spotEl = document.getElementById("overview-spotlight-panel");
  if (!kpisEl || !spotEl) return;

  let totalFat = 0, totalRec = 0, totalLucroB = 0, totalLucroMkt = 0, totalQtd = 0;
  (summaryRows || []).forEach(r => {
    totalFat += r.faturamento;
    totalRec += r.recebido;
    totalLucroB += r.lucroBruto;
    totalLucroMkt += r.lucroLiq;
    totalQtd += r.qtd;
  });

  const ticketMedio = totalQtd > 0 ? totalFat / totalQtd : 0;
  const lossOrders = (orders || []).filter(o => o.lucroBruto < 0 || o.lucroLiq < 0);
  const rates = computeGlobalRates(orders || []);
  const extraPricingTotal = (rates.imposto || 0) + (rates.entregaLocal || 0) + (rates.retiradaFabrica || 0) + (rates.jurosTotal || 0);
  const taxaExtraPct = rates.fatEfetivado > 0 ? (extraPricingTotal / rates.fatEfetivado) : 0;

  // Dados da aba Note
  const notesList = (state.noteData && Array.isArray(state.noteData.notes)) ? state.noteData.notes : [];
  const hasNotes = notesList.length > 0;
  const isNoteJuros = n => {
    const nm = normalizeHeader(n.marcador || "");
    const nd = normalizeHeader(n.descricao || "");
    return nm.includes("juros") || (nm.includes("prejuizo") && (nd.includes("juros") || nd.includes("antecipacao") || nd.includes("cartao")));
  };
  let noteEntLocal = 0, noteDespPont = 0, notePrej = 0, noteDespFixa = 0, noteRetFab = 0, noteJuros = 0;
  notesList.forEach(n => {
    const nm = normalizeHeader(n.marcador || "");
    const v = Number(n.valor) || 0;
    if (nm.includes("entregalocal")) noteEntLocal += v;
    else if (nm.includes("gastopontual") || nm.includes("despesapontual") || nm.includes("uber")) noteDespPont += v;
    else if (isNoteJuros(n)) noteJuros += v;
    else if (nm.includes("prejuizo")) notePrej += v;
    else if (nm.includes("despesafixa") || nm.includes("gastofixo") || nm.includes("imposto")) noteDespFixa += v;
    else if (nm.includes("retiradafabrica")) noteRetFab += v;
  });

  const despFixa = hasNotes && noteDespFixa > 0 ? noteDespFixa : DEFAULT_DESPESAS_FIXAS.reduce((a, b) => a + b.valor, 0);
  const despPontual = hasNotes ? noteDespPont : 0;
  const retFabrica = hasNotes ? noteRetFab : 0;
  const entregaLocal = hasNotes ? noteEntLocal : 0;
  const juros = hasNotes ? noteJuros : 0;
  const m10AvulsoTotal = (state.m10Avulsos || []).reduce((a, x) => a + (Number(x.total) || 0), 0);

  // Trafego Investido e Prejuizo editaveis por plataforma
  const trafegoMap = getManualPlatMap("jbc_ov_trafego_v1");
  const prejuizoPlatMap = getManualPlatMap("jbc_ov_prejuizo_v1");
  const trafegoTotal = Object.values(trafegoMap).reduce((a, v) => a + (Number(v) || 0), 0);
  const prejuizoPlatTotal = Object.values(prejuizoPlatMap).reduce((a, v) => a + (Number(v) || 0), 0);
  const prejuizoTotal = (hasNotes ? notePrej : 0) + prejuizoPlatTotal;

  const negReturns = Object.values(state.returnsMap || {})
    .map(ret => {
      const ord = (orders || []).find(o => o.pedido === ret.pedido);
      const val = (Number(ret.valorFinal) < 0) ? Number(ret.valorFinal) : (ord && ord.recebido < 0 ? ord.recebido : 0);
      return { data: ret.pedido, desc: `${ret.sku || (ord ? ord.produto : "-")} (${ret.status || "Devolução"})`, plat: ret.plataforma || (ord ? ord.marketplace : "-"), valor: val };
    })
    .filter(x => x.valor < 0);
  const cancelamento = negReturns.reduce((a, x) => a + x.valor, 0);
  const lucroNegativo = lossOrders.reduce((a, o) => a + (Number(o.lucroLiq) || 0), 0);
  const disputaReturns = Object.values(state.returnsMap || {})
    .filter(ret => getReturnBadgeInfo(ret.status).key === "disputa")
    .map(ret => {
      const ord = (orders || []).find(o => o.pedido === ret.pedido);
      const sale = state.salesMap ? state.salesMap[ret.pedido] : null;
      const val = (ret.valorPlanilha !== undefined && ret.valorPlanilha !== null && ret.valorPlanilha !== "" && Number(ret.valorPlanilha) !== 0)
        ? Number(ret.valorPlanilha)
        : (ord ? Number(ord.recebido || 0) : (sale ? Number(sale.liqMkt || 0) : 0));
      return { data: ret.pedido, desc: `${ret.sku || (ord ? ord.produto : "-")} (Disputa Aprovada)`, plat: ret.plataforma || (ord ? ord.marketplace : "-"), valor: val };
    });
  const disputaGanha = disputaReturns.reduce((a, x) => a + (Number(x.valor) || 0), 0);

  // Lucro Bruto Real total (Lucro Bruto - Imposto - Logistica - Juros)
  const totalLucroBrReal = (summaryRows || []).reduce((a, r) => a + (Number(r.comissao || 0) + Number(r.lucroLiq || 0)), 0);

  const orderIdSet = new Set((orders || []).map(o => o.pedido));
  const prevMonthReturns = Object.values(state.returnsMap || {})
    .filter(ret => !orderIdSet.has(ret.pedido) && getReturnBadgeInfo(ret.status).key !== "cancelada")
    .map(ret => {
      const sale = state.salesMap ? state.salesMap[ret.pedido] : null;
      const val = (ret.valorPlanilha !== undefined && ret.valorPlanilha !== null && ret.valorPlanilha !== "")
        ? Number(ret.valorPlanilha)
        : (sale ? Number(sale.liqMkt || 0) : 0);
      return { data: ret.pedido, desc: `${ret.sku || (sale ? sale.sku : "-")} (${ret.status || "Devolução"})`, plat: ret.plataforma || (sale ? sale.loja : "-"), valor: val };
    });
  const devolMesAntTotal = prevMonthReturns.reduce((a, x) => a + (Number(x.valor) || 0), 0);
  const devolMesAntImpacto = devolMesAntTotal < 0 ? Math.abs(devolMesAntTotal) : devolMesAntTotal;

  const totalDespesas = despFixa + despPontual + retFabrica + entregaLocal + prejuizoTotal + juros + m10AvulsoTotal + trafegoTotal + devolMesAntImpacto;
  const lucroLiqFinal = totalLucroMkt - totalDespesas + disputaGanha;
  const margemLiqFinal = totalFat > 0 ? lucroLiqFinal / totalFat : 0;

  const blockDefs = {
    faturamento: { label: "Faturamento Total", valHtml: formatBRL(totalFat), valRaw: totalFat, clickable: true },
    recebido: { label: "Recebido Total", valHtml: formatBRL(totalRec), valRaw: totalRec, clickable: true },
    lucro_bruto: { label: "Lucro Bruto", valHtml: formatBRL(totalLucroB), valRaw: totalLucroB, clickable: true },
    lucro_bruto_real: { label: "Lucro Bruto Real", valHtml: `<span class="${totalLucroBrReal < 0 ? "num-neg" : ""}">${formatBRL(totalLucroBrReal)}</span>`, valRaw: totalLucroBrReal, clickable: true },
    lucro_liq_final: { label: "Lucro Líquido Final", valHtml: `<span class="${lucroLiqFinal < 0 ? "num-neg" : ""}">${formatBRL(lucroLiqFinal)}</span>`, valRaw: lucroLiqFinal, clickable: true },
    margem_liq_final: { label: "Margem Líquida", valHtml: `<span class="margin-badge ${getMarginColorClass(margemLiqFinal)}">${formatPct(margemLiqFinal)}</span>`, valRaw: margemLiqFinal, clickable: true },
    ticket_medio: { label: "Ticket Médio", valHtml: formatBRL(ticketMedio), valRaw: ticketMedio, clickable: true },
    unidades: { label: "Unidades / Prejuízos", valHtml: `${totalQtd} <span style="font-size:13px" class="${lossOrders.length > 0 ? "num-neg" : "muted"}">(${lossOrders.length} prej.)</span>`, valRaw: totalQtd, clickable: false },
    taxa_extra: { label: "Taxa Extra Precificação", valHtml: `<span style="color:#60a5fa">${formatPct(taxaExtraPct)}</span>`, valRaw: taxaExtraPct, clickable: true },
    desp_fixa: { label: "Despesa Fixa", valHtml: formatBRL(despFixa), valRaw: despFixa, clickable: true },
    desp_pontual: { label: "Despesa Pontual", valHtml: formatBRL(despPontual), valRaw: despPontual, clickable: true },
    ret_fabrica: { label: "Retirada Fábrica", valHtml: formatBRL(retFabrica), valRaw: retFabrica, clickable: true },
    entrega_local: { label: "Entrega Local", valHtml: formatBRL(entregaLocal), valRaw: entregaLocal, clickable: true },
    m10_avulso: { label: "Pedidos Avulso M10", valHtml: formatBRL(m10AvulsoTotal), valRaw: m10AvulsoTotal, clickable: true },
    trafego: { label: "Tráfego Investido", valHtml: formatBRL(trafegoTotal), valRaw: trafegoTotal, clickable: true, editable: true },
    prejuizo: { label: "Prejuízo", valHtml: formatBRL(prejuizoTotal), valRaw: prejuizoTotal, clickable: true, editable: true },
    juros: { label: "Juros", valHtml: formatBRL(juros), valRaw: juros, clickable: true },
    devol_mes_ant: { label: "Devoluções Mês Anterior", valHtml: `<span class="${devolMesAntTotal < 0 ? "num-neg" : ""}">${formatBRL(devolMesAntTotal)}</span>`, valRaw: devolMesAntTotal, clickable: true },
    cancelamento: { label: "Cancelamento", valHtml: `<span class="${cancelamento < 0 ? "num-neg" : ""}">${formatBRL(cancelamento)}</span>`, valRaw: cancelamento, clickable: true },
    lucro_negativo: { label: "Lucro Negativo", valHtml: `<span class="${lucroNegativo < 0 ? "num-neg" : ""}">${formatBRL(lucroNegativo)}</span>`, valRaw: lucroNegativo, clickable: true },
    disputa_ganha: { label: "Disputa Ganha", valHtml: formatBRL(disputaGanha), valRaw: disputaGanha, clickable: true }
  };

  _lastOverviewBlocksCtx = { summaryRows, orders, blockDefs, notesList, isNoteJuros, negReturns, prevMonthReturns, disputaReturns, lossOrders, trafegoMap, prejuizoPlatMap, lucroLiqFinal, margemLiqFinal, totalFat, totalQtd, ticketMedio, rates, extraPricingTotal, taxaExtraPct };

  const prefs = getOverviewBlockPrefs();
  const hiddenSet = new Set(prefs.hidden);
  const visibleKeys = prefs.order.filter(k => blockDefs[k] && !hiddenSet.has(k));

  kpisEl.innerHTML = visibleKeys.map(k => {
    const b = blockDefs[k];
    const isActive = _overviewActiveSpotlight === k;
    return `
      <div class="kpi-card${isActive ? " kpi-card-active" : ""}" draggable="true" data-ov-block="${k}"
        style="cursor:${b.clickable ? "pointer" : "grab"};${isActive ? "outline:2px solid #60a5fa;transform:translateY(-2px)" : ""}"
        title="${b.clickable ? "Clique para detalhar / editar · Arraste para reordenar" : "Arraste para reordenar"}">
        <div class="kpi-label">${b.label}</div>
        <div class="kpi-value">${b.valHtml}</div>
      </div>
    `;
  }).join("");

  // Menu de exibir/ocultar blocos
  const menu = document.getElementById("overview-blocks-menu");
  if (menu) {
    menu.innerHTML = `
      <div class="col-picker-title">Exibir / Ocultar Blocos</div>
      <div class="col-picker-list">
        ${prefs.order.map(k => {
          const b = blockDefs[k];
          if (!b) return "";
          return `<label><input type="checkbox" data-ov-toggle-block="${k}" ${!hiddenSet.has(k) ? "checked" : ""} /> <span>${b.label}</span></label>`;
        }).join("")}
      </div>
      <div style="display:flex;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid #e2e8f0">
        <button type="button" id="btn-ov-blocks-all" class="btn btn-secondary btn-sm" style="flex:1">Mostrar Todos</button>
      </div>
    `;
  }

  renderOverviewSpotlightPanel();
}

let _spotChartPie = null;
let _spotChartBar = null;

function renderOverviewSpotlightPanel() {
  const spotEl = document.getElementById("overview-spotlight-panel");
  if (!spotEl || !_lastOverviewBlocksCtx) return;
  const ctx = _lastOverviewBlocksCtx;
  const key = _overviewActiveSpotlight;

  if (_spotChartPie) { _spotChartPie.destroy(); _spotChartPie = null; }
  if (_spotChartBar) { _spotChartBar.destroy(); _spotChartBar = null; }

  if (!key || key === "lucro_liq_final" || key === "margem_liq_final" || !ctx.blockDefs[key]) {
    // Padrao: Lucro Liquido + Margem abaixo (mesmo tamanho 32px) a esquerda, e os 2 graficos a direita (altura fixa 310px)
    const isNeg = ctx.lucroLiqFinal < 0;
    spotEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:stretch">
        <div class="kpi-card" style="flex:0 0 280px;height:310px;display:flex;flex-direction:column;justify-content:flex-start;gap:22px;padding:24px">
          <div>
            <div class="kpi-label" style="font-size:15px;margin-bottom:6px">Lucro Líquido Final</div>
            <div class="${isNeg ? "num-neg" : ""}" style="font-size:32px;font-weight:800;line-height:1.1">${formatBRL(ctx.lucroLiqFinal)}</div>
          </div>
          <div style="border-top:1px solid #33415533;padding-top:16px">
            <div class="kpi-label" style="font-size:15px;margin-bottom:6px">Margem Líquida</div>
            <div style="font-size:32px;font-weight:800;line-height:1.1"><span class="margin-badge ${getMarginColorClass(ctx.margemLiqFinal)}" style="font-size:32px">${formatPct(ctx.margemLiqFinal)}</span></div>
          </div>
        </div>
        <div class="chart-card" style="flex:1;min-width:300px;height:310px;margin:0;display:flex;flex-direction:column">
          <h3 style="margin-bottom:8px">Participação por Plataforma (% Faturamento)</h3>
          <div style="flex:1;position:relative;min-height:0"><canvas id="spot-chart-platforms"></canvas></div>
        </div>
        <div class="chart-card" style="flex:1;min-width:300px;height:310px;margin:0;display:flex;flex-direction:column">
          <h3 style="margin-bottom:8px">Lucro Líquido por Plataforma (R$)</h3>
          <div style="flex:1;position:relative;min-height:0"><canvas id="spot-chart-profit"></canvas></div>
        </div>
      </div>
    `;
    if (typeof Chart !== "undefined") {
      const isDark = document.documentElement.classList.contains("dark-mode");
      const txtColor = isDark ? "#ffffff" : "#334155";
      const gridColor = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
      const colorByPlat = {};
      (state.platforms || []).forEach(p => { colorByPlat[p.name] = p.bg || "#475569"; });
      const activeP = (ctx.summaryRows || []).filter(r => r.faturamento > 0);
      const pieCanvas = document.getElementById("spot-chart-platforms");
      if (pieCanvas) {
        _spotChartPie = new Chart(pieCanvas.getContext("2d"), {
          type: "doughnut",
          data: {
            labels: activeP.map(r => r.name),
            datasets: [{
              data: activeP.map(r => +r.faturamento.toFixed(2)),
              backgroundColor: activeP.map(r => colorByPlat[r.name] || "#64748b"),
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { position: "right", labels: { color: txtColor, boxWidth: 11, font: { size: 11, family: "Montserrat" } } }
            }
          }
        });
      }
      const barCanvas = document.getElementById("spot-chart-profit");
      if (barCanvas) {
        _spotChartBar = new Chart(barCanvas.getContext("2d"), {
          type: "bar",
          data: {
            labels: activeP.map(r => r.name),
            datasets: [{
              label: "Lucro Líquido",
              data: activeP.map(r => +r.lucroLiq.toFixed(2)),
              backgroundColor: activeP.map(r => colorByPlat[r.name] || "#64748b"),
              borderRadius: 4,
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { ticks: { color: txtColor, font: { size: 10 } }, grid: { color: gridColor } },
              y: { ticks: { color: txtColor, callback: v => "R$ " + v }, grid: { color: gridColor } }
            }
          }
        });
      }
    }
    return;
  }

  const def = ctx.blockDefs[key];
  let rightHtml = "";

  if (key === "faturamento" || key === "lucro_bruto" || key === "lucro_bruto_real") {
    const byFam = {};
    (ctx.summaryRows || []).forEach(r => {
      const fam = getPlatformFamily(r.name);
      if (!byFam[fam]) byFam[fam] = { fam, fat: 0, lb: 0, lbr: 0, qtd: 0 };
      byFam[fam].fat += Number(r.faturamento || 0);
      byFam[fam].lb += Number(r.lucroBruto || 0);
      byFam[fam].lbr += Number(r.comissao || 0) + Number(r.lucroLiq || 0);
      byFam[fam].qtd += Number(r.qtd || 0);
    });
    const famRows = Object.values(byFam).filter(x => x.fat > 0 || x.qtd > 0).sort((a, b) => b.fat - a.fat);
    const totalRef = famRows.reduce((s, x) => s + (key === "faturamento" ? x.fat : (key === "lucro_bruto" ? x.lb : x.lbr)), 0);
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Plataforma (Agrupado)</th><th>Pedidos/Un</th><th>${def.label}</th><th>Participação</th></tr></thead>
            <tbody>
              ${famRows.map(x => {
                const v = key === "faturamento" ? x.fat : (key === "lucro_bruto" ? x.lb : x.lbr);
                const pct = totalRef !== 0 ? (v / totalRef) * 100 : 0;
                return `<tr><td style="text-align:left;font-weight:700">${x.fam}</td><td>${x.qtd}</td><td class="${v < 0 ? "num-neg" : ""}"><strong>${formatBRL(v)}</strong></td><td>${pct.toFixed(1).replace(".", ",")}%</td></tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "recebido") {
    const activeRows = (ctx.summaryRows || []).filter(r => r.faturamento > 0 || r.recebido !== 0);
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Plataforma</th><th>Faturamento</th><th>Recebido</th><th>Taxas (R$)</th><th>Taxa (%)</th></tr></thead>
            <tbody>
              ${activeRows.map(r => {
                const taxaR = Math.max(0, Number(r.faturamento || 0) - Number(r.recebido || 0));
                const taxaP = r.faturamento > 0 ? (taxaR / r.faturamento) * 100 : 0;
                return `<tr><td style="text-align:left;font-weight:600">${r.name}</td><td>${formatBRL(r.faturamento)}</td><td>${formatBRL(r.recebido)}</td><td class="num-neg">${formatBRL(taxaR)}</td><td><strong>${taxaP.toFixed(1).replace(".", ",")}%</strong></td></tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "trafego" || key === "prejuizo") {
    const isTraf = key === "trafego";
    const storagePrefix = isTraf ? "jbc_ov_trafego_v1" : "jbc_ov_prejuizo_v1";
    const mapObj = isTraf ? ctx.trafegoMap : ctx.prejuizoPlatMap;
    const plats = (state.platforms || []).map(p => p.name);
    const rowsHtml = plats.map(pName => {
      const val = Number(mapObj[pName] || 0);
      return `
        <tr>
          <td style="text-align:left;font-weight:600">${pName}</td>
          <td style="width:170px">
            <input type="text" class="inline-edit num-input" data-manual-plat-prefix="${storagePrefix}" data-manual-plat-name="${pName}" value="${formatBRL(val)}" style="width:140px;text-align:right" />
          </td>
        </tr>
      `;
    }).join("");
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Plataforma</th><th style="text-align:right">${isTraf ? "Tráfego Investido (R$)" : "Prejuízo por Plataforma (R$)"}</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "ticket_medio") {
    const byFam = {};
    (ctx.summaryRows || []).forEach(r => {
      const fam = getPlatformFamily(r.name);
      if (!byFam[fam]) byFam[fam] = { fam, fat: 0, qtd: 0 };
      byFam[fam].fat += Number(r.faturamento || 0);
      byFam[fam].qtd += Number(r.qtd || 0);
    });
    const famRows = Object.values(byFam).filter(x => x.qtd > 0).sort((a, b) => (b.fat / b.qtd) - (a.fat / a.qtd));
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div style="padding:12px 16px;border-bottom:1px solid #1e293b;font-size:13px">
          <strong>Fórmula:</strong> Faturamento Total (${formatBRL(ctx.totalFat)}) ÷ Unidades Vendidas (${ctx.totalQtd} un) = <strong>${formatBRL(ctx.ticketMedio)}</strong>
        </div>
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Plataforma (Agrupado)</th><th>Faturamento</th><th>Unidades</th><th>Ticket Médio</th></tr></thead>
            <tbody>
              ${famRows.map(x => `<tr><td style="text-align:left;font-weight:700">${x.fam}</td><td>${formatBRL(x.fat)}</td><td>${x.qtd} un</td><td><strong>${formatBRL(x.fat / x.qtd)}</strong></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "taxa_extra") {
    const r = ctx.rates || {};
    const fatEf = Number(r.fatEfetivado || 0);
    const pctOf = v => fatEf > 0 ? ((v / fatEf) * 100).toFixed(2).replace(".", ",") + "%" : "0,00%";
    const rows = [
      { nome: "Imposto", val: Number(r.imposto || 0) },
      { nome: "Entrega Local", val: Number(r.entregaLocal || 0) },
      { nome: "Retirada Fábrica", val: Number(r.retiradaFabrica || 0) },
      { nome: "Juros / Antecipação / Cartão", val: Number(r.jurosTotal || 0) }
    ];
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div style="padding:12px 16px;border-bottom:1px solid #1e293b;font-size:13px">
          <strong>Fórmula:</strong> Total Custos Extras (${formatBRL(ctx.extraPricingTotal)}) ÷ Fat. Efetivado sem Facebook/Cancelados (${formatBRL(fatEf)}) = <strong style="color:#60a5fa">${formatPct(ctx.taxaExtraPct)}</strong>
        </div>
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Componente</th><th>Valor (R$)</th><th>% s/ Fat. Efetivado</th></tr></thead>
            <tbody>
              ${rows.map(x => `<tr><td style="text-align:left;font-weight:600">${x.nome}</td><td>${formatBRL(x.val)}</td><td><strong>${pctOf(x.val)}</strong></td></tr>`).join("")}
              <tr><td style="text-align:left;font-weight:800">TOTAL CUSTOS EXTRAS</td><td><strong>${formatBRL(ctx.extraPricingTotal)}</strong></td><td><strong style="color:#60a5fa">${formatPct(ctx.taxaExtraPct)}</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "devol_mes_ant") {
    const userByP = {};
    (state.platforms || []).forEach(p => { userByP[p.name] = p.user || "-"; });
    const items = ctx.prevMonthReturns || [];
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th>Pedido</th><th style="text-align:left">SKU / Status</th><th>Plataforma (Vendedor)</th><th>Valor</th><th>Vendedor (-25%)</th><th>Empresa (-75%)</th></tr></thead>
            <tbody>
              ${items.length ? items.map(it => {
                const absV = Math.abs(Number(it.valor) || 0);
                const vend = userByP[it.plat] || "-";
                return `<tr><td style="white-space:nowrap"><code>${it.data}</code></td><td style="text-align:left">${it.desc}</td><td>${it.plat} <span class="muted">(${vend})</span></td><td class="num-neg">${formatBRL(it.valor)}</td><td class="num-neg">-${formatBRL(absV * 0.25)}</td><td class="num-neg">-${formatBRL(absV * 0.75)}</td></tr>`;
              }).join("") : `<tr><td colspan="6" class="empty-cell">Nenhuma devolução de mês anterior encontrada.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    let items = [];
    const notes = ctx.notesList || [];
    if (key === "desp_fixa") {
      const nf = notes.filter(n => { const nm = normalizeHeader(n.marcador || ""); return nm.includes("despesafixa") || nm.includes("gastofixo") || nm.includes("imposto"); });
      items = nf.length ? nf.map(n => ({ data: n.data || "-", desc: n.descricao || "Despesa Fixa", plat: n.plataforma || "-", valor: n.valor })) : DEFAULT_DESPESAS_FIXAS.map(d => ({ data: "Fixo", desc: d.nome, plat: "-", valor: d.valor }));
    } else if (key === "desp_pontual") {
      items = notes.filter(n => { const nm = normalizeHeader(n.marcador || ""); return nm.includes("gastopontual") || nm.includes("despesapontual") || nm.includes("uber"); }).map(n => ({ data: n.data || "-", desc: n.descricao || "Despesa Pontual", plat: n.plataforma || "-", valor: n.valor }));
    } else if (key === "ret_fabrica") {
      items = notes.filter(n => normalizeHeader(n.marcador || "").includes("retiradafabrica")).map(n => ({ data: n.data || "-", desc: n.descricao || "Retirada Fábrica", plat: n.plataforma || "-", valor: n.valor }));
    } else if (key === "entrega_local") {
      items = notes.filter(n => normalizeHeader(n.marcador || "").includes("entregalocal")).map(n => ({ data: n.data || "-", desc: n.descricao || "Entrega Local", plat: n.plataforma || "-", valor: n.valor }));
    } else if (key === "m10_avulso") {
      items = (state.m10Avulsos || []).map(x => ({ data: x.data || "-", desc: `Rastreio: ${x.rastreio || "-"}`, plat: x.canal || "M10 Avulso", valor: Number(x.total) || 0 }));
    } else if (key === "juros") {
      items = notes.filter(ctx.isNoteJuros).map(n => ({ data: n.data || "-", desc: n.descricao || "Juros", plat: n.plataforma || "-", valor: n.valor }));
    } else if (key === "ticket_medio") {
    const byFam = {};
    (ctx.summaryRows || []).forEach(r => {
      const fam = getPlatformFamily(r.name);
      if (!byFam[fam]) byFam[fam] = { fam, fat: 0, qtd: 0 };
      byFam[fam].fat += Number(r.faturamento || 0);
      byFam[fam].qtd += Number(r.qtd || 0);
    });
    const famRows = Object.values(byFam).filter(x => x.qtd > 0).sort((a, b) => (b.fat / b.qtd) - (a.fat / a.qtd));
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div style="padding:12px 16px;border-bottom:1px solid #1e293b;font-size:13px">
          <strong>Fórmula:</strong> Faturamento Total (${formatBRL(ctx.totalFat)}) ÷ Unidades Vendidas (${ctx.totalQtd} un) = <strong>${formatBRL(ctx.ticketMedio)}</strong>
        </div>
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Plataforma (Agrupado)</th><th>Faturamento</th><th>Unidades</th><th>Ticket Médio</th></tr></thead>
            <tbody>
              ${famRows.map(x => `<tr><td style="text-align:left;font-weight:700">${x.fam}</td><td>${formatBRL(x.fat)}</td><td>${x.qtd} un</td><td><strong>${formatBRL(x.fat / x.qtd)}</strong></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "taxa_extra") {
    const r = ctx.rates || {};
    const fatEf = Number(r.fatEfetivado || 0);
    const pctOf = v => fatEf > 0 ? ((v / fatEf) * 100).toFixed(2).replace(".", ",") + "%" : "0,00%";
    const rows = [
      { nome: "Imposto", val: Number(r.imposto || 0) },
      { nome: "Entrega Local", val: Number(r.entregaLocal || 0) },
      { nome: "Retirada Fábrica", val: Number(r.retiradaFabrica || 0) },
      { nome: "Juros / Antecipação / Cartão", val: Number(r.jurosTotal || 0) }
    ];
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div style="padding:12px 16px;border-bottom:1px solid #1e293b;font-size:13px">
          <strong>Fórmula:</strong> Total Custos Extras (${formatBRL(ctx.extraPricingTotal)}) ÷ Fat. Efetivado sem Facebook/Cancelados (${formatBRL(fatEf)}) = <strong style="color:#60a5fa">${formatPct(ctx.taxaExtraPct)}</strong>
        </div>
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th style="text-align:left">Componente</th><th>Valor (R$)</th><th>% s/ Fat. Efetivado</th></tr></thead>
            <tbody>
              ${rows.map(x => `<tr><td style="text-align:left;font-weight:600">${x.nome}</td><td>${formatBRL(x.val)}</td><td><strong>${pctOf(x.val)}</strong></td></tr>`).join("")}
              <tr><td style="text-align:left;font-weight:800">TOTAL CUSTOS EXTRAS</td><td><strong>${formatBRL(ctx.extraPricingTotal)}</strong></td><td><strong style="color:#60a5fa">${formatPct(ctx.taxaExtraPct)}</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (key === "devol_mes_ant") {
      items = ctx.prevMonthReturns || [];
    } else if (key === "cancelamento") {
      items = ctx.negReturns || [];
    } else if (key === "lucro_negativo") {
      items = (ctx.lossOrders || []).map(o => ({ data: o.pedido, desc: o.produto || "-", plat: o.marketplace || "-", valor: o.lucroLiq }));
    } else if (key === "disputa_ganha") {
      items = ctx.disputaReturns || [];
    }
    rightHtml = `
      <div class="table-card" style="margin:0;flex:1;min-width:300px;height:310px;display:flex;flex-direction:column">
        <div class="table-scroll" style="flex:1;overflow-y:auto">
          <table class="orders-table">
            <thead><tr><th>Data / Pedido</th><th style="text-align:left">Descrição / Nome</th><th>Plataforma</th><th>Valor</th></tr></thead>
            <tbody>
              ${items.length ? items.map(it => `<tr><td style="white-space:nowrap">${it.data}</td><td style="text-align:left">${it.desc}</td><td>${it.plat}</td><td class="${Number(it.valor) < 0 ? "num-neg" : ""}">${formatBRL(it.valor)}</td></tr>`).join("") : `<tr><td colspan="4" class="empty-cell">Nenhum lançamento encontrado.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  spotEl.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:stretch">
      <div class="kpi-card" style="min-width:260px;flex:0 0 280px;height:310px;display:flex;flex-direction:column;justify-content:flex-start;padding:24px">
        <div class="kpi-label" style="font-size:16px;margin-bottom:14px">${def.label}</div>
        <div style="font-size:32px;font-weight:800;line-height:1.1">${def.valHtml}</div>
      </div>
      ${rightHtml}
    </div>
  `;
}

// Eventos dos blocos KPI (clique, arrastar, menu ocultar/exibir e edicao de Trafego/Prejuizo)
document.getElementById("overview-kpis")?.addEventListener("click", e => {
  const card = e.target.closest("[data-ov-block]");
  if (!card || !_lastOverviewBlocksCtx) return;
  e.stopPropagation();
  const k = card.dataset.ovBlock;
  if (!_lastOverviewBlocksCtx.blockDefs[k]?.clickable) return;
  if (k === "lucro_liq_final" || k === "margem_liq_final") {
    _overviewActiveSpotlight = null;
  } else {
    _overviewActiveSpotlight = (_overviewActiveSpotlight === k) ? null : k;
  }
  renderOverviewKpiBlocksAndSpotlight(_lastOverviewBlocksCtx.summaryRows, _lastOverviewBlocksCtx.orders);
});

document.getElementById("overview-kpis")?.addEventListener("dragstart", e => {
  const card = e.target.closest("[data-ov-block]");
  if (!card) return;
  _overviewDragBlockKey = card.dataset.ovBlock;
  card.style.opacity = "0.5";
});

document.getElementById("overview-kpis")?.addEventListener("dragend", e => {
  const card = e.target.closest("[data-ov-block]");
  if (card) card.style.opacity = "";
  _overviewDragBlockKey = null;
});

document.getElementById("overview-kpis")?.addEventListener("dragover", e => {
  if (_overviewDragBlockKey) e.preventDefault();
});

document.getElementById("overview-kpis")?.addEventListener("drop", e => {
  e.preventDefault();
  const target = e.target.closest("[data-ov-block]");
  if (!target || !_overviewDragBlockKey || target.dataset.ovBlock === _overviewDragBlockKey) return;
  const prefs = getOverviewBlockPrefs();
  const fromIdx = prefs.order.indexOf(_overviewDragBlockKey);
  const toIdx = prefs.order.indexOf(target.dataset.ovBlock);
  if (fromIdx !== -1 && toIdx !== -1) {
    prefs.order.splice(fromIdx, 1);
    prefs.order.splice(toIdx, 0, _overviewDragBlockKey);
    try { localStorage.setItem("jbc_ov_blocks_order_v1", JSON.stringify(prefs.order)); } catch (_) {}
    if (_lastOverviewBlocksCtx) renderOverviewKpiBlocksAndSpotlight(_lastOverviewBlocksCtx.summaryRows, _lastOverviewBlocksCtx.orders);
  }
});

document.getElementById("btn-overview-blocks")?.addEventListener("click", e => {
  e.stopPropagation();
  const menu = document.getElementById("overview-blocks-menu");
  if (menu) menu.hidden = !menu.hidden;
});

document.getElementById("overview-blocks-menu")?.addEventListener("change", e => {
  const cb = e.target.closest("input[data-ov-toggle-block]");
  if (!cb) return;
  const prefs = getOverviewBlockPrefs();
  const set = new Set(prefs.hidden);
  if (cb.checked) set.delete(cb.dataset.ovToggleBlock);
  else set.add(cb.dataset.ovToggleBlock);
  try { localStorage.setItem("jbc_ov_blocks_hidden_v1", JSON.stringify(Array.from(set))); } catch (_) {}
  if (_lastOverviewBlocksCtx) renderOverviewKpiBlocksAndSpotlight(_lastOverviewBlocksCtx.summaryRows, _lastOverviewBlocksCtx.orders);
});

document.getElementById("overview-blocks-menu")?.addEventListener("click", e => {
  if (e.target.id === "btn-ov-blocks-all") {
    try { localStorage.setItem("jbc_ov_blocks_hidden_v1", "[]"); } catch (_) {}
    if (_lastOverviewBlocksCtx) renderOverviewKpiBlocksAndSpotlight(_lastOverviewBlocksCtx.summaryRows, _lastOverviewBlocksCtx.orders);
  }
});

document.addEventListener("click", e => {
  const menu = document.getElementById("overview-blocks-menu");
  const btn = document.getElementById("btn-overview-blocks");
  if (menu && !menu.hidden && !menu.contains(e.target) && e.target !== btn) menu.hidden = true;
  // Clicar fora dos blocos KPI e do painel destaque volta automaticamente para a tela inicial (Lucro Liquido + Graficos)
  if (_overviewActiveSpotlight && !e.target.closest("#overview-kpis") && !e.target.closest("#overview-spotlight-panel")) {
    _overviewActiveSpotlight = null;
    if (_lastOverviewBlocksCtx) renderOverviewKpiBlocksAndSpotlight(_lastOverviewBlocksCtx.summaryRows, _lastOverviewBlocksCtx.orders);
  }
});

document.getElementById("overview-spotlight-panel")?.addEventListener("change", e => {
  const inp = e.target.closest("input[data-manual-plat-prefix]");
  if (!inp) return;
  const prefix = inp.dataset.manualPlatPrefix;
  const plat = inp.dataset.manualPlatName;
  const val = parseNumber(inp.value);
  const mapObj = getManualPlatMap(prefix);
  mapObj[plat] = val;
  saveManualPlatMap(prefix, mapObj);
  inp.value = formatBRL(val);
  if (_lastOverviewBlocksCtx) renderOverviewKpiBlocksAndSpotlight(_lastOverviewBlocksCtx.summaryRows, _lastOverviewBlocksCtx.orders);
});

// Eventos do seletor de colunas e drag-and-drop de colunas em Devolucoes
document.getElementById("btn-returns-columns")?.addEventListener("click", e => {
  e.stopPropagation();
  const menu = document.getElementById("returns-col-menu");
  if (menu) menu.hidden = !menu.hidden;
});

document.getElementById("returns-col-menu")?.addEventListener("change", e => {
  const cb = e.target.closest("input[data-ret-toggle-col]");
  if (!cb) return;
  const prefs = getReturnsColPrefs();
  const set = new Set(prefs.hidden);
  if (cb.checked) set.delete(cb.dataset.retToggleCol);
  else set.add(cb.dataset.retToggleCol);
  try { localStorage.setItem("jbc_returns_hidden_cols_v1", JSON.stringify(Array.from(set))); } catch (_) {}
  renderReturnsPage();
});

document.getElementById("returns-col-menu")?.addEventListener("click", e => {
  if (e.target.id === "btn-ret-cols-all") {
    try { localStorage.setItem("jbc_returns_hidden_cols_v1", "[]"); } catch (_) {}
    renderReturnsPage();
  } else if (e.target.id === "btn-ret-cols-reset") {
    try {
      localStorage.removeItem("jbc_returns_col_order_v1");
      localStorage.removeItem("jbc_returns_hidden_cols_v1");
    } catch (_) {}
    renderReturnsPage();
  }
});

document.addEventListener("click", e => {
  const menu = document.getElementById("returns-col-menu");
  const btn = document.getElementById("btn-returns-columns");
  if (menu && !menu.hidden && !menu.contains(e.target) && e.target !== btn) menu.hidden = true;
});

document.getElementById("returns-thead-row")?.addEventListener("dragstart", e => {
  const th = e.target.closest("th[data-ret-col]");
  if (!th) return;
  _draggedRetColKey = th.dataset.retCol;
  e.dataTransfer.effectAllowed = "move";
});

document.getElementById("returns-thead-row")?.addEventListener("dragover", e => {
  const th = e.target.closest("th[data-ret-col]");
  if (!th || !_draggedRetColKey) return;
  e.preventDefault();
  th.classList.add("drag-over");
});

document.getElementById("returns-thead-row")?.addEventListener("dragleave", e => {
  const th = e.target.closest("th[data-ret-col]");
  if (th) th.classList.remove("drag-over");
});

document.getElementById("returns-thead-row")?.addEventListener("drop", e => {
  const th = e.target.closest("th[data-ret-col]");
  if (!th || !_draggedRetColKey) return;
  e.preventDefault();
  th.classList.remove("drag-over");
  const toKey = th.dataset.retCol;
  if (_draggedRetColKey === toKey) return;
  const prefs = getReturnsColPrefs();
  const fromIdx = prefs.order.indexOf(_draggedRetColKey);
  const toIdx = prefs.order.indexOf(toKey);
  if (fromIdx !== -1 && toIdx !== -1) {
    prefs.order.splice(fromIdx, 1);
    prefs.order.splice(toIdx, 0, _draggedRetColKey);
    try { localStorage.setItem("jbc_returns_col_order_v1", JSON.stringify(prefs.order)); } catch (_) {}
    renderReturnsPage();
  }
  _draggedRetColKey = null;
});

// Drag-and-drop de arquivos nos cards e celulas do Checklist
function bindChecklistDragAndDrop() {
  document.querySelectorAll(".checklist-base-card").forEach(card => {
    const fileInput = card.querySelector('input[type="file"]');
    if (!fileInput) return;
    card.addEventListener("dragover", e => {
      e.preventDefault();
      card.classList.add("drop-hover");
    });
    card.addEventListener("dragleave", e => {
      if (!card.contains(e.relatedTarget)) card.classList.remove("drop-hover");
    });
    card.addEventListener("drop", e => {
      e.preventDefault();
      card.classList.remove("drop-hover");
      const files = e.dataTransfer && e.dataTransfer.files;
      if (!files || !files.length) return;
      try {
        const dt = new DataTransfer();
        Array.from(files).forEach(f => dt.items.add(f));
        fileInput.files = dt.files;
        fileInput.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_) {}
    });
  });

  const chkTbody = document.getElementById("checklist-tbody");
  if (chkTbody) {
    chkTbody.addEventListener("dragover", e => {
      const td = e.target.closest("td");
      const cell = e.target.closest("[data-chk-platform]") || (td && td.querySelector("[data-chk-platform]"));
      if (!cell || !td) return;
      e.preventDefault();
      td.classList.add("drop-hover");
    });
    chkTbody.addEventListener("dragleave", e => {
      const td = e.target.closest("td");
      if (td && !td.contains(e.relatedTarget)) td.classList.remove("drop-hover");
    });
    chkTbody.addEventListener("drop", e => {
      const td = e.target.closest("td");
      const cell = e.target.closest("[data-chk-platform]") || (td && td.querySelector("[data-chk-platform]"));
      if (!cell || !td) return;
      e.preventDefault();
      td.classList.remove("drop-hover");
      const files = e.dataTransfer && e.dataTransfer.files;
      const cellInput = document.getElementById("checklist-cell-file-input");
      if (!files || !files.length || !cellInput) return;
      _pendingChkTarget = { platform: cell.dataset.chkPlatform, kind: cell.dataset.chkKind };
      try {
        const dt = new DataTransfer();
        Array.from(files).forEach(f => dt.items.add(f));
        cellInput.files = dt.files;
        cellInput.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_) {}
    });
  }
}
bindChecklistDragAndDrop();

// Modo Noturno (toggle nas configuracoes)
function applyDarkMode(enabled, save = true) {
  document.documentElement.classList.toggle("dark-mode", !!enabled);
  const btn = document.getElementById("btn-toggle-dark-mode");
  if (btn) btn.textContent = enabled ? "☀ Modo Claro" : "🌙 Modo Noturno";
  if (save) {
    try { localStorage.setItem("jbc_dark_mode_v1", enabled ? "1" : "0"); } catch (_) {}
  }
}

applyDarkMode(localStorage.getItem("jbc_dark_mode_v1") === "1", false);

document.getElementById("btn-toggle-dark-mode")?.addEventListener("click", () => {
  const isDark = document.documentElement.classList.contains("dark-mode");
  applyDarkMode(!isDark, true);
  const menu = document.getElementById("settings-menu");
  if (menu) menu.hidden = true;
});

// Menu de configuracoes (engrenagem) e atalhos [data-open-tab]
document.getElementById("btn-settings-menu")?.addEventListener("click", e => {
  e.stopPropagation();
  const menu = document.getElementById("settings-menu");
  if (menu) menu.hidden = !menu.hidden;
});

document.addEventListener("click", e => {
  const menu = document.getElementById("settings-menu");
  const btn = document.getElementById("btn-settings-menu");
  if (menu && !menu.hidden && !menu.contains(e.target) && e.target !== btn) {
    menu.hidden = true;
  }
  const openTabBtn = e.target.closest("[data-open-tab]");
  if (openTabBtn) {
    const target = openTabBtn.dataset.openTab;
    if (menu) menu.hidden = true;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    const panel = document.getElementById(`tab-${target}`);
    if (panel) panel.classList.add("active");
    if (target === "logs" && btn) btn.classList.add("active");
    if (target === "config" && btn) btn.classList.add("active");
    if (target === "logs" && typeof loadLogsFromSheet === "function") loadLogsFromSheet();
    if (target === "compare" && typeof renderCompareTab === "function") renderCompareTab();
  }
});

const savedMonth = localStorage.getItem("jbc_active_month");
if (savedMonth && MONTH_MAP[savedMonth]) {
  state.activeMonth = savedMonth;
  const selM = document.getElementById("select-active-month");
  if (selM) selM.value = savedMonth;
}
populateMarketplaceFilter();
loadFromLocalStorage();
// Migracao automatica: remove Magalu e garante TikTok JBC
if (Array.isArray(state.platforms) && state.platforms.some(p => /magalu/i.test(p.name))) {
  state.platforms = state.platforms.filter(p => !/magalu/i.test(p.name));
  if (!state.platforms.some(p => /tiktok/i.test(p.name))) {
    state.platforms.push({ name: "TikTok JBC", user: "Allyson", bg: "#010101", color: "#ffffff" });
  }
  saveToLocalStorage();
}
renderSkuDatalist();
refreshUI();
renderReturnsPage();
renderChecklistPage();
ensureSkuListLoaded();
if (state.gasUrl && typeof loadOrdersFromGoogleSheet === "function") {
  loadOrdersFromGoogleSheet(true);
}


// Popover flutuante unico no document.body: sempre colado na celula, sem barra de rolagem lateral e sem cortar com poucas linhas
function getFloatingTablePopover() {
  let el = document.getElementById("floating-table-popover");
  if (!el) {
    el = document.createElement("div");
    el.id = "floating-table-popover";
    document.body.appendChild(el);
  }
  return el;
}

document.addEventListener("mouseover", e => {
  const wrap = e.target.closest(".recebido-cell-wrap");
  if (!wrap) return;
  const srcPop = wrap.querySelector(".recebido-popover");
  if (!srcPop) return;
  const pop = getFloatingTablePopover();
  pop.innerHTML = srcPop.innerHTML;
  pop.style.display = "block";
  const rect = wrap.getBoundingClientRect();
  const popW = pop.offsetWidth || 250;
  const popH = pop.offsetHeight || 160;
  let left = rect.left + (rect.width / 2) - (popW / 2);
  if (left < 12) left = 12;
  if (left + popW > window.innerWidth - 12) {
    left = Math.max(12, window.innerWidth - popW - 12);
  }
  const spaceBelow = window.innerHeight - rect.bottom;
  const top = (spaceBelow >= popH + 10 || rect.top < popH + 10)
    ? Math.min(window.innerHeight - popH - 8, rect.bottom + 6)
    : Math.max(8, rect.top - popH - 6);
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
});

document.addEventListener("mouseout", e => {
  const wrap = e.target.closest(".recebido-cell-wrap");
  if (!wrap || wrap.contains(e.relatedTarget)) return;
  const pop = document.getElementById("floating-table-popover");
  if (pop) pop.style.display = "none";
});

window.addEventListener("scroll", () => {
  const pop = document.getElementById("floating-table-popover");
  if (pop) pop.style.display = "none";
}, true);


// Visualizador leve de planilhas importadas no Checklist (usa dados ja em memoria)
let _chkViewerCtx = { platName: "", kind: "sales", rows: [] };

function renderChecklistViewerRows() {
  const tbody = document.getElementById("chk-viewer-tbody");
  const countEl = document.getElementById("chk-viewer-count");
  const q = (document.getElementById("chk-viewer-search")?.value || "").trim().toLowerCase();
  if (!tbody) return;
  const rows = _chkViewerCtx.rows || [];
  const filtered = q ? rows.filter(r => r._hay.includes(q)) : rows;
  const shown = filtered.slice(0, 80);
  if (countEl) {
    countEl.textContent = filtered.length > shown.length
      ? `Mostrando ${shown.length} de ${filtered.length} registros (use a busca para filtrar)`
      : `${filtered.length} registro(s)`;
  }
  if (!shown.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell">Nenhum pedido encontrado.</td></tr>`;
    return;
  }
  if (_chkViewerCtx.kind === "returns") {
    tbody.innerHTML = shown.map(r => `<tr>
      <td><code>${r.pedido}</code></td>
      <td><strong>${r.sku || "-"}</strong></td>
      <td>${r.status || "-"}</td>
      <td>${r.motivo || "-"}</td>
      <td class="${r.valor < 0 ? "num-neg" : ""}"><strong>${formatBRL(r.valor)}</strong></td>
      <td>${r.observacao || "-"}</td>
    </tr>`).join("");
  } else if (_chkViewerCtx.kind === "oquesobra") {
    tbody.innerHTML = shown.map(r => `<tr>
      <td><code>${r.pedido}</code></td>
      <td>${r.loja || "-"}</td>
      <td><strong>${r.sku || "-"}</strong></td>
      <td style="text-align:center">${r.unid}</td>
      <td>${formatBRL(r.preco)}</td>
      <td class="${r.liqMkt < 0 ? "num-neg" : ""}"><strong>${formatBRL(r.liqMkt)}</strong></td>
    </tr>`).join("");
  } else if (_chkViewerCtx.kind === "upseller") {
    tbody.innerHTML = shown.map(r => `<tr>
      <td><code>${r.pedido}</code></td>
      <td><strong>${r.sku || "-"}</strong></td>
      <td>${r.entrega || "-"}</td>
    </tr>`).join("");
  } else if (_chkViewerCtx.kind === "m10") {
    tbody.innerHTML = shown.map(r => `<tr>
      <td><code>${r.pedido || "-"}</code></td>
      <td><code>${r.rastreio || "-"}</code></td>
      <td class="num-neg"><strong>-${formatBRL(Math.abs(r.freteM10 || 0))}</strong></td>
      <td>${r.origem || "-"}</td>
    </tr>`).join("");
  } else {
    tbody.innerHTML = shown.map(r => `<tr>
      <td><code>${r.pedido}</code></td>
      <td>${r.data || "-"}</td>
      <td><strong>${r.sku || "-"}</strong></td>
      <td style="text-align:center">${r.unid}</td>
      <td>${formatBRL(r.preco)}</td>
      <td class="${r.recebido < 0 ? "num-neg" : ""}"><strong>${formatBRL(r.recebido)}</strong></td>
      <td>${r.entrega || "-"}</td>
    </tr>`).join("");
  }
}

function openChecklistViewer(platName, kind) {
  const overlay = document.getElementById("chk-viewer-overlay");
  const titleEl = document.getElementById("chk-viewer-title");
  const theadEl = document.getElementById("chk-viewer-thead");
  const searchEl = document.getElementById("chk-viewer-search");
  if (!overlay || !theadEl) return;

  let rows = [];
  if (kind === "returns") {
    theadEl.innerHTML = "<th>Pedido</th><th>SKU</th><th>Status</th><th>Motivo</th><th>Valor</th><th>Observação</th>";
    rows = Object.values(state.returnsMap || {})
      .filter(r => r.plataforma === platName && !isBuyerCanceledReturnStatus(r.status))
      .map(r => {
        const status = normalizeReturnStatusLabel(r.status);
        const motivo = normalizeReturnMotivo(r.motivo);
        const valor = Number(r.valorPlanilha || 0);
        return {
          pedido: r.pedido || "",
          sku: r.sku || "",
          status,
          motivo,
          valor,
          observacao: r.observacao || "",
          _hay: `${r.pedido} ${r.sku} ${status} ${motivo} ${r.observacao || ""} ${valor}`.toLowerCase()
        };
      });
  } else {
    theadEl.innerHTML = "<th>Pedido</th><th>Data</th><th>SKU</th><th>Unid</th><th>Preço</th><th>Recebido</th><th>Entrega</th>";
    rows = (state.processedOrders || [])
      .filter(o => o.marketplace === platName)
      .map(o => ({
        pedido: o.pedido || "",
        data: o.data || "",
        sku: o.produto || "",
        unid: Number(o.unid || 1),
        preco: Number(o.preco || 0),
        recebido: Number(o.recebido || 0),
        entrega: o.entrega || "",
        _hay: `${o.pedido} ${o.data || ""} ${o.produto || ""} ${o.entrega || ""} ${o.situacao || ""} ${o.recebido}`.toLowerCase()
      }));
  }

  _chkViewerCtx = { platName, kind, rows };
  if (titleEl) {
    titleEl.textContent = `${platName} — ${kind === "returns" ? "Devoluções" : "Vendas"} (${rows.length})`;
  }
  if (searchEl) searchEl.value = "";
  renderChecklistViewerRows();
  overlay.hidden = false;
  overlay.style.display = "flex";
  searchEl?.focus();
}

function closeChecklistViewer() {
  const overlay = document.getElementById("chk-viewer-overlay");
  if (!overlay) return;
  overlay.hidden = true;
  overlay.style.display = "none";
}

function openChecklistBaseViewer(baseKey) {
  const overlay = document.getElementById("chk-viewer-overlay");
  const titleEl = document.getElementById("chk-viewer-title");
  const theadEl = document.getElementById("chk-viewer-thead");
  const searchEl = document.getElementById("chk-viewer-search");
  if (!overlay || !theadEl) return;

  let rows = [];
  let title = "";
  if (baseKey === "oquesobra") {
    title = "Base Oquesobra";
    theadEl.innerHTML = "<th>Pedido</th><th>Loja</th><th>SKU</th><th>Unid</th><th>Preço</th><th>Líq. Mkt</th>";
    rows = Object.entries(state.salesMap || {}).map(([ped, s]) => ({
      pedido: ped,
      loja: s.loja || "",
      sku: s.sku || "",
      unid: Number(s.unid || 1),
      preco: Number(s.preco || 0),
      liqMkt: Number(s.liqMkt || 0),
      _hay: `${ped} ${s.loja || ""} ${s.sku || ""} ${s.liqMkt || ""}`.toLowerCase()
    }));
  } else if (baseKey === "upseller") {
    title = "Base UpSeller";
    theadEl.innerHTML = "<th>Pedido</th><th>SKU (Armazém)</th><th>Entrega / Logística</th>";
    const allPeds = new Set([
      ...Object.keys(state.upsellerMap || {}),
      ...Object.keys(state.upsellerSkuMap || {})
    ]);
    rows = Array.from(allPeds).map(ped => {
      const entrega = (state.upsellerMap && state.upsellerMap[ped]) || "";
      const sku = (state.upsellerSkuMap && state.upsellerSkuMap[ped]) || "";
      return {
        pedido: ped,
        sku,
        entrega,
        _hay: `${ped} ${sku} ${entrega}`.toLowerCase()
      };
    });
  } else if (baseKey === "m10") {
    title = "Base M10 Entregas";
    theadEl.innerHTML = "<th>Pedido</th><th>Rastreio</th><th>Frete M10</th><th>Tipo</th>";
    const applied = Object.entries(state.m10AppliedMap || {}).map(([ped, m]) => ({
      pedido: ped,
      rastreio: m.rastreio || "",
      freteM10: Number(m.freteM10 || 0),
      origem: "Vinculado ao pedido",
      _hay: `${ped} ${m.rastreio || ""} ${m.freteM10 || ""}`.toLowerCase()
    }));
    const avulsos = (state.m10Avulsos || []).map(a => ({
      pedido: a.pedido || "-",
      rastreio: a.rastreio || "",
      freteM10: Number(a.valor || a.frete || 0),
      origem: "Avulso",
      _hay: `${a.pedido || ""} ${a.rastreio || ""} ${a.valor || a.frete || ""} avulso`.toLowerCase()
    }));
    rows = [...applied, ...avulsos];
  }

  _chkViewerCtx = { platName: title, kind: baseKey, rows };
  if (titleEl) titleEl.textContent = `${title} (${rows.length})`;
  if (searchEl) searchEl.value = "";
  renderChecklistViewerRows();
  overlay.hidden = false;
  overlay.style.display = "flex";
  searchEl?.focus();
}

document.addEventListener("click", e => {
  const baseEye = e.target.closest("[data-chk-view-base]");
  if (baseEye) {
    e.stopPropagation();
    openChecklistBaseViewer(baseEye.dataset.chkViewBase);
    return;
  }
  const eyeBtn = e.target.closest("[data-chk-view-platform]");
  if (eyeBtn) {
    e.stopPropagation();
    openChecklistViewer(eyeBtn.dataset.chkViewPlatform, eyeBtn.dataset.chkViewKind || "sales");
    return;
  }
  if (e.target.closest("#btn-close-chk-viewer") || e.target.id === "chk-viewer-overlay") {
    closeChecklistViewer();
  }
});

document.getElementById("chk-viewer-search")?.addEventListener("input", renderChecklistViewerRows);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeChecklistViewer();
});


// Modal interativo de revisao de valores alterados (confirmar, rejeitar ou marcar Ver Depois)
let _valDiffItems = [];

function getReviewLaterMap() {
  if (!state.reviewLaterMap) {
    try {
      state.reviewLaterMap = JSON.parse(localStorage.getItem("jbc_review_later_map_v1") || "{}") || {};
    } catch (_) {
      state.reviewLaterMap = {};
    }
  }
  return state.reviewLaterMap;
}

function saveReviewLaterMap() {
  try {
    localStorage.setItem("jbc_review_later_map_v1", JSON.stringify(getReviewLaterMap()));
  } catch (_) {}
}

function markOrderReviewLater(it) {
  if (!it || !it.pedido) return;
  const map = getReviewLaterMap();
  map[it.pedido] = {
    pedido: it.pedido,
    plataforma: it.plataforma || "",
    oldRec: Number(it.oldRec || 0),
    newRec: Number(it.newRec || 0)
  };
  saveReviewLaterMap();
}

function applySingleOrderRecebido(order, newRec) {
  order.recebido = newRec;
  recalcOrderMetrics(order);
  queueOrderSaveToSheet(order, { recebido: newRec });
}

function renderValueDiffModalRows() {
  const tbody = document.getElementById("val-diff-tbody");
  const summaryEl = document.getElementById("val-diff-summary");
  const applyBtn = document.getElementById("btn-val-diff-apply");
  const q = (document.getElementById("val-diff-search")?.value || "").trim().toLowerCase();
  const platFilter = (document.getElementById("val-diff-platform")?.value || "").trim();
  if (!tbody) return;

  const pending = _valDiffItems.filter(it => !it.done);
  const filtered = pending.filter(it => {
    if (platFilter && it.plataforma !== platFilter) return false;
    if (q && !it._hay.includes(q)) return false;
    return true;
  });
  const selCount = pending.filter(it => it.selected).length;

  if (summaryEl) summaryEl.textContent = `${selCount} selecionado(s) de ${pending.length} pendente(s) (${filtered.length} visíveis)`;
  if (applyBtn) applyBtn.textContent = `Aceitar Selecionados (${selCount})`;
  const rejBatchBtn = document.getElementById("btn-val-diff-reject-batch");
  if (rejBatchBtn) rejBatchBtn.textContent = `Rejeitar Selecionados (${selCount})`;

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-cell">Nenhum pedido pendente de revisão.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(it => {
    const diff = it.newRec - it.oldRec;
    const diffCls = diff < 0 ? "num-neg" : (diff > 0 ? "user-card-commission" : "");
    return `<tr>
      <td style="text-align:center"><input type="checkbox" data-val-diff-chk="${it.idx}" ${it.selected ? "checked" : ""} style="width:16px;height:16px;cursor:pointer;accent-color:#16a34a" /></td>
      <td><span class="pedido-cell"><code>${it.pedido}</code><button type="button" class="btn-copy-pedido" data-val-diff-copy="${it.pedido}" title="Copiar pedido" aria-label="Copiar pedido">${COPY_ICON_SVG}</button></span></td>
      <td>${it.plataforma}</td>
      <td><strong>${it.sku || "-"}</strong></td>
      <td style="text-align:right">${formatBRL(it.oldRec)}</td>
      <td style="text-align:right"><input type="text" class="inline-edit num-input" data-val-diff-edit="${it.idx}" value="${formatBRL(it.newRec)}" style="width:105px;text-align:right;font-weight:700" title="Clique para editar o valor antes de aceitar" /></td>
      <td style="text-align:right;font-size:13.5px" class="${diffCls}"><strong>${diff >= 0 ? "+" : ""}${formatBRL(diff)}</strong></td>
      <td style="text-align:center;white-space:nowrap">
        <button type="button" class="btn btn-primary btn-sm" data-val-diff-accept="${it.idx}" style="padding:3px 7px;font-size:11.5px;background:#16a34a;border-color:#16a34a" title="Aceitar e atualizar este pedido">✓</button>
        <button type="button" class="btn btn-secondary btn-sm" data-val-diff-later="${it.idx}" style="padding:3px 7px;font-size:11.5px;background:#3b82f6;border-color:#3b82f6;color:#fff" title="Marcar como Ver Depois (coloca selo ? na plataforma)">?</button>
        <button type="button" class="btn btn-secondary btn-sm" data-val-diff-reject="${it.idx}" style="padding:3px 7px;font-size:11.5px" title="Rejeitar e manter valor atual">✕</button>
      </td>
    </tr>`;
  }).join("");
}

function openValueDiffModal(items) {
  const overlay = document.getElementById("val-diff-overlay");
  const titleEl = document.getElementById("val-diff-title");
  const searchEl = document.getElementById("val-diff-search");
  const platEl = document.getElementById("val-diff-platform");
  if (!overlay) return;

  _valDiffItems = items.map((c, idx) => {
    const sku = (c.order && c.order.produto) || "";
    return {
      ...c,
      idx,
      sku,
      selected: false,
      done: false,
      _hay: `${c.pedido} ${c.plataforma} ${sku} ${c.oldRec} ${c.newRec}`.toLowerCase()
    };
  });

  if (platEl) {
    const plats = Array.from(new Set(_valDiffItems.map(x => x.plataforma).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR"));
    platEl.innerHTML = `<option value="">Todas as Plataformas</option>` + plats.map(p => `<option value="${p}">${p}</option>`).join("");
    platEl.value = "";
  }

  if (titleEl) titleEl.textContent = `Revisão de Valores Alterados (${_valDiffItems.length} pedidos)`;
  if (searchEl) searchEl.value = "";
  renderValueDiffModalRows();
  overlay.hidden = false;
  overlay.style.display = "flex";
}

function closeValueDiffModal() {
  const overlay = document.getElementById("val-diff-overlay");
  if (!overlay) return;
  overlay.hidden = true;
  overlay.style.display = "none";
}

function refreshAfterValueDiff() {
  saveToLocalStorage();
  renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
  renderOverviewPage();
  if (state.activePlatform) renderPlatformDetail();
}

document.getElementById("val-diff-search")?.addEventListener("input", renderValueDiffModalRows);
document.getElementById("val-diff-platform")?.addEventListener("change", renderValueDiffModalRows);
document.getElementById("btn-close-val-diff")?.addEventListener("click", closeValueDiffModal);
document.getElementById("btn-val-diff-cancel")?.addEventListener("click", closeValueDiffModal);

document.getElementById("btn-val-diff-later-batch")?.addEventListener("click", () => {
  const toMark = _valDiffItems.filter(it => !it.done && it.selected);
  if (!toMark.length) return;
  toMark.forEach(it => {
    markOrderReviewLater(it);
    it.done = true;
    it.selected = false;
  });
  if (state.activePlatform) renderPlatformDetail();
  setSaveToast("saved", `${toMark.length} pedido(s) marcado(s) como Ver Depois (?)!`);
  if (_valDiffItems.every(it => it.done)) closeValueDiffModal();
  else renderValueDiffModalRows();
});

document.getElementById("btn-val-diff-reject-batch")?.addEventListener("click", () => {
  const toReject = _valDiffItems.filter(it => !it.done && it.selected);
  if (!toReject.length) return;
  toReject.forEach(it => {
    it.done = true;
    it.selected = false;
  });
  setSaveToast("saved", `${toReject.length} pedido(s) rejeitado(s) (valores mantidos).`);
  if (_valDiffItems.every(it => it.done)) closeValueDiffModal();
  else renderValueDiffModalRows();
});

document.getElementById("btn-val-diff-all")?.addEventListener("click", () => {
  const q = (document.getElementById("val-diff-search")?.value || "").trim().toLowerCase();
  const platFilter = (document.getElementById("val-diff-platform")?.value || "").trim();
  _valDiffItems.forEach(it => {
    if (it.done) return;
    if (platFilter && it.plataforma !== platFilter) return;
    if (q && !it._hay.includes(q)) return;
    it.selected = true;
  });
  renderValueDiffModalRows();
});

document.getElementById("btn-val-diff-none")?.addEventListener("click", () => {
  _valDiffItems.forEach(it => { it.selected = false; });
  renderValueDiffModalRows();
});

document.getElementById("btn-val-diff-nonzero")?.addEventListener("click", () => {
  _valDiffItems.forEach(it => { if (!it.done) it.selected = Math.abs(it.newRec) > 0.01; });
  renderValueDiffModalRows();
});

document.getElementById("btn-val-diff-apply")?.addEventListener("click", () => {
  const toApply = _valDiffItems.filter(it => !it.done && it.selected);
  if (!toApply.length) return;
  toApply.forEach(it => {
    applySingleOrderRecebido(it.order, it.newRec);
    it.done = true;
    it.selected = false;
  });
  refreshAfterValueDiff();
  appendLog(`[Revisão] ${toApply.length} pedido(s) tiveram o Recebido atualizado.`);
  if (_valDiffItems.every(it => it.done)) {
    closeValueDiffModal();
  } else {
    renderValueDiffModalRows();
  }
});

document.getElementById("val-diff-tbody")?.addEventListener("change", e => {
  const editInp = e.target.closest("input[data-val-diff-edit]");
  if (editInp) {
    const idx = Number(editInp.dataset.valDiffEdit);
    const it = _valDiffItems.find(x => x.idx === idx);
    if (it) {
      it.newRec = parseNumber(editInp.value);
      editInp.value = formatBRL(it.newRec);
      renderValueDiffModalRows();
    }
    return;
  }
  const chk = e.target.closest("input[data-val-diff-chk]");
  if (!chk) return;
  const idx = Number(chk.dataset.valDiffChk);
  const it = _valDiffItems.find(x => x.idx === idx);
  if (it) {
    it.selected = chk.checked;
    renderValueDiffModalRows();
  }
});

document.getElementById("val-diff-tbody")?.addEventListener("click", e => {
  const copyBtn = e.target.closest("[data-val-diff-copy]");
  if (copyBtn) {
    const ped = copyBtn.dataset.valDiffCopy;
    if (ped) {
      navigator.clipboard.writeText(ped).then(() => setSaveToast("saved", `Pedido ${ped} copiado!`)).catch(() => {});
    }
    return;
  }
  const laterBtn = e.target.closest("[data-val-diff-later]");
  if (laterBtn) {
    const idx = Number(laterBtn.dataset.valDiffLater);
    const it = _valDiffItems.find(x => x.idx === idx);
    if (it && !it.done) {
      markOrderReviewLater(it);
      it.done = true;
      it.selected = false;
      if (state.activePlatform) renderPlatformDetail();
      setSaveToast("saved", `Pedido ${it.pedido} marcado como Ver Depois (?)!`);
      if (_valDiffItems.every(x => x.done)) closeValueDiffModal();
      else renderValueDiffModalRows();
    }
    return;
  }
  const accBtn = e.target.closest("[data-val-diff-accept]");
  if (accBtn) {
    const idx = Number(accBtn.dataset.valDiffAccept);
    const it = _valDiffItems.find(x => x.idx === idx);
    if (it && !it.done) {
      applySingleOrderRecebido(it.order, it.newRec);
      it.done = true;
      it.selected = false;
      refreshAfterValueDiff();
      appendLog(`[Revisão] Pedido ${it.pedido} atualizado: ${formatBRL(it.oldRec)} → ${formatBRL(it.newRec)}.`);
      if (_valDiffItems.every(x => x.done)) closeValueDiffModal();
      else renderValueDiffModalRows();
    }
    return;
  }
  const rejBtn = e.target.closest("[data-val-diff-reject]");
  if (rejBtn) {
    const idx = Number(rejBtn.dataset.valDiffReject);
    const it = _valDiffItems.find(x => x.idx === idx);
    if (it && !it.done) {
      it.done = true;
      it.selected = false;
      if (_valDiffItems.every(x => x.done)) closeValueDiffModal();
      else renderValueDiffModalRows();
    }
  }
});


// Modal de relatorio resumido + comissao por plataforma ao clicar no card do usuario
function openUserCommissionModal(userName) {
  const overlay = document.getElementById("chk-viewer-overlay");
  const titleEl = document.getElementById("chk-viewer-title");
  const theadEl = document.getElementById("chk-viewer-thead");
  const tbodyEl = document.getElementById("chk-viewer-tbody");
  const countEl = document.getElementById("chk-viewer-count");
  const searchEl = document.getElementById("chk-viewer-search");
  if (!overlay || !theadEl || !tbodyEl) return;

  const uNorm = String(userName || "").trim().toLowerCase();
  const userPlats = (state.platforms || []).filter(p => String(p.user || "").trim().toLowerCase() === uNorm);
  const platNames = new Set(userPlats.map(p => p.name));

  // Usa exatamente o mesmo calculo da tela inicial de Marketplaces (buildSummaryFromOrders)
  const summaryRows = buildSummaryFromOrders(state.processedOrders || []);
  const summaryByName = {};
  summaryRows.forEach(r => { summaryByName[r.name] = r; });

  const byPlat = {};
  userPlats.forEach(p => {
    if (String(p.name || "").trim().toLowerCase() === "facebook") return;
    const s = summaryByName[p.name];
    byPlat[p.name] = {
      plataforma: p.name,
      qtd: s ? Number(s.qtd || 0) : 0,
      fat: s ? Number(s.faturamento || 0) : 0,
      lucro: s ? Number(s.lucroLiq || 0) : 0,
      comissao: s ? Number(s.comissao || 0) : 0
    };
  });

  // Pedidos do Facebook atribuídos a este vendedor + estatisticas de pedidos negativos/cancelados
  let totalOrders = 0;
  let negProfitCount = 0;
  let negProfitSum = 0;
  let canceledCount = 0;
  let fbRow = null;

  (state.processedOrders || []).forEach(o => {
    if (isGhostEmptyOrder(o)) return;
    const plat = o.marketplace || "";
    const isFb = plat.trim().toLowerCase() === "facebook";
    const sellerNorm = String(o.vendedor || o.situacao || "").trim().toLowerCase();
    const isUserOrder = isFb ? (sellerNorm === uNorm) : platNames.has(plat);
    if (!isUserOrder) return;

    const unid = Number(o.unid || 0);
    const preco = Number(o.preco || 0);
    const rec = Number(o.recebido || 0);
    const lucroLiq = Number(o.lucroLiq || 0);
    const retInfo = state.returnsMap ? state.returnsMap[o.pedido] : null;
    const isCanc = rec <= 0 || (retInfo && /aprovada|autorizada|reembolso|devolucao/i.test(String(retInfo.status || "")));

    totalOrders++;
    if (isCanc) {
      canceledCount++;
    } else if (lucroLiq < 0) {
      negProfitCount++;
      negProfitSum += lucroLiq;
    }

    if (isFb) {
      if (!fbRow) fbRow = { plataforma: "Facebook", qtd: 0, fat: 0, lucro: 0, comissao: 0 };
      const comFb = Number(o.lucroBruto || 0) * 0.25;
      const liqFb = Number(o.lucroBruto || 0) - comFb;
      fbRow.qtd += unid;
      fbRow.fat += preco;
      fbRow.lucro += liqFb;
      fbRow.comissao += comFb;
    }
  });
  if (fbRow) byPlat["Facebook"] = fbRow;

  const rows = Object.values(byPlat).sort((a, b) => b.comissao - a.comissao);
  const totQtd = rows.reduce((s, r) => s + r.qtd, 0);
  const totFat = rows.reduce((s, r) => s + r.fat, 0);
  const totLucro = rows.reduce((s, r) => s + r.lucro, 0);
  const totComPlats = rows.reduce((s, r) => s + r.comissao, 0);
  const uSummary = state._lastUserSummaryMap && Object.values(state._lastUserSummaryMap).find(x => String(x.user || "").trim().toLowerCase() === uNorm);
  const devAntDesc = uSummary ? Number(uSummary.devAntDesc || 0) : 0;
  const comissaoFinal = totComPlats - devAntDesc;
  const avgMargin = totFat > 0 ? totLucro / totFat : 0;
  const ticketMedio = totalOrders > 0 ? totFat / totalOrders : 0;

  if (titleEl) titleEl.textContent = `Relatório & Comissão por Plataforma — ${userName}`;
  if (countEl) {
    countEl.innerHTML = `Margem: <strong class="${getMarginColorClass(avgMargin)}">${formatPct(avgMargin)}</strong> &middot; Ticket: <strong>${formatBRL(ticketMedio)}</strong> &middot; Lucro neg.: <strong class="num-neg">${negProfitCount} (${formatBRL(negProfitSum)})</strong> &middot; Cancel./Devol.: <strong>${canceledCount}</strong>`;
  }
  if (searchEl) searchEl.value = "";
  theadEl.innerHTML = "<th style='text-align:left'>Plataforma</th><th style='text-align:left'>Pedidos</th><th style='text-align:left'>Fat.</th><th style='text-align:left'>Lucro Líq.</th><th style='text-align:left'>Comissão (25%)</th>";

  const devAntRowHtml = devAntDesc > 0
    ? `<tr>
        <td colspan="4" style="text-align:left;color:#f87171"><strong>Desconto — Devoluções do Mês Anterior</strong></td>
        <td style="text-align:left;font-size:14px;font-weight:700" class="num-neg">-${formatBRL(devAntDesc)}</td>
      </tr>`
    : "";

  tbodyEl.innerHTML = rows.length
    ? rows.map(r => `<tr>
        <td style="text-align:left"><strong>${r.plataforma}</strong></td>
        <td style="text-align:left">${r.qtd}</td>
        <td style="text-align:left">${formatBRL(r.fat)}</td>
        <td style="text-align:left" class="${r.lucro < 0 ? "num-neg" : ""}">${formatBRL(r.lucro)}</td>
        <td style="text-align:left;font-size:14px;font-weight:700" class="${r.comissao < 0 ? "num-neg" : "user-card-commission"}">${formatBRL(r.comissao)}</td>
      </tr>`).join("") + `<tr style="border-top:1px solid #334155">
        <td style="text-align:left"><strong>Subtotal Plataformas</strong></td>
        <td style="text-align:left"><strong>${totQtd}</strong></td>
        <td style="text-align:left"><strong>${formatBRL(totFat)}</strong></td>
        <td style="text-align:left" class="${totLucro < 0 ? "num-neg" : ""}"><strong>${formatBRL(totLucro)}</strong></td>
        <td style="text-align:left;font-size:14px" class="${totComPlats < 0 ? "num-neg" : "user-card-commission"}"><strong>${formatBRL(totComPlats)}</strong></td>
      </tr>${devAntRowHtml}<tr class="exec-highlight">
        <td colspan="4" style="text-align:left"><strong>TOTAL FINAL (Card)</strong></td>
        <td style="text-align:left;font-size:15px" class="${comissaoFinal < 0 ? "num-neg" : "user-card-commission"}"><strong>${formatBRL(comissaoFinal)}</strong></td>
      </tr>`
    : `<tr><td colspan="5" class="empty-cell">Nenhuma plataforma vinculada a ${userName}.</td></tr>`;

  overlay.hidden = false;
  overlay.style.display = "flex";
}

document.addEventListener("click", e => {
  const card = e.target.closest("[data-user-commission-card]");
  if (!card) return;
  openUserCommissionModal(card.dataset.userCommissionCard);
});


// Restaura plataforma Facebook sem responsavel especifico caso tenha sido excluida acidentalmente
(function ensureFacebookPlatformRestored() {
  if (!Array.isArray(state.platforms)) return;
  const idx = state.platforms.findIndex(p => String(p.name || "").trim().toLowerCase() === "facebook");
  if (idx === -1) {
    state.platforms.unshift({ name: "Facebook", user: "", bg: "#2f5597", color: "#ffffff" });
    saveToLocalStorage();
    if (typeof refreshUI === "function") refreshUI();
  } else if (!localStorage.getItem("jbc_fb_no_user_v1")) {
    state.platforms[idx].user = "";
    try { localStorage.setItem("jbc_fb_no_user_v1", "1"); } catch (_) {}
    saveToLocalStorage();
    if (typeof refreshUI === "function") refreshUI();
  }
})();


// Permite remover o selo "?" (Ver Depois) ao clicar nele apos conferir o pedido
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-clear-review-later]");
  if (!btn) return;
  const ped = btn.dataset.clearReviewLater;
  if (!ped) return;
  if (!confirm(`Remover o selo "?" (Ver Depois) do pedido ${ped}?`)) return;
  const map = getReviewLaterMap();
  delete map[ped];
  saveReviewLaterMap();
  if (state.activePlatform) renderPlatformDetail();
});


// Limpa automaticamente falsos positivos do selo "?" (Ver Depois): Shopee Acelera e linhas R$ 0,00 do Mercado Livre
(function cleanReviewLaterFalsePositives() {
  const map = getReviewLaterMap();
  const revMap = getReviewedOrdersMap();
  let changed = false;
  Object.entries(map).forEach(([ped, info]) => {
    if (!info) return;
    if (revMap[ped]) {
      delete map[ped];
      changed = true;
      return;
    }
    const isMlZero = /mercado\s*livre/i.test(info.plataforma || "") && Number(info.newRec || 0) === 0 && Number(info.oldRec || 0) > 0;
    const acel = state.shopeeAceleraMap && state.shopeeAceleraMap[ped];
    const isAcelDiff = Boolean(acel && Math.abs((Number(info.newRec || 0) - Number(info.oldRec || 0)) - Number(acel.taxaServico || 0)) <= 0.05);
    if (isMlZero || isAcelDiff) {
      delete map[ped];
      changed = true;
    }
  });
  if (changed) {
    saveReviewLaterMap();
    if (state.activePlatform) renderPlatformDetail();
  }
})();


// Filtro de linhas fantasmas (sem pedido, preco 0 e recebido 0) + Barra de Revisao de Pedidos
function isGhostEmptyOrder(o) {
  if (!o) return true;
  const ped = String(o.pedido || "").trim();
  const sku = String(o.produto || "").trim();
  const noSku = !sku || sku === "(SKU não encontrado)";
  return !ped && Number(o.preco || 0) === 0 && Number(o.recebido || 0) === 0 && noSku;
}

function getReviewedOrdersMap() {
  if (!state.reviewedOrdersMap) {
    try {
      state.reviewedOrdersMap = JSON.parse(localStorage.getItem("jbc_reviewed_orders_v1") || "{}") || {};
    } catch (_) {
      state.reviewedOrdersMap = {};
    }
  }
  return state.reviewedOrdersMap;
}

function markOrderReviewed(pedido) {
  if (!pedido) return;
  const map = getReviewedOrdersMap();
  map[pedido] = true;
  try {
    localStorage.setItem("jbc_reviewed_orders_v1", JSON.stringify(map));
  } catch (_) {}
  // Remove automaticamente o selo "?" (Ver Depois) ao revisar o pedido
  const laterMap = getReviewLaterMap();
  if (laterMap[pedido]) {
    delete laterMap[pedido];
    saveReviewLaterMap();
  }
}

function orderHasReviewFlag(o, isPlatformSkuFn) {
  if (!o || !o.pedido) return false;
  const revLater = Boolean(getReviewLaterMap()[o.pedido]);
  const missingSku = typeof isMissingSku === "function" ? isMissingSku(o) : (!o.produto || o.produto === "(SKU não encontrado)");
  const platSku = typeof isPlatformSkuFn === "function" ? isPlatformSkuFn(o) : Boolean(o.skuFromPlatform);
  const entL = String(o.entrega || "").toLowerCase();
  const isDirectOrFlex = entL.includes("entrega direta") || entL.includes("flex");
  const hasM10 = Boolean(state.m10AppliedMap && state.m10AppliedMap[o.pedido]);
  const hasEP = Boolean((state.envioProprioApplied && state.envioProprioApplied[o.pedido]) || (state.noteData && state.noteData.envioProprioMap && state.noteData.envioProprioMap[o.pedido]));
  const missingM10 = isDirectOrFlex && !hasM10 && !hasEP;
  return revLater || missingSku || platSku || missingM10;
}

function orderNeedsReview(o, isPlatformSkuFn) {
  if (!orderHasReviewFlag(o, isPlatformSkuFn)) return false;
  if (state.returnsMap && state.returnsMap[o.pedido] && state.returnsMap[o.pedido].checked) return false;
  return !Boolean(getReviewedOrdersMap()[o.pedido]);
}

document.addEventListener("click", e => {
  if (e.target.closest("#btn-toggle-detail-review")) {
    state.detailOnlyReview = !state.detailOnlyReview;
    if (state.activePlatform) renderPlatformDetail();
  }
});


// Excluir copia duplicada direto da tabela da plataforma (e sincronizar com Google Sheets)
document.addEventListener("click", async e => {
  const btn = e.target.closest("[data-delete-dup-order]");
  if (!btn) return;
  const idx = Number(btn.dataset.deleteDupOrder);
  const order = state.processedOrders && state.processedOrders[idx];
  if (!order) return;
  if (!confirm(`Excluir esta cópia duplicada do pedido ${order.pedido}?`)) return;

  const ped = order.pedido;
  const rowIndex = order.rowIndex || 0;
  state.processedOrders.splice(idx, 1);

  // Atualiza flag de duplicado nas copias restantes do mesmo pedido
  if (ped) {
    const same = state.processedOrders.filter(o => o.pedido === ped);
    if (same.length <= 1) {
      same.forEach(o => { o.duplicado = ""; });
    }
  }

  saveToLocalStorage();
  renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
  renderOverviewPage();
  if (state.activePlatform) renderPlatformDetail();

  if (state.gasUrl) {
    setSaveToast("saving", `Excluindo cópia duplicada de ${ped} na planilha...`, 40);
    try {
      const res = await fetch(state.gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "deleteOrder",
          sheet: state.activeMonth || "Jan",
          rowIndex,
          pedido: ped || ""
        })
      });
      const data = await res.json();
      if (data && data.ok) {
        setSaveToast("saved", `Cópia duplicada de ${ped} excluída na planilha!`);
      } else {
        setSaveToast("error", `Excluído localmente (reimplante o Apps Script para excluir no Sheets).`);
      }
    } catch (_) {
      setSaveToast("error", `Excluído localmente (erro de rede ao excluir no Sheets).`);
    }
  }
});


// Corrige pedidos onde o frete M10 foi descontado em duplicidade (ex: Recebido original -12,99 e Frete M10 -12,99 -> -25,98)
(function fixDoubleAppliedM10() {
  if (!state.m10AppliedMap || !Array.isArray(state.processedOrders)) return;
  let fixed = false;
  state.processedOrders.forEach(o => {
    const m10 = o.pedido && state.m10AppliedMap[o.pedido];
    if (!m10) return;
    const frete = Number(m10.freteM10 || 0);
    if (frete > 0 && Math.abs(Number(m10.originalRecebido || 0) + frete) < 0.02) {
      m10.originalRecebido = 0;
      o.recebido = -frete;
      recalcOrderMetrics(o);
      fixed = true;
    }
  });
  if (fixed) {
    saveToLocalStorage();
    if (typeof refreshUI === "function") refreshUI();
  }
})();


// Edicao direta do Imposto no Termometro da Taxa de Precificacao
document.addEventListener("change", e => {
  const inp = e.target.closest("#input-thermometer-imposto");
  if (!inp) return;
  const val = Math.max(0, parseNumber(inp.value));
  try {
    const map = JSON.parse(localStorage.getItem("jbc_manual_imposto_v1") || "{}") || {};
    map[state.activeMonth || "Dez26"] = val;
    localStorage.setItem("jbc_manual_imposto_v1", JSON.stringify(map));
  } catch (_) {}
  inp.value = formatBRL(val);
  renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
  renderOverviewPage();
  if (state.activePlatform) renderPlatformDetail();
  setSaveToast("saved", `Imposto atualizado para ${formatBRL(val)} (rateio até R$ 4.000,00 nos pedidos).`);
});

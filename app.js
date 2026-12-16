// =========================================================
// Financeiro JBC ELETRO — Regras de Negocio e Dashboard
// =========================================================

const PLATFORMS = [
  { name: "Facebook", bg: "#2f5597", color: "#ffffff" },
  { name: "Mercado Livre JBC", bg: "#fff200", color: "#111111" },
  { name: "Mercado Livre Jeremias", bg: "#f2c94c", color: "#111111" },
  { name: "Mercado Livre Izabela", bg: "#f7dc6f", color: "#111111" },
  { name: "Shopee JBC", bg: "#f44336", color: "#ffffff" },
  { name: "Shopee Allyson", bg: "#ff6d00", color: "#ffffff" },
  { name: "Shopee Izabela", bg: "#ff6d00", color: "#ffffff" },
  { name: "Shopee Jeremias", bg: "#994d00", color: "#ffffff" },
  { name: "Shopee Johnathan", bg: "#d96b6b", color: "#ffffff" },
  { name: "Amazon JBC", bg: "#424242", color: "#ffffff" },
  { name: "Amazon Allyson", bg: "#1a1446", color: "#ffffff" },
  { name: "Amazon Jeremias", bg: "#1a1a1a", color: "#ffffff" },
  { name: "Magalu JBC", bg: "#0099ff", color: "#ffffff" },
  { name: "Magalu Jeremias", bg: "#3b82f6", color: "#ffffff" }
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
  { name: "Magalu JBC", faturamento: 10142.29, descontos: 140.88, recebido: 6266.32, lucroBruto: 478.37, comissao: 119.59, lucroLiq: 358.78, qtd: 22 },
  { name: "Magalu Jeremias", faturamento: 7774.48, descontos: 115.27, recebido: 4657.86, lucroBruto: -51.81, comissao: -12.95, lucroLiq: -38.86, qtd: 18 }
];

// Estado da aplicacao
const state = {
  costMap: {},        // { sku_normalizado: custo }
  existingOrders: new Set(),
  incomeRows: [],
  salesMap: {},       // { cod_pedido: { sku, loja } }
  processedOrders: [],
  usingDemo: true
};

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

function parseNumber(val) {
  if (typeof val === "number") return val;
  if (val === null || val === undefined || val === "") return 0;
  let s = String(val).replace(/R\$/g, "").trim();
  if (s.includes(",") && s.includes(".")) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else if (s.includes(",")) {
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
  PLATFORMS.forEach(p => {
    map[p.name] = {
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

  orders.forEach(o => {
    const key = map[o.marketplace] ? o.marketplace : "Shopee JBC";
    const row = map[key];
    row.faturamento += o.preco;
    row.recebido += o.recebido;
    row.lucroBruto += o.lucroBruto;
    row.comissao += o.comissao;
    row.lucroLiq += o.lucroLiq;
    row.qtd += o.unid;
  });

  return PLATFORMS.map(p => map[p.name]);
}

function renderMarketplacesTable(summaryRows) {
  const tbody = document.getElementById("marketplaces-tbody");
  const tfoot = document.getElementById("marketplaces-tfoot");
  tbody.innerHTML = "";

  const totals = {
    faturamento: 0,
    descontos: 0,
    recebido: 0,
    lucroBruto: 0,
    comissao: 0,
    lucroLiq: 0,
    qtd: 0
  };

  summaryRows.forEach((row, idx) => {
    const style = PLATFORMS[idx] || { bg: "#374151", color: "#ffffff" };
    const margem = row.faturamento > 0 ? row.lucroLiq / row.faturamento : 0;

    totals.faturamento += row.faturamento;
    totals.descontos += row.descontos;
    totals.recebido += row.recebido;
    totals.lucroBruto += row.lucroBruto;
    totals.comissao += row.comissao;
    totals.lucroLiq += row.lucroLiq;
    totals.qtd += row.qtd;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="cell-platform" style="background:${style.bg};color:${style.color}">${row.name}</td>
      <td class="cell-margin" style="background:${style.bg};color:${style.color}">${formatPct(margem)}</td>
      <td>${formatBRL(row.faturamento)}</td>
      <td>${formatBRL(row.descontos, true)}</td>
      <td>${formatBRL(row.recebido)}</td>
      <td class="${row.lucroBruto < 0 ? "num-neg" : ""}">${formatBRL(row.lucroBruto)}</td>
      <td class="${row.comissao < 0 ? "num-neg" : ""}">${formatBRL(row.comissao, row.name === "Facebook")}</td>
      <td class="${row.lucroLiq < 0 ? "num-neg" : ""}">${formatBRL(row.lucroLiq)}</td>
      <td>${row.qtd}</td>
    `;
    tbody.appendChild(tr);
  });

  const totalMargem = totals.faturamento > 0 ? totals.lucroLiq / totals.faturamento : 0;
  tfoot.innerHTML = `
    <td>TOTAL</td>
    <td>${formatPct(totalMargem)}</td>
    <td>${formatBRL(totals.faturamento)}</td>
    <td>${formatBRL(totals.descontos)}</td>
    <td>${formatBRL(totals.recebido)}</td>
    <td>${formatBRL(totals.lucroBruto)}</td>
    <td>${formatBRL(totals.comissao)}</td>
    <td>${formatBRL(totals.lucroLiq)}</td>
    <td>${totals.qtd}</td>
  `;
}

// =========================================================
// LEITURA DE PLANILHAS (REFERENCIA POR CABECALHO)
// =========================================================
function readWorkbook(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = new Uint8Array(e.target.result);
        const wb = XLSX.read(data, { type: "array" });
        resolve(wb);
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

// 1. Planilha Base (Custos S:T + Pedidos existentes)
document.getElementById("file-base").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById("status-base");
  try {
    const wb = await readWorkbook(file);
    const sheetName = wb.SheetNames.includes("Jan") ? "Jan" : wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

    state.costMap = {};
    state.existingOrders = new Set();

    // Extrai custos das colunas S (18) e T (19) ou por cabecalho SKU/Custo
    for (let r = 0; r < rows.length; r++) {
      const sku = String(rows[r][18] || "").trim();
      const cost = parseNumber(rows[r][19]);
      if (sku && cost > 0) {
        state.costMap[sku.toLowerCase()] = cost;
      }
    }

    // Extrai pedidos existentes por cabecalho "Pedido"
    const headerInfo = findHeaderRow(rows, ["pedido", "preco", "recebido"]);
    if (headerInfo) {
      const idxPedido = colIndexByHeader(headerInfo.headers, ["pedido"]);
      for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
        const pid = cleanOrderId(rows[r][idxPedido]);
        if (pid) state.existingOrders.add(pid);
      }
    }

    const skuCount = Object.keys(state.costMap).length;
    statusEl.textContent = `Carregado: ${skuCount} SKUs com custo e ${state.existingOrders.size} pedidos existentes.`;
    statusEl.classList.add("ok");
    appendLog(`[Base] ${file.name} carregada (${skuCount} SKUs, ${state.existingOrders.size} pedidos na base).`);
  } catch (err) {
    statusEl.textContent = `Erro ao ler arquivo: ${err.message}`;
  }
});

// 2. Planilha Income (Shopee / aba Renda)
document.getElementById("file-income").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById("status-income");
  try {
    const wb = await readWorkbook(file);
    const sheetName = wb.SheetNames.find(n => normalizeHeader(n).includes("renda")) || wb.SheetNames[0];
    const ws = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });

    const headerInfo = findHeaderRow(rows, ["ver", "iddopedido"]);
    if (!headerInfo) {
      throw new Error("Cabeçalhos 'Ver' e 'ID do pedido' não encontrados na aba Renda.");
    }

    const h = headerInfo.headers;
    const idxVer = colIndexByHeader(h, ["ver"]);
    const idxPedido = colIndexByHeader(h, ["iddopedido"]);
    const idxPreco = colIndexByHeader(h, ["precodoproduto"]);
    const idxRecebido = colIndexByHeader(h, ["quantiatotallancada"]);
    const idxEntrega = colIndexByHeader(h, ["nomedatransportadora"]);
    const idxQtd = colIndexByHeader(h, ["quantidade", "qtd"]);

    const parsed = [];
    for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
      const row = rows[r];
      const ver = String(row[idxVer] || "").trim().toLowerCase();
      if (ver !== "sku") continue; // Regra: apenas linhas Sku

      const pedido = cleanOrderId(row[idxPedido]);
      if (!pedido) continue;

      parsed.push({
        pedido,
        preco: parseNumber(row[idxPreco]),
        recebido: parseNumber(row[idxRecebido]),
        entrega: String(row[idxEntrega] || "").trim(),
        unid: idxQtd !== -1 && parseNumber(row[idxQtd]) > 0 ? parseNumber(row[idxQtd]) : 1
      });
    }

    state.incomeRows = parsed;
    statusEl.textContent = `Carregado: ${parsed.length} linhas de SKU encontradas na aba "${sheetName}".`;
    statusEl.classList.add("ok");
    appendLog(`[Income] ${file.name} carregada (${parsed.length} pedidos do tipo Sku).`);
  } catch (err) {
    statusEl.textContent = `Erro ao ler Income: ${err.message}`;
  }
});

// 3. Planilha de Vendas CSV/XLSX (PROCV SKU PRODUTO)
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

    state.salesMap = {};
    let count = 0;
    for (let r = headerInfo.rowIndex + 1; r < rows.length; r++) {
      const cod = cleanOrderId(rows[r][idxCod]);
      if (!cod) continue;
      state.salesMap[cod] = {
        sku: String(rows[r][idxSku] || "").trim(),
        loja: idxLoja !== -1 ? String(rows[r][idxLoja] || "").trim() : "Shopee JBC"
      };
      count++;
    }

    statusEl.textContent = `Carregado: ${count} pedidos indexados para PROCV de SKU.`;
    statusEl.classList.add("ok");
    appendLog(`[Vendas] ${file.name} carregada (${count} pedidos para PROCV).`);
  } catch (err) {
    statusEl.textContent = `Erro ao ler Vendas: ${err.message}`;
  }
});

// =========================================================
// PROCESSAMENTO (REGRAS DE NEGOCIO)
// =========================================================
document.getElementById("btn-process").addEventListener("click", () => {
  if (!state.incomeRows.length) {
    appendLog("[Aviso] Carregue pelo menos a planilha Income (Shopee) antes de processar.");
    return;
  }

  // Contagem de ocorrencias para regra de duplicidade (X vermelho)
  const counts = {};
  state.incomeRows.forEach(r => {
    counts[r.pedido] = (counts[r.pedido] || 0) + 1;
  });

  let skuMatched = 0;
  let dupCount = 0;

  const processed = state.incomeRows.map(r => {
    const sale = state.salesMap[r.pedido];
    const sku = sale ? sale.sku : "";
    const marketplace = sale && sale.loja ? sale.loja : "Shopee JBC";
    if (sku) skuMatched++;

    const isDup = counts[r.pedido] >= 2 || state.existingOrders.has(r.pedido);
    if (isDup) dupCount++;

    // PROCV custo (D; S:T; 2; 0)
    const custoUnit = sku ? (state.costMap[sku.toLowerCase()] || 0) : 0;

    // Lucro Bruto (G) = Recebido (F) - (Unid (C) * Custo)
    const lucroBruto = r.recebido - (r.unid * custoUnit);

    // Comissao (H) = 25% de G; se G < 0, H = G
    const comissao = lucroBruto < 0 ? lucroBruto : lucroBruto * 0.25;

    // Lucro Liq (I) = G - H
    const lucroLiq = lucroBruto - comissao;

    // Margem (N) = I / E
    const margem = r.preco > 0 ? lucroLiq / r.preco : 0;

    return {
      duplicado: isDup ? "X" : "",
      marketplace,
      unid: r.unid,
      produto: sku || "(SKU não encontrado)",
      preco: r.preco,
      recebido: r.recebido,
      custoUnit,
      lucroBruto,
      comissao,
      lucroLiq,
      pedido: r.pedido,
      entrega: r.entrega,
      margem
    };
  });

  state.processedOrders = processed;
  state.usingDemo = false;
  saveToLocalStorage();
  refreshUI();

  appendLog(
    `[OK] Processados ${processed.length} pedidos | SKUs encontrados: ${skuMatched} | Duplicados (X): ${dupCount}.`
  );
  switchTab("dashboard");
});

// =========================================================
// RENDERIZACAO DE PEDIDOS E FILTROS
// =========================================================
function renderOrdersTable() {
  const tbody = document.getElementById("orders-tbody");
  const search = document.getElementById("filter-search").value.trim().toLowerCase();
  const mkt = document.getElementById("filter-marketplace").value;
  const onlyDup = document.getElementById("filter-duplicates").checked;

  const filtered = state.processedOrders.filter(o => {
    if (mkt && o.marketplace !== mkt) return false;
    if (onlyDup && o.duplicado !== "X") return false;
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
    .map(
      o => `
      <tr class="${o.duplicado === "X" ? "row-dup" : ""}">
        <td style="text-align:center"><span class="dup-x">${o.duplicado}</span></td>
        <td>${o.marketplace}</td>
        <td style="text-align:center">${o.unid}</td>
        <td>${o.produto}</td>
        <td>${formatBRL(o.preco)}</td>
        <td>${formatBRL(o.recebido)}</td>
        <td>${formatBRL(o.custoUnit)}</td>
        <td class="${o.lucroBruto < 0 ? "num-neg" : ""}">${formatBRL(o.lucroBruto)}</td>
        <td class="${o.comissao < 0 ? "num-neg" : ""}">${formatBRL(o.comissao)}</td>
        <td class="${o.lucroLiq < 0 ? "num-neg" : ""}">${formatBRL(o.lucroLiq)}</td>
        <td><code>${o.pedido}</code></td>
        <td>${o.entrega}</td>
        <td>${formatPct(o.margem)}</td>
      </tr>
    `
    )
    .join("");
}

function populateMarketplaceFilter() {
  const select = document.getElementById("filter-marketplace");
  select.innerHTML = `<option value="">Todos os Marketplaces</option>`;
  PLATFORMS.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.name;
    opt.textContent = p.name;
    select.appendChild(opt);
  });
}

// =========================================================
// EXPORTACAO XLSX
// =========================================================
document.getElementById("btn-export-summary").addEventListener("click", () => {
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
});

// =========================================================
// PERSISTENCIA E NAVEGACAO
// =========================================================
function saveToLocalStorage() {
  try {
    localStorage.setItem("jbc_processed_orders", JSON.stringify(state.processedOrders));
  } catch (_) {}
}

function loadFromLocalStorage() {
  try {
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
  document.getElementById("orders-count").textContent = state.processedOrders.length;
  const pill = document.getElementById("data-source-pill");

  if (state.usingDemo) {
    pill.innerHTML = `Exibindo <strong>dados de demonstração</strong> — importe suas planilhas na aba <strong>Importar Planilhas</strong>`;
    renderMarketplacesTable(DEMO_SUMMARY);
  } else {
    pill.innerHTML = `Exibindo <strong>${state.processedOrders.length} pedidos processados</strong> das suas planilhas`;
    renderMarketplacesTable(buildSummaryFromOrders(state.processedOrders));
  }
  renderOrdersTable();
}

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
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("btn-load-demo").addEventListener("click", () => {
  state.usingDemo = true;
  refreshUI();
});

document.getElementById("btn-clear-data").addEventListener("click", () => {
  state.processedOrders = [];
  state.usingDemo = true;
  localStorage.removeItem("jbc_processed_orders");
  refreshUI();
  appendLog("[Limpeza] Dados locais removidos.");
});

document.getElementById("filter-search").addEventListener("input", renderOrdersTable);
document.getElementById("filter-marketplace").addEventListener("change", renderOrdersTable);
document.getElementById("filter-duplicates").addEventListener("change", renderOrdersTable);

// Inicializacao
populateMarketplaceFilter();
loadFromLocalStorage();
refreshUI();

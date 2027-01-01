/**
 * Google Apps Script — Financeiro JBC ELETRO
 * 1) Plataformas_Usuarios (Coluna A = Plataforma, Coluna B = Usuário Responsável)
 * 2) Leitura e edição direta de pedidos na aba mensal (padrão: "Jan"), sempre por cabeçalho.
 */

const PLATFORMS_SHEET_NAME = "PU";
const DEFAULT_ORDERS_SHEET = "Jan";

function normalizeHeader_(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function getOrCreatePlatformsSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(PLATFORMS_SHEET_NAME);
  if (!sheet) {
    // Se ainda existir a aba antiga "Plataformas_Usuarios", renomeia para "PU" sem perder dados
    const legacy = ss.getSheetByName("Plataformas_Usuarios");
    if (legacy) {
      legacy.setName(PLATFORMS_SHEET_NAME);
      return legacy;
    }
    sheet = ss.insertSheet(PLATFORMS_SHEET_NAME);
    sheet.getRange(1, 1, 1, 2).setValues([["Plataforma", "Usuário Responsável"]]);
    sheet.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#5c1133").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, 2);
  }
  return sheet;
}

function findOrdersHeaderRow_(values) {
  const maxScan = Math.min(values.length, 250);
  for (var r = 0; r < maxScan; r++) {
    var rowNorm = values[r].map(normalizeHeader_);
    var hasPedido = rowNorm.indexOf("pedido") !== -1;
    var hasPreco = rowNorm.indexOf("preco") !== -1;
    var hasRecebido = rowNorm.indexOf("recebido") !== -1;
    if (hasPedido && hasPreco && hasRecebido) {
      return { rowIndex: r, headers: rowNorm };
    }
  }
  return null;
}

function parseBrDateMonth_(val) {
  if (val instanceof Date && !isNaN(val.getTime())) {
    return val.getMonth() + 1;
  }
  var s = String(val || "").trim();
  // Formato dd/MM/yyyy ou dd/MM/yyyy HH:mm
  var m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return Number(m[2]);
  return 0;
}

function getPdvOrdersForFacebook_(ss, targetMonth) {
  const sheet = ss.getSheetByName("PDV");
  if (!sheet || sheet.getLastRow() < 2) return [];

  const values = sheet.getDataRange().getValues();
  const h = values[0].map(normalizeHeader_);
  const col = function (name) {
    for (var i = 0; i < h.length; i++) {
      if (h[i] === name || h[i].indexOf(name) !== -1) return i;
    }
    return -1;
  };

  const idxData = col("datahora");
  const idxLocal = col("local");
  const idxVend = col("vendedor");
  const idxQtd = col("qtd");
  const idxSku = col("sku");
  const idxTotal = col("precototal");
  const idxProd = col("produto");
  const idxCom = col("comissao");
  const idxLucro = col("lucro");
  const idxId = col("idvenda");

  const monthToFilter = Number(targetMonth) || 12; // Dezembro por padrao conforme solicitado
  const pdvOrders = [];

  for (var r = 1; r < values.length; r++) {
    var row = values[r];
    var rowMonth = idxData !== -1 ? parseBrDateMonth_(row[idxData]) : 0;
    if (rowMonth !== monthToFilter) continue;

    var qtd = idxQtd !== -1 ? (Number(row[idxQtd]) || 1) : 1;
    var sku = idxSku !== -1 ? String(row[idxSku] || "").trim() : "";
    var prod = idxProd !== -1 ? String(row[idxProd] || "").trim() : "";
    var produtoFinal = sku || prod;
    var precoTotal = idxTotal !== -1 ? (Number(row[idxTotal]) || 0) : 0;
    var comissao = idxCom !== -1 ? (Number(row[idxCom]) || 0) : 0;
    var lucro = idxLucro !== -1 ? (Number(row[idxLucro]) || 0) : 0;
    var local = idxLocal !== -1 ? String(row[idxLocal] || "").trim() : "";
    var vendedor = idxVend !== -1 ? String(row[idxVend] || "").trim() : "";
    var idVenda = idxId !== -1 ? String(row[idxId] || "").trim() : "";
    var dataDdMm = "";
    if (idxData !== -1 && row[idxData]) {
      var rawDt = row[idxData];
      if (rawDt instanceof Date && !isNaN(rawDt.getTime())) {
        var dd = ("0" + rawDt.getDate()).slice(-2);
        var mm = ("0" + (rawDt.getMonth() + 1)).slice(-2);
        dataDdMm = dd + "/" + mm;
      } else {
        var mDt = String(rawDt).match(/(\d{1,2})\/(\d{1,2})/);
        if (mDt) dataDdMm = ("0" + mDt[1]).slice(-2) + "/" + ("0" + mDt[2]).slice(-2);
      }
    }

    if (!produtoFinal && !precoTotal && !idVenda) continue;

    pdvOrders.push({
      sourceSheet: "PDV",
      rowIndex: r + 1,
      duplicado: "",
      marketplace: "Facebook",
      unid: qtd,
      produto: produtoFinal,
      preco: precoTotal,
      recebido: precoTotal,
      custoUnit: 0,
      lucroBruto: lucro,
      comissao: comissao,
      lucroLiq: lucro,
      p: "PAGO",
      pedido: idVenda,
      situacao: vendedor,
      vendedor: vendedor,
      data: dataDdMm,
      entrega: local || "PDV",
      margem: precoTotal > 0 ? lucro / precoTotal : 0
    });
  }

  return pdvOrders;
}

function getOrdersData_(sheetName, pdvMonth) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName || DEFAULT_ORDERS_SHEET) || ss.getSheets()[0];
  const values = sheet.getDataRange().getValues();
  const headerInfo = findOrdersHeaderRow_(values);

  if (!headerInfo) {
    return { ok: false, error: "Cabeçalho da tabela de pedidos não encontrado na aba " + sheet.getName() };
  }

  const h = headerInfo.headers;
  const col = function (name) { return h.indexOf(name); };

  const idxDup = 0;
  const idxMkt = col("marketplace");
  const idxUnid = col("unid");
  const idxProd = col("produto");
  const idxPreco = col("preco");
  const idxRec = col("recebido");
  const idxLucroB = col("lucrobruto");
  const idxCom = col("comissao");
  const idxLucroL = col("lucroliq");
  const idxP = col("p");
  const idxPed = col("pedido");
  const idxSit = col("situacao");
  const idxEnt = col("entrega");
  const idxMarg = col("margem");

  // Tabela de custos S:T (colunas 18 e 19, 0-based) + lista exata de SKUs da coluna S
  const costMap = {};
  const skuList = [];
  const skuSeen = {};
  for (var c = 0; c < values.length; c++) {
    if (values[c].length >= 20) {
      var sku = String(values[c][18] || "").trim();
      var cost = Number(values[c][19]) || 0;
      if (sku && cost > 0) {
        var key = sku.toLowerCase();
        costMap[key] = cost;
        if (!skuSeen[key]) {
          skuSeen[key] = true;
          skuList.push(sku);
        }
      }
    }
  }
  skuList.sort();

  const orders = [];
  for (var r = headerInfo.rowIndex + 1; r < values.length; r++) {
    var row = values[r];
    var mkt = idxMkt !== -1 ? String(row[idxMkt] || "").trim() : "";
    var ped = idxPed !== -1 ? String(row[idxPed] || "").trim() : "";
    var prod = idxProd !== -1 ? String(row[idxProd] || "").trim() : "";
    if (!mkt && !ped && !prod) continue;
    // Facebook passa a ser alimentado pela aba PDV
    if (mkt.toLowerCase() === "facebook") continue;

    var preco = idxPreco !== -1 ? (Number(row[idxPreco]) || 0) : 0;
    var recebido = idxRec !== -1 ? (Number(row[idxRec]) || 0) : 0;
    var lucroBruto = idxLucroB !== -1 ? (Number(row[idxLucroB]) || 0) : 0;
    var comissao = idxCom !== -1 ? (Number(row[idxCom]) || 0) : 0;
    var lucroLiq = idxLucroL !== -1 ? (Number(row[idxLucroL]) || 0) : (lucroBruto - comissao);
    var margem = idxMarg !== -1 && row[idxMarg] !== "" ? (Number(row[idxMarg]) || 0) : (preco > 0 ? lucroLiq / preco : 0);

    orders.push({
      rowIndex: r + 1, // 1-based row na planilha
      duplicado: String(row[idxDup] || "").trim(),
      marketplace: mkt,
      unid: idxUnid !== -1 ? (Number(row[idxUnid]) || 1) : 1,
      produto: prod,
      preco: preco,
      recebido: recebido,
      custoUnit: prod ? (costMap[prod.toLowerCase()] || 0) : 0,
      lucroBruto: lucroBruto,
      comissao: comissao,
      lucroLiq: lucroLiq,
      p: idxP !== -1 ? String(row[idxP] || "").trim() : "",
      pedido: ped,
      situacao: idxSit !== -1 ? String(row[idxSit] || "").trim() : "",
      entrega: idxEnt !== -1 ? String(row[idxEnt] || "").trim() : "",
      margem: margem
    });
  }

  // Anexa os pedidos do Facebook vindos da aba PDV (filtrados pelo mes, padrao Dezembro = 12)
  const pdvOrders = getPdvOrdersForFacebook_(ss, pdvMonth || 12);
  const allOrders = pdvOrders.concat(orders);
  const noteData = getNoteData_(ss, Number(pdvMonth) || 12);
  const returnsList = getReturnsList_(ss);

  return {
    ok: true,
    sheet: sheet.getName(),
    pdvMonth: Number(pdvMonth) || 12,
    pdvCount: pdvOrders.length,
    orders: allOrders,
    costMap: costMap,
    skuList: skuList,
    noteData: noteData,
    returnsList: returnsList
  };
}

function parseNum_(val) {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  if (val === null || val === undefined || val === "") return 0;
  var s = String(val).replace(/R\$/g, "").replace(/\s+/g, "").trim();
  if (s.indexOf(",") !== -1 && s.indexOf(".") !== -1) {
    if (s.lastIndexOf(".") > s.lastIndexOf(",")) s = s.replace(/,/g, "");
    else s = s.replace(/\./g, "").replace(",", ".");
  } else if (s.indexOf(",") !== -1) {
    s = s.replace(",", ".");
  }
  var n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

function getNoteData_(ss, targetMonth) {
  const sheet = ss.getSheetByName("Note");
  if (!sheet) return { notes: [], envioProprioMap: {} };
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { notes: [], envioProprioMap: {} };

  const rawValues = sheet.getRange(1, 1, lastRow, Math.min(sheet.getLastColumn(), 12)).getValues();
  const dispValues = sheet.getRange(1, 1, lastRow, Math.min(sheet.getLastColumn(), 12)).getDisplayValues();
  const h = rawValues[0].map(normalizeHeader_);
  const idxData = h.indexOf("data");
  const idxMarc = h.indexOf("marcador");
  const idxPlat = h.indexOf("plataforma");
  const idxSku = h.indexOf("sku");
  const idxPed = h.indexOf("pedido");
  const idxDesc = h.indexOf("descricao");
  const idxVal = h.indexOf("valor");

  const notes = [];
  const envioProprioMap = {};

  for (var r = 1; r < rawValues.length; r++) {
    var marcador = idxMarc !== -1 ? String(dispValues[r][idxMarc] || "").trim() : "";
    if (!marcador) continue;
    var valRaw = idxVal !== -1 ? rawValues[r][idxVal] : 0;
    var val = parseNum_(valRaw);
    var ped = idxPed !== -1 ? String(dispValues[r][idxPed] || "").trim() : "";
    var plat = idxPlat !== -1 ? String(dispValues[r][idxPlat] || "").trim() : "";
    var sku = idxSku !== -1 ? String(dispValues[r][idxSku] || "").trim() : "";
    var desc = idxDesc !== -1 ? String(dispValues[r][idxDesc] || "").trim() : "";
    var dataDisp = idxData !== -1 ? String(dispValues[r][idxData] || "").trim() : "";
    var dataRaw = idxData !== -1 ? rawValues[r][idxData] : "";

    // Extrai mes (suporta Date, dd/mm e dd/mm/aaaa)
    var rowMonth = 0;
    if (dataRaw instanceof Date && !isNaN(dataRaw)) {
      rowMonth = dataRaw.getMonth() + 1;
    } else if (dataDisp) {
      var mMatch = dataDisp.match(/^\d{1,2}[\/\-](\d{1,2})(?:[\/\-]\d{2,4})?/);
      if (mMatch) rowMonth = Number(mMatch[1]);
    }

    var normMarc = normalizeHeader_(marcador);
    // Indexa Envio Proprio por Pedido (mesmo que de mes anterior, para casar com pedidos liberados no mes)
    if (normMarc.indexOf("envioproprio") !== -1 && ped && val > 0) {
      envioProprioMap[ped] = {
        valor: (envioProprioMap[ped] ? envioProprioMap[ped].valor : 0) + val,
        data: dataDisp,
        plataforma: plat
      };
    }

    if (rowMonth === targetMonth) {
      notes.push({
        data: dataDisp,
        marcador: marcador,
        plataforma: plat,
        sku: sku,
        pedido: ped,
        descricao: desc,
        valor: val
      });
    }
  }

  return { notes: notes, envioProprioMap: envioProprioMap };
}

function getNoteData_(ss, targetMonth) {
  const sheet = ss.getSheetByName("Note");
  if (!sheet) return { notes: [], envioProprioMap: {} };
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { notes: [], envioProprioMap: {} };

  const rawValues = sheet.getRange(1, 1, lastRow, Math.min(sheet.getLastColumn(), 12)).getValues();
  const dispValues = sheet.getRange(1, 1, lastRow, Math.min(sheet.getLastColumn(), 12)).getDisplayValues();
  const h = rawValues[0].map(normalizeHeader_);
  const idxData = h.indexOf("data");
  const idxMarc = h.indexOf("marcador");
  const idxPlat = h.indexOf("plataforma");
  const idxSku = h.indexOf("sku");
  const idxPed = h.indexOf("pedido");
  const idxDesc = h.indexOf("descricao");
  const idxVal = h.indexOf("valor");

  const notes = [];
  const envioProprioMap = {};

  for (var r = 1; r < rawValues.length; r++) {
    var marcador = idxMarc !== -1 ? String(dispValues[r][idxMarc] || "").trim() : "";
    if (!marcador) continue;
    var valRaw = idxVal !== -1 ? rawValues[r][idxVal] : 0;
    var val = parseNum_(valRaw);
    var ped = idxPed !== -1 ? String(dispValues[r][idxPed] || "").trim() : "";
    var plat = idxPlat !== -1 ? String(dispValues[r][idxPlat] || "").trim() : "";
    var sku = idxSku !== -1 ? String(dispValues[r][idxSku] || "").trim() : "";
    var desc = idxDesc !== -1 ? String(dispValues[r][idxDesc] || "").trim() : "";
    var dataDisp = idxData !== -1 ? String(dispValues[r][idxData] || "").trim() : "";
    var dataRaw = idxData !== -1 ? rawValues[r][idxData] : "";

    // Extrai mes (suporta Date, dd/mm e dd/mm/aaaa)
    var rowMonth = 0;
    if (dataRaw instanceof Date && !isNaN(dataRaw)) {
      rowMonth = dataRaw.getMonth() + 1;
    } else if (dataDisp) {
      var mMatch = dataDisp.match(/^\d{1,2}[\/\-](\d{1,2})(?:[\/\-]\d{2,4})?/);
      if (mMatch) rowMonth = Number(mMatch[1]);
    }

    var normMarc = normalizeHeader_(marcador);
    // Indexa Envio Proprio por Pedido (mesmo que de mes anterior, para casar com pedidos liberados no mes)
    if (normMarc.indexOf("envioproprio") !== -1 && ped && val > 0) {
      envioProprioMap[ped] = {
        valor: (envioProprioMap[ped] ? envioProprioMap[ped].valor : 0) + val,
        data: dataDisp,
        plataforma: plat
      };
    }

    if (rowMonth === targetMonth) {
      notes.push({
        data: dataDisp,
        marcador: marcador,
        plataforma: plat,
        sku: sku,
        pedido: ped,
        descricao: desc,
        valor: val
      });
    }
  }

  return { notes: notes, envioProprioMap: envioProprioMap };
}

function deleteOrderInSheet_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = payload.sheet || DEFAULT_ORDERS_SHEET;
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) return { ok: false, error: "Aba não encontrada: " + sheetName };
    const lastRow = sheet.getLastRow();
    const targetPedido = String(payload.pedido || "").trim();
    let rowIndex = Number(payload.rowIndex || 0);

    // Valida se rowIndex bate com o pedido; se nao, procura a ultima ocorrencia do pedido
    if (rowIndex >= 2 && rowIndex <= lastRow && targetPedido) {
      const rowVals = sheet.getRange(rowIndex, 1, 1, sheet.getLastColumn()).getValues()[0];
      const matches = rowVals.some(function (v) { return String(v || "").trim() === targetPedido; });
      if (!matches) rowIndex = 0;
    }
    if ((!rowIndex || rowIndex < 2 || rowIndex > lastRow) && targetPedido) {
      const allVals = sheet.getRange(2, 1, Math.max(0, lastRow - 1), sheet.getLastColumn()).getValues();
      for (var i = allVals.length - 1; i >= 0; i--) {
        if (allVals[i].some(function (v) { return String(v || "").trim() === targetPedido; })) {
          rowIndex = i + 2;
          break;
        }
      }
    }
    if (rowIndex >= 2 && rowIndex <= lastRow) {
      sheet.deleteRow(rowIndex);
      SpreadsheetApp.flush();
      return { ok: true, deletedRow: rowIndex };
    }
    return { ok: false, error: "Linha não encontrada para exclusão" };
  } finally {
    lock.releaseLock();
  }
}

function updateOrderInSheet_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = payload.sheet || DEFAULT_ORDERS_SHEET;
    const sheet = ss.getSheetByName(sheetName) || ss.getSheets()[0];
    const values = sheet.getDataRange().getValues();
    const headerInfo = findOrdersHeaderRow_(values);

    if (!headerInfo) {
      return { ok: false, error: "Cabeçalho não encontrado na aba " + sheet.getName() };
    }

    const h = headerInfo.headers;
    const idxPed = h.indexOf("pedido");
    var targetRow = Number(payload.rowIndex) || 0;

    // Valida se rowIndex bate com o Pedido; senao procura pelo Pedido
    if (targetRow < headerInfo.rowIndex + 2 || targetRow > values.length) {
      targetRow = 0;
    } else if (payload.pedido && idxPed !== -1) {
      var cellPed = String(values[targetRow - 1][idxPed] || "").trim();
      if (cellPed !== String(payload.pedido).trim()) {
        targetRow = 0;
      }
    }

    if (!targetRow && payload.pedido && idxPed !== -1) {
      var wanted = String(payload.pedido).trim();
      for (var r = headerInfo.rowIndex + 1; r < values.length; r++) {
        if (String(values[r][idxPed] || "").trim() === wanted) {
          targetRow = r + 1;
          break;
        }
      }
    }

    if (!targetRow) {
      return { ok: false, error: "Pedido não encontrado na planilha para atualização." };
    }

    // Mapeamento campo -> cabecalho normalizado
    const fieldToHeader = {
      marketplace: "marketplace",
      unid: "unid",
      produto: "produto",
      preco: "preco",
      recebido: "recebido",
      p: "p",
      pedido: "pedido",
      situacao: "situacao",
      entrega: "entrega"
    };

    const fieldLabels = {
      marketplace: "Marketplace",
      unid: "Quantidade",
      produto: "SKU",
      preco: "Preço",
      recebido: "Recebido",
      p: "P",
      pedido: "Pedido",
      situacao: "Situação",
      entrega: "Entrega"
    };

    const idxMkt = h.indexOf("marketplace");
    const mktVal = idxMkt !== -1 ? String(values[targetRow - 1][idxMkt] || "").trim() : "";
    const pedVal = idxPed !== -1 ? String(values[targetRow - 1][idxPed] || "").trim() : String(payload.pedido || "").trim();

    const changes = payload.changes || {};
    var updatedFields = 0;
    const logEntries = [];

    Object.keys(changes).forEach(function (field) {
      var headerKey = fieldToHeader[field];
      if (!headerKey) return;
      var colIdx = h.indexOf(headerKey);
      if (colIdx === -1) return;

      var oldRaw = values[targetRow - 1][colIdx];
      var newRaw = changes[field];
      sheet.getRange(targetRow, colIdx + 1).setValue(newRaw);
      updatedFields++;

      var oldStr = formatLogVal_(field, oldRaw);
      var newStr = formatLogVal_(field, newRaw);
      if (oldStr !== newStr) {
        var colLabel = fieldLabels[field] || field;
        logEntries.push({
          sheet: sheetName,
          plataforma: mktVal || "(Sem plataforma)",
          pedido: pedVal || "(Sem pedido)",
          coluna: colLabel,
          anterior: oldStr,
          posterior: newStr,
          anotacao: "[" + (mktVal || "Plataforma") + "] Pedido " + (pedVal || "-") + " | " + colLabel + " alterado de \"" + oldStr + "\" para \"" + newStr + "\""
        });
      }
    });

    if (logEntries.length > 0) {
      appendAuditLogs_(logEntries);
    }

    SpreadsheetApp.flush();
    return { ok: true, rowIndex: targetRow, updatedFields: updatedFields, logged: logEntries.length };
  } finally {
    lock.releaseLock();
  }
}

function appendOrdersToSheet_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = payload.sheet || DEFAULT_ORDERS_SHEET;
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      return { ok: false, error: "Aba '" + sheetName + "' não encontrada na planilha." };
    }

    const orders = Array.isArray(payload.orders) ? payload.orders : [];
    if (!orders.length) {
      return { ok: true, appended: 0, sheet: sheetName };
    }

    const values = sheet.getDataRange().getValues();
    const headerInfo = findOrdersHeaderRow_(values);
    if (!headerInfo) {
      return { ok: false, error: "Cabeçalho da tabela de pedidos não encontrado na aba " + sheetName };
    }

    const h = headerInfo.headers;
    const col = function (name) { return h.indexOf(name); };

    const idxMkt = col("marketplace");
    const idxUnid = col("unid");
    const idxProd = col("produto");
    const idxPreco = col("preco");
    const idxRec = col("recebido");
    const idxPed = col("pedido");
    const idxEnt = col("entrega");

    // Encontra a primeira linha vazia abaixo do cabecalho (olhando Marketplace e Pedido)
    var lastDataRow = headerInfo.rowIndex + 1; // 1-based
    for (var r = headerInfo.rowIndex + 1; r < values.length; r++) {
      var hasMkt = idxMkt !== -1 && String(values[r][idxMkt] || "").trim() !== "";
      var hasPed = idxPed !== -1 && String(values[r][idxPed] || "").trim() !== "";
      if (hasMkt || hasPed) {
        lastDataRow = r + 1;
      }
    }

    var startRow = lastDataRow + 1;
    var count = orders.length;

    // Mapa de SKUs validos da Coluna S (indice 18) para respeitar a validacao de dados da Coluna D
    const validSkuMap = {};
    for (var sRow = 0; sRow < values.length; sRow++) {
      var sVal = String(values[sRow][18] || "").trim();
      if (sVal) validSkuMap[sVal.toLowerCase()] = sVal;
    }

    // Grava apenas as colunas de entrada por cabecalho, preservando formulas (A, G, H, I, N) e checkboxes (J)
    function writeCol_(colIdx, getter) {
      if (colIdx === -1) return;
      var colVals = orders.map(function (o) { return [getter(o)]; });
      sheet.getRange(startRow, colIdx + 1, count, 1).setValues(colVals);
    }

    writeCol_(idxMkt, function (o) { return o.marketplace || ""; });
    writeCol_(idxUnid, function (o) { return Number(o.unid) || 1; });
    writeCol_(idxProd, function (o) {
      var p = String(o.produto || "").trim();
      if (!p || p === "(SKU não encontrado)") return "";
      return validSkuMap[p.toLowerCase()] || p;
    });
    writeCol_(idxPreco, function (o) { return Number(o.preco) || 0; });
    writeCol_(idxRec, function (o) { return Number(o.recebido) || 0; });
    writeCol_(idxPed, function (o) { return String(o.pedido || ""); });
    writeCol_(idxEnt, function (o) { return o.entrega || ""; });

    SpreadsheetApp.flush();
    return { ok: true, sheet: sheetName, appended: count, startRow: startRow };
  } finally {
    lock.releaseLock();
  }
}

function clearOrdersInSheet_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = payload.sheet || DEFAULT_ORDERS_SHEET;
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      return { ok: false, error: "Aba '" + sheetName + "' não encontrada na planilha." };
    }

    const values = sheet.getDataRange().getValues();
    const headerInfo = findOrdersHeaderRow_(values);
    if (!headerInfo) {
      return { ok: false, error: "Cabeçalho não encontrado na aba " + sheetName };
    }

    const h = headerInfo.headers;
    const col = function (name) { return h.indexOf(name); };
    const startRow = headerInfo.rowIndex + 2; // 1-based primeira linha de dados
    const numRows = sheet.getLastRow() - startRow + 1;
    const targetPlatform = payload.platform ? String(payload.platform).trim().toLowerCase() : "";
    let clearedCount = 0;

    if (numRows > 0) {
      const inputCols = ["marketplace", "produto", "preco", "recebido", "pedido", "situacao", "entrega"];
      if (!targetPlatform) {
        // Limpa todas as linhas (apenas colunas de entrada)
        inputCols.forEach(function (key) {
          var cIdx = col(key);
          if (cIdx !== -1) {
            sheet.getRange(startRow, cIdx + 1, numRows, 1).clearContent();
          }
        });
        clearedCount = numRows;
      } else {
        // Limpa apenas as linhas da plataforma especifica
        const mktColIdx = col("marketplace");
        if (mktColIdx === -1) {
          return { ok: false, error: "Coluna 'Marketplace' não encontrada na aba " + sheetName };
        }
        const mktValues = sheet.getRange(startRow, mktColIdx + 1, numRows, 1).getValues();
        const matchIndices = [];
        for (var i = 0; i < mktValues.length; i++) {
          if (String(mktValues[i][0] || "").trim().toLowerCase() === targetPlatform) {
            matchIndices.push(i);
          }
        }
        clearedCount = matchIndices.length;
        if (matchIndices.length > 0) {
          inputCols.forEach(function (key) {
            var cIdx = col(key);
            if (cIdx === -1) return;
            var range = sheet.getRange(startRow, cIdx + 1, numRows, 1);
            var colVals = range.getValues();
            for (var m = 0; m < matchIndices.length; m++) {
              colVals[matchIndices[m]][0] = "";
            }
            range.setValues(colVals);
          });
        }
      }
    }

    SpreadsheetApp.flush();
    return { ok: true, sheet: sheetName, platform: payload.platform || "TODAS", clearedRows: clearedCount };
  } finally {
    lock.releaseLock();
  }
}

/**
 * GET:
 * - ?action=getOrders&sheet=Jan -> retorna pedidos e custos da aba mensal
 * - padrão -> retorna Plataformas_Usuarios (Coluna A e Coluna B)
 */
const MONTH_SHEETS = ["Dez26", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

function getMonthsSummary_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const results = [];

  MONTH_SHEETS.forEach(function (mName) {
    const sheet = ss.getSheetByName(mName);
    if (!sheet) return;
    const monthNum = mName === "Dez26" ? 12 : (["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"].indexOf(mName) + 1);
    const data = getOrdersData_(mName, monthNum || 12);
    if (!data.ok) return;

    var fat = 0, rec = 0, lucroB = 0, com = 0, lucroL = 0, qtd = 0;
    data.orders.forEach(function (o) {
      fat += o.preco;
      rec += o.recebido;
      lucroB += o.lucroBruto;
      com += o.comissao;
      lucroL += o.lucroLiq;
      qtd += o.unid;
    });

    results.push({
      month: mName,
      monthNum: monthNum || 12,
      qtd: qtd,
      faturamento: +fat.toFixed(2),
      recebido: +rec.toFixed(2),
      lucroBruto: +lucroB.toFixed(2),
      comissao: +com.toFixed(2),
      lucroLiq: +lucroL.toFixed(2),
      margem: fat > 0 ? +(lucroL / fat).toFixed(4) : 0
    });
  });

  return { ok: true, months: results };
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "";

    if (action === "getMonthsSummary") {
      return ContentService
        .createTextOutput(JSON.stringify(getMonthsSummary_()))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "inspectSheet") {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      const sheetName = (e && e.parameter && e.parameter.sheet) ? e.parameter.sheet : "PDV";
      const sheet = ss.getSheetByName(sheetName);
      if (!sheet) {
        return ContentService
          .createTextOutput(JSON.stringify({ ok: false, error: "Aba não encontrada: " + sheetName, sheets: ss.getSheets().map(function (s) { return s.getName(); }) }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      const maxR = Math.min(sheet.getLastRow(), 20);
      const maxC = Math.min(sheet.getLastColumn(), 20);
      const sample = (maxR > 0 && maxC > 0) ? sheet.getRange(1, 1, maxR, maxC).getDisplayValues() : [];
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, sheet: sheetName, lastRow: sheet.getLastRow(), lastCol: sheet.getLastColumn(), sample: sample }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "getLogs") {
      const result = getLogsData_();
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (action === "getOrders") {
      const sheetName = (e && e.parameter && e.parameter.sheet) ? e.parameter.sheet : DEFAULT_ORDERS_SHEET;
      const pdvMonth = (e && e.parameter && e.parameter.pdvMonth) ? e.parameter.pdvMonth : 12;
      const result = getOrdersData_(sheetName, pdvMonth);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getOrCreatePlatformsSheet_();
    const lastRow = sheet.getLastRow();
    const items = [];

    if (lastRow >= 2) {
      const values = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
      values.forEach(function (row) {
        const plataforma = String(row[0] || "").trim();
        const usuario = String(row[1] || "").trim();
        if (plataforma) {
          items.push({ plataforma: plataforma, usuario: usuario });
        }
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, items: items }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * POST:
 * - action === "updateOrder" -> atualiza linha de pedido na aba mensal por cabecalho
 * - padrão -> salva { items: [{ plataforma, usuario }] } em Plataformas_Usuarios
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const payload = JSON.parse(raw);

    if (payload.action === "deleteOrder") {
      const result = deleteOrderInSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "updateOrder") {
      const result = updateOrderInSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "appendOrders") {
      const result = appendOrdersToSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "clearOrders") {
      const result = clearOrdersInSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "replayLogs") {
      const result = replayLogsToSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "saveReturns") {
      const result = saveReturnsToSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (payload.action === "syncExpenses") {
      const result = syncExpensesToSheet_(payload);
      return ContentService
        .createTextOutput(JSON.stringify(result))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const items = Array.isArray(payload.items) ? payload.items : [];
    const sheet = getOrCreatePlatformsSheet_();
    const lastRow = sheet.getLastRow();

    if (lastRow >= 2) {
      sheet.getRange(2, 1, lastRow - 1, 2).clearContent();
    }

    sheet.getRange(1, 1, 1, 2).setValues([["Plataforma", "Usuário Responsável"]]);

    if (items.length > 0) {
      const rows = items.map(function (item) {
        return [
          String(item.plataforma || "").trim(),
          String(item.usuario || "").trim()
        ];
      });
      sheet.getRange(2, 1, rows.length, 2).setValues(rows);
    }

    sheet.autoResizeColumns(1, 2);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, saved: items.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function syncExpensesToSheet_(payload) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = payload.sheet || "Dez26";
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return { ok: false, error: "Aba não encontrada: " + sheetName };

  const expenses = payload.expenses || {};
  const labelMap = {
    "despesapontual": expenses.despesaPontual,
    "retiradafabrica": expenses.retiradaFabrica,
    "entregalocal": expenses.entregaLocal,
    "prejuizo": expenses.prejuizo,
    "juros": expenses.juros,
    "cancelamento": expenses.cancelamento,
    "disputaganha": expenses.disputaGanha,
    "outros": expenses.outros
  };

  const maxRows = Math.min(sheet.getLastRow() || 1, 60);
  const maxCols = Math.min(sheet.getLastColumn() || 1, 26);
  const vals = sheet.getRange(1, 1, maxRows, maxCols).getValues();
  let updated = 0;

  for (let r = 0; r < vals.length; r++) {
    for (let c = 0; c < vals[r].length - 1; c++) {
      const norm = normalizeHeader_(vals[r][c]);
      if (norm && Object.prototype.hasOwnProperty.call(labelMap, norm)) {
        const newVal = labelMap[norm];
        if (typeof newVal === "number" && !isNaN(newVal)) {
          sheet.getRange(r + 1, c + 2).setValue(Number(newVal.toFixed(2)));
          updated++;
        }
      }
    }
  }

  return { ok: true, sheet: sheetName, updated: updated };
}

// =========================================================
// REGISTRO DE ALTERACOES (ABA "R")
// =========================================================
const LOG_SHEET_NAME = "R";

function getOrCreateLogSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(LOG_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(LOG_SHEET_NAME);
    sheet.getRange(1, 1, 1, 9).setValues([[
      "ID", "Data/Hora", "Mês", "Plataforma", "Pedido", "Coluna", "Dado Anterior", "Dado Posterior", "Anotação"
    ]]);
    sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 9).setValues([[
      "ID", "Data/Hora", "Mês", "Plataforma", "Pedido", "Coluna", "Dado Anterior", "Dado Posterior", "Anotação"
    ]]);
    sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatLogVal_(field, val) {
  if (val === null || val === undefined || val === "") return "(vazio)";
  if (field === "preco" || field === "recebido") {
    var num = typeof val === "number" ? val : Number(String(val).replace(/[^\d.,-]/g, "").replace(",", "."));
    if (!isNaN(num)) {
      return "R$ " + num.toFixed(2).replace(".", ",");
    }
  }
  if (field === "p") {
    if (val === true || String(val).toUpperCase() === "TRUE" || String(val).toUpperCase() === "PAGO") return "PAGO";
    return "NÃO PAGO";
  }
  return String(val).trim();
}

function appendAuditLogs_(entries) {
  if (!entries || !entries.length) return;
  const sheet = getOrCreateLogSheet_();
  const nowStr = Utilities.formatDate(new Date(), "America/Sao_Paulo", "dd/MM/yyyy HH:mm:ss");
  const rows = entries.map(function (e) {
    var randId = "R-" + Utilities.getUuid().replace(/-/g, "").slice(0, 8).toUpperCase();
    return [
      randId,
      nowStr,
      e.sheet || "",
      e.plataforma || "",
      e.pedido || "",
      e.coluna || "",
      e.anterior || "",
      e.posterior || "",
      e.anotacao || ""
    ];
  });
  const startRow = sheet.getLastRow() + 1;
  sheet.getRange(startRow, 1, rows.length, 9).setValues(rows);
}

function getLogsData_() {
  const sheet = getOrCreateLogSheet_();
  const lastRow = sheet.getLastRow();
  const logs = [];
  if (lastRow >= 2) {
    const vals = sheet.getRange(2, 1, lastRow - 1, 9).getDisplayValues();
    for (var i = vals.length - 1; i >= 0; i--) {
      var r = vals[i];
      if (!r[0] && !r[8]) continue;
      logs.push({
        id: r[0],
        dataHora: r[1],
        mes: r[2],
        plataforma: r[3],
        pedido: r[4],
        coluna: r[5],
        anterior: r[6],
        posterior: r[7],
        anotacao: r[8]
      });
    }
  }
  return { ok: true, logs: logs };
}

function replayLogsToSheet_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = payload.sheet || DEFAULT_ORDERS_SHEET;
    const sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      return { ok: false, error: "Aba '" + sheetName + "' não encontrada na planilha." };
    }

    const logSheet = getOrCreateLogSheet_();
    const logLastRow = logSheet.getLastRow();
    if (logLastRow < 2) {
      return { ok: true, applied: 0, message: "Nenhum registro encontrado na aba R." };
    }

    const values = sheet.getDataRange().getValues();
    const headerInfo = findOrdersHeaderRow_(values);
    if (!headerInfo) {
      return { ok: false, error: "Cabeçalho não encontrado na aba " + sheetName };
    }

    const h = headerInfo.headers;
    const idxPed = h.indexOf("pedido");
    if (idxPed === -1) {
      return { ok: false, error: "Coluna 'Pedido' não encontrada na aba " + sheetName };
    }

    // Mapeia pedido -> indice de linha (1-based)
    const pedidoToRow = {};
    for (var r = headerInfo.rowIndex + 1; r < values.length; r++) {
      var ped = String(values[r][idxPed] || "").trim();
      if (ped && !pedidoToRow[ped]) {
        pedidoToRow[ped] = r + 1;
      }
    }

    const labelToHeader = {
      "marketplace": "marketplace",
      "quantidade": "unid",
      "unid": "unid",
      "sku": "produto",
      "produto": "produto",
      "preço": "preco",
      "preco": "preco",
      "recebido": "recebido",
      "p": "p",
      "pedido": "pedido",
      "situação": "situacao",
      "situacao": "situacao",
      "entrega": "entrega"
    };

    const logVals = logSheet.getRange(2, 1, logLastRow - 1, 9).getDisplayValues();
    var applied = 0;

    for (var i = 0; i < logVals.length; i++) {
      var rowLog = logVals[i];
      var logMes = String(rowLog[2] || "").trim();
      if (logMes && logMes.toLowerCase() !== sheetName.toLowerCase()) continue;

      var logPed = String(rowLog[4] || "").trim();
      var logCol = String(rowLog[5] || "").trim().toLowerCase();
      var logPost = String(rowLog[7] || "").trim();

      var targetRow = pedidoToRow[logPed];
      var headerKey = labelToHeader[logCol];
      if (!targetRow || !headerKey) continue;

      var colIdx = h.indexOf(headerKey);
      if (colIdx === -1) continue;

      var parsedVal = logPost === "(vazio)" ? "" : logPost;
      if (headerKey === "preco" || headerKey === "recebido" || headerKey === "unid") {
        var num = Number(String(logPost).replace(/[^\d.,-]/g, "").replace(/\./g, "").replace(",", "."));
        if (!isNaN(num)) parsedVal = num;
      } else if (headerKey === "p") {
        parsedVal = logPost.toUpperCase() === "PAGO" || logPost.toUpperCase() === "TRUE";
      }

      sheet.getRange(targetRow, colIdx + 1).setValue(parsedVal);
      applied++;
    }

    SpreadsheetApp.flush();
    return { ok: true, sheet: sheetName, applied: applied };
  } finally {
    lock.releaseLock();
  }
}

// =========================================================
// DEVOLUCOES (ABA "D")
// =========================================================
const RETURNS_SHEET_NAME = "D";

function getOrCreateReturnsSheet_(ss) {
  var sheet = ss.getSheetByName(RETURNS_SHEET_NAME);
  var headers = ["Mês", "Pedido", "Plataforma", "SKU", "Status", "Solução", "Motivo", "Valor Planilha", "Check"];
  if (!sheet) {
    sheet = ss.insertSheet(RETURNS_SHEET_NAME);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  } else if (String(sheet.getRange(1, 9).getValue() || "").trim() !== "Check") {
    sheet.getRange(1, 9).setValue("Check").setFontWeight("bold");
  }
  return sheet;
}

function getReturnsList_(ss) {
  var sheet = getOrCreateReturnsSheet_(ss);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var vals = sheet.getRange(2, 1, sheet.getLastRow() - 1, 9).getValues();
  var list = [];
  for (var i = 0; i < vals.length; i++) {
    var r = vals[i];
    var ped = String(r[1] || "").trim();
    if (!ped) continue;
    var chkRaw = r[8];
    var isChecked = chkRaw === true || String(chkRaw || "").trim().toUpperCase() === "TRUE" || String(chkRaw || "").trim().toUpperCase() === "OK";
    list.push({
      mes: String(r[0] || "").trim(),
      pedido: ped,
      plataforma: String(r[2] || "").trim(),
      sku: String(r[3] || "").trim(),
      status: String(r[4] || "").trim(),
      solucao: String(r[5] || "").trim(),
      motivo: String(r[6] || "").trim(),
      valorPlanilha: parseNum_(r[7]),
      checked: isChecked
    });
  }
  return list;
}

function saveReturnsToSheet_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateReturnsSheet_(ss);
    const items = Array.isArray(payload.returns) ? payload.returns : [];
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      sheet.getRange(2, 1, lastRow - 1, 9).clearContent();
    }
    if (items.length > 0) {
      const rows = items.map(function (it) {
        return [
          String(it.mes || payload.sheet || ""),
          String(it.pedido || ""),
          String(it.plataforma || ""),
          String(it.sku || ""),
          String(it.status || ""),
          String(it.solucao || ""),
          String(it.motivo || ""),
          Number(it.valorPlanilha) || 0,
          Boolean(it.checked)
        ];
      });
      sheet.getRange(2, 1, rows.length, 9).setValues(rows);
    }
    SpreadsheetApp.flush();
    return { ok: true, saved: items.length };
  } finally {
    lock.releaseLock();
  }
}

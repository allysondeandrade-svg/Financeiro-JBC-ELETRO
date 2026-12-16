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

function getOrdersData_(sheetName) {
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

  // Tabela de custos S:T (colunas 18 e 19, 0-based)
  const costMap = {};
  for (var c = 0; c < values.length; c++) {
    if (values[c].length >= 20) {
      var sku = String(values[c][18] || "").trim();
      var cost = Number(values[c][19]) || 0;
      if (sku && cost > 0) {
        costMap[sku.toLowerCase()] = cost;
      }
    }
  }

  const orders = [];
  for (var r = headerInfo.rowIndex + 1; r < values.length; r++) {
    var row = values[r];
    var mkt = idxMkt !== -1 ? String(row[idxMkt] || "").trim() : "";
    var ped = idxPed !== -1 ? String(row[idxPed] || "").trim() : "";
    var prod = idxProd !== -1 ? String(row[idxProd] || "").trim() : "";
    if (!mkt && !ped && !prod) continue;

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

  return {
    ok: true,
    sheet: sheet.getName(),
    orders: orders,
    costMap: costMap
  };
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

    const changes = payload.changes || {};
    var updatedFields = 0;

    Object.keys(changes).forEach(function (field) {
      var headerKey = fieldToHeader[field];
      if (!headerKey) return;
      var colIdx = h.indexOf(headerKey);
      if (colIdx === -1) return;
      sheet.getRange(targetRow, colIdx + 1).setValue(changes[field]);
      updatedFields++;
    });

    SpreadsheetApp.flush();
    return { ok: true, rowIndex: targetRow, updatedFields: updatedFields };
  } finally {
    lock.releaseLock();
  }
}

/**
 * GET:
 * - ?action=getOrders&sheet=Jan -> retorna pedidos e custos da aba mensal
 * - padrão -> retorna Plataformas_Usuarios (Coluna A e Coluna B)
 */
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "";

    if (action === "getOrders") {
      const sheetName = (e && e.parameter && e.parameter.sheet) ? e.parameter.sheet : DEFAULT_ORDERS_SHEET;
      const result = getOrdersData_(sheetName);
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

    if (payload.action === "updateOrder") {
      const result = updateOrderInSheet_(payload);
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

/**
 * Google Apps Script — Financeiro JBC ELETRO
 * Salva e carrega o vínculo de Plataformas (Coluna A) e Usuários Responsáveis (Coluna B)
 * na planilha JBC_ELETRO_2027.
 *
 * COMO IMPLANTAR:
 * 1. Abra a planilha JBC_ELETRO_2027 no Google Sheets.
 * 2. Vá em Extensões > Apps Script.
 * 3. Cole este código no arquivo Code.gs e salve.
 * 4. Clique em Implantar > Nova implantação > Tipo: App da Web.
 *    - Executar como: Eu (seu e-mail)
 *    - Quem pode acessar: Qualquer pessoa
 * 5. Copie a URL do App da Web gerada e cole na aba "Usuários & Plataformas" do aplicativo.
 */

const SHEET_NAME = "Plataformas_Usuarios";

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, 2).setValues([["Plataforma", "Usuário Responsável"]]);
    sheet.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#5c1133").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, 2);
  }
  return sheet;
}

/**
 * GET: Retorna a lista de plataformas (Coluna A) e usuários responsáveis (Coluna B)
 */
function doGet() {
  try {
    const sheet = getOrCreateSheet_();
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
 * POST: Recebe { items: [{ plataforma, usuario }, ...] } e grava na Coluna A e Coluna B
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const payload = JSON.parse(raw);
    const items = Array.isArray(payload.items) ? payload.items : [];

    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();

    // Limpa linhas antigas abaixo do cabecalho
    if (lastRow >= 2) {
      sheet.getRange(2, 1, lastRow - 1, 2).clearContent();
    }

    // Grava cabeçalho garantido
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

// ==========================================
// SCRIPT DE INTEGRAÇÃO - GOOGLE APPS SCRIPT
// ==========================================
//
// COMO UTILIZAR:
// 1. Crie uma nova Planilha no Google Sheets (ex: "Coleta de Dados Site").
// 2. Renomeie a primeira aba (página) para "Respostas".
// 3. Vá no menu "Extensões" > "Apps Script".
// 4. Apague todo o código que estiver lá e COLOQUE ESTE CÓDIGO ABAIXO.
// 5. Clique em "Salvar" (ícone de disquete).
// 6. Clique no botão azul "Implantar" (Deploy) no topo direito > "Nova implantação".
// 7. Em "Selecione o tipo", escolha "App da Web" (engrenagem no lado esquerdo).
// 8. Descrição: "API Coleta de Dados".
//    Executar como: "Eu (seu email)".
//    Quem tem acesso: "Qualquer pessoa" (MUITO IMPORTANTE para não dar erro de permissão).
// 9. Clique em "Implantar". Autorize o acesso à sua conta Google se for solicitado.
// 10. Copie a "URL do App da Web" gerada.
// 11. Cole essa URL no arquivo 'index.html' na variável "const scriptURL = '...';".

const SHEET_NAME = "Respostas"; 

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({ 
        'status': 'error', 
        'message': 'Aba não encontrada. Verifique se o nome é "Respostas"' 
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Se a planilha estiver totalmente vazia, cria o cabeçalho automaticamente
    if (sheet.getLastRow() === 0) {
      const cabecalhos = [
        "Status", 
        "Responsável", 
        "Link", 
        "Data/Hora do Envio", 
        "ACTIVE do Cliente", 
        "Nome da Empresa", 
        "CNPJ / CPF", 
        "Segmento", 
        "CEP", 
        "Cidade/Estado", 
        "Endereço Completo", 
        "Bairro", 
        "E-mail Oficial", 
        "WhatsApp / Telefone", 
        "Detalhes / Diferenciais", 
        "Possui Domínio?", 
        "Domínio Atual", 
        "Domínio Desejado", 
        "Status da Verificação",
        "Atendente"
      ];
      sheet.appendRow(cabecalhos);
      
      // Congela a primeira linha e coloca em negrito (A1:T1 já que agora são 20 colunas)
      sheet.getRange("A1:T1").setFontWeight("bold").setBackground("#f3f4f6");
      sheet.setFrozenRows(1);
    }
    
    // Converte os dados recebidos via POST em JSON
    const data = JSON.parse(e.postData.contents);
    
    // Adiciona a nova linha de resposta com a data atual
    const novaLinha = [
      "Pendente", // Status
      "", // Responsável
      "", // Link
      new Date(), // Data/Hora do Envio
      data.activeCliente || "",
      data.nomeEmpresa || "",
      data.cnpj || "",
      data.segmento || "",
      data.cep || "",
      data.cidadeEstado || "",
      data.endereco || "",
      data.bairro || "",
      data.email || "",
      data.whatsapp || "",
      data.detalhes || "",
      data.possuiDominio || "",
      data.dominioAtual || "",
      data.dominioDesejado || "",
      data.statusVerificacao || "",
      data.atendente || "" // Atendente na última coluna
    ];
    
    sheet.appendRow(novaLinha);
    
    return ContentService.createTextOutput(JSON.stringify({ 'status': 'success' })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      'status': 'error', 
      'message': error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Responde requisições GET para evitar erros de pré-verificação (CORS) caso sejam acionados acidentalmente
function doGet(e) {
  return ContentService.createTextOutput("A API do Google Apps Script está funcionando. Aguardando requisições POST.").setMimeType(ContentService.MimeType.TEXT);
}

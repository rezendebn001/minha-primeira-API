const url = "https://api.frankfurter.dev/v1/latest?base=USD&symbols=BRL";

async function obterCotacao() {
  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error("Erro HTTP: " + resposta.status);
    }

    const dados = await resposta.json();

    // Verifica se rates existe e se BRL tem valor
    if (!dados.rates || !dados.rates.BRL) {
      throw new Error("Resposta inválida: campo rates.BRL não encontrado");
    }

    // Exibe JSON bruto
    document.getElementById("json-container").innerHTML =
      "<pre>" + JSON.stringify(dados, null, 2) + "</pre>";

    // Formata dados
    const info = {
      moeda: "USD/BRL",
      data: new Date().toLocaleString("pt-BR"),
      preco_venda: dados.rates.BRL 
    };

    document.getElementById("dados-formatados").innerHTML = `
      <p><strong>Moeda:</strong> ${info.moeda}</p>
      <p><strong>Data:</strong> ${info.data}</p>
      <p><strong>Preço de Venda:</strong> R$ ${info.preco_venda.toFixed(2)}</p>
    `;
    
    // Botão de download
    document.getElementById("baixar").onclick = () => {
      const blob = new Blob([JSON.stringify(dados, null, 2)], {
        type: "application/json"
      });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "cotacao.json"; 
      link.click(); 
    };

  } catch (erro) {
    // Exibe erro nos containers
    document.getElementById("json-container").innerHTML =
      `<div class="erro">Erro ao carregar cotação: ${erro.message}</div>`;

    document.getElementById("dados-formatados").innerHTML =
      `<div class="erro">Dados indisponíveis</div>`;
  }
}

// Chama a função ao carregar
obterCotacao();

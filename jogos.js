function mostrarInfo(ferramenta) {
  const info = {
    chatgpt: "O ChatGPT é um modelo de linguagem da OpenAI capaz de conversar, gerar textos, explicar conceitos e até ajudar a programar.",
    dalle: "O DALL·E e o Midjourney são IAs generativas que transformam descrições em imagens detalhadas e criativas.",
    suno: "O Suno e o Udio são ferramentas que utilizam IA para compor músicas originais a partir de simples comandos de texto.",
    powerbi: "O Power BI usa IA para analisar dados, identificar padrões e gerar relatórios automáticos de forma inteligente."
  };

  document.getElementById('info-extra').style.display = 'block';
  document.getElementById('texto-info').textContent = info[ferramenta];
  window.scrollTo({ top: document.getElementById('info-extra').offsetTop, behavior: 'smooth' });
}



    const escolhas = ['círculo', 'quadrado', 'triângulo'];
    let historicoJogador = [];
    let pontosJogador = 0;
    let pontosIA = 0;

    function preverEscolha() {
      if (historicoJogador.length === 0) {
        // Se for a primeira jogada, escolhe aleatório
        return escolhas[Math.floor(Math.random() * escolhas.length)];
      }

      // Conta as escolhas do jogador no histórico
      const contagem = { 'círculo': 0, 'quadrado': 0, 'triângulo': 0 };
      historicoJogador.forEach(escolha => {
        contagem[escolha]++;
      });

      // IA tenta prever a escolha mais frequente do jogador até agora
      let max = 0;
      let previsao = escolhas[0];
      for (const escolha of escolhas) {
        if (contagem[escolha] > max) {
          max = contagem[escolha];
          previsao = escolha;
        }
      }

      return previsao;
    }

    function jogar(escolhaJogador) {
      const escolhaIA = preverEscolha();
      historicoJogador.push(escolhaJogador);

      let resultadoTexto = `Você escolheu <b>${escolhaJogador}</b>. IA tentou adivinhar: <b>${escolhaIA}</b>. `;

      if (escolhaJogador === escolhaIA) {
        pontosIA++;
        resultadoTexto += "<span style='color:red;'>IA acertou! Ela ganha um ponto.</span>";
      } else {
        pontosJogador++;
        resultadoTexto += "<span style='color:green;'>IA errou! Você ganha um ponto.</span>";
      }

      document.getElementById('resultado').innerHTML = resultadoTexto;
      document.getElementById('placar').textContent = `Você: ${pontosJogador} | IA: ${pontosIA}`;
    }


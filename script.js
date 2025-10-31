document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnVerResultado");
  const resultadoFinal = document.getElementById("resultadoFinal");

  btn.addEventListener("click", () => {
    let acertos = 0;

    for (let i = 1; i <= 10; i++) {
      // ❌ ERRO estava aqui: faltavam aspas e o símbolo de crase (`) para o template literal
      const resposta = document.querySelector(`input[name="q${i}"]:checked`);
      if (resposta && resposta.value === "certo") {
        acertos++;
      }
    }

    // ⚠️ Também faltavam aspas em torno dos textos e crases para usar variáveis
    if (acertos === 0) {
      resultadoFinal.innerHTML = "😢 Você não acertou nenhuma! Tente novamente!";
    } else if (acertos < 5) {
      resultadoFinal.innerHTML = `🧩 Você acertou ${acertos}/10. Dá pra melhorar!`;
    } else if (acertos < 9) {
      resultadoFinal.innerHTML = `🚀 Muito bem! Você acertou ${acertos}/10!`;
    } else {
      resultadoFinal.innerHTML = `🏆 Incrível! Você acertou ${acertos}/10 — é quase um robô! 🤖`;
    }
  });
});

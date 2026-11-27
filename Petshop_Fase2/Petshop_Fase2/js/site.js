'use strict';
// Função temporal: exibe data e hora locais, sem anúncios repetidos por leitor de tela.
const relogio = document.getElementById('relogio');
function atualizarRelogio() {
  if (relogio) relogio.textContent = new Date().toLocaleString('pt-BR', {
    dateStyle: 'short', timeStyle: 'medium'
  });
}
atualizarRelogio();
setInterval(atualizarRelogio, 1000);

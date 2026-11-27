'use strict';
// Este formulário é inteiramente local: não envia nem persiste dados pessoais.
const formulario = document.getElementById('form-agendamento');
const campo = id => document.getElementById(id);
const servicos = { banho: { nome: 'Banho', valor: 45 }, tosa: { nome: 'Tosa (com banho)', valor: 70 } };
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

// Date local evita a diferença de dia que pode ocorrer ao converter para UTC.
function hojeLocal() {
  const agora = new Date();
  return `${agora.getFullYear()}-${String(agora.getMonth()+1).padStart(2,'0')}-${String(agora.getDate()).padStart(2,'0')}`;
}
function atualizarCampos() {
  campo('data').min = hojeLocal();
  const escolha = servicos[campo('servico').value];
  campo('estimativa').textContent = escolha ? moeda.format(escolha.valor) : 'Selecione o serviço';
  campo('aviso-tele').hidden = !campo('tele').checked;
  const dia = new Date(`${campo('data').value}T12:00:00`).getDay();
  campo('hora').min = '08:00';
  campo('hora').max = dia === 6 ? '15:30' : '17:30';
}
// Validação de formato, não de identidade. Aceita dados de demonstração.
function validar() {
  for (const id of ['nome','endereco','cidade','pet','raca']) {
    campo(id).setCustomValidity(campo(id).value.trim() ? '' : 'Preencha este campo.');
  }
  campo('cpf').setCustomValidity(/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(campo('cpf').value.trim()) ? '' : 'Informe um CPF com 11 dígitos.');
  const tel = campo('telefone').value.trim();
  campo('telefone').setCustomValidity(/^[\d ()+-]+$/.test(tel) && /^\d{10,11}$/.test(tel.replace(/\D/g,'')) ? '' : 'Informe telefone com DDD e 10 ou 11 dígitos.');
  campo('data').setCustomValidity('');
  campo('hora').setCustomValidity('');
  if (campo('data').value && campo('hora').value) {
    const instante = new Date(`${campo('data').value}T${campo('hora').value}:00`);
    if (!Number.isFinite(instante.getTime()) || instante <= new Date()) {
      campo('data').setCustomValidity('Escolha uma data e um horário futuros.');
    } else if (instante.getDay() === 0) {
      campo('data').setCustomValidity('Domingo não há atendimento.');
    } else {
      const minutos = instante.getHours()*60 + instante.getMinutes();
      const limite = instante.getDay() === 6 ? 930 : 1050;
      if (minutos < 480 || minutos > limite || minutos % 30 !== 0) {
        campo('hora').setCustomValidity('Escolha um horário de 30 em 30 minutos dentro do expediente.');
      }
    }
  }
  return formulario.checkValidity();
}
// Qualquer alteração invalida o resumo anterior e limpa mensagens obsoletas.
formulario.addEventListener('input', () => {
  for (const el of formulario.elements) if (typeof el.setCustomValidity === 'function') el.setCustomValidity('');
  campo('confirmacao').hidden = true;
  campo('resumo').textContent = '';
  campo('erro').hidden = true;
  atualizarCampos();
});
formulario.addEventListener('change', atualizarCampos);
formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  atualizarCampos();
  if (!validar()) {
    campo('erro').textContent = 'Revise os campos indicados antes de confirmar.';
    campo('erro').hidden = false;
    formulario.reportValidity();
    return;
  }
  const escolha = servicos[campo('servico').value];
  if (!escolha) return;
  const dia = campo('data').value.split('-').reverse().join('/');
  const metodo = campo('tele').checked ? 'tele-busca' : 'entrega no local';
  // textContent evita interpretar os dados digitados como HTML.
  campo('resumo').textContent = `${campo('pet').value.trim()} · ${escolha.nome} · ${metodo} · ${dia} às ${campo('hora').value} · estimativa ${moeda.format(escolha.valor)}.`;
  campo('erro').hidden = true;
  campo('confirmacao').hidden = false;
  campo('confirmacao').focus();
});
formulario.addEventListener('reset', () => {
  // O navegador restaura os valores padrão depois do evento reset.
  setTimeout(() => {
    for (const el of formulario.elements) if (typeof el.setCustomValidity === 'function') el.setCustomValidity('');
    campo('confirmacao').hidden = true;
    campo('resumo').textContent = '';
    campo('erro').hidden = true;
    atualizarCampos();
  },0);
});
// Recebe a escolha vinda dos botões da página Serviços.
const preSelecao = new URLSearchParams(location.search).get('servico');
if (preSelecao === 'banho' || preSelecao === 'tosa') campo('servico').value = preSelecao;
atualizarCampos();
campo('enviar').disabled = false;

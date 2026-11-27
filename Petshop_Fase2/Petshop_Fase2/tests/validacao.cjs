// Testes do código próprio em Node.js: simula os campos DOM, sem simular Bootstrap.
// Execute: node --test tests/validacao.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const codigo = fs.readFileSync(path.join(__dirname, '../js/agendamento.js'), 'utf8');
function ambiente(query='') {
  const ids=['nome','cpf','sexo','telefone','email','endereco','cidade','pet','raca','idade','especie','observacoes','servico','local','tele','data','hora','ciente','estimativa','aviso-tele','erro','confirmacao','resumo','enviar'];
  const campos=Object.fromEntries(ids.map(id=>[id,{ value:'',checked:false,hidden:true,textContent:'',validationMessage:'',setCustomValidity(msg){this.validationMessage=msg},focus(){this.focado=true} }]));
  const eventos={};
  const form={elements:Object.values(campos),addEventListener(nome,fn){eventos[nome]=fn},checkValidity(){return !this.elements.some(e=>e.validationMessage)},reportValidity(){return this.checkValidity()}};
  const ctx=vm.createContext({document:{getElementById:id=>id==='form-agendamento'?form:campos[id]},location:{search:query},URLSearchParams,Intl,Date,setTimeout:fn=>fn()});
  vm.runInContext(codigo,ctx);
  function data(weekday){ const d=new Date();d.setDate(d.getDate()+1);while(d.getDay()!==weekday)d.setDate(d.getDate()+1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
  function preencher(){for(const [id,v] of Object.entries({nome:'Tutor teste',cpf:'123.456.789-00',telefone:'(51) 99999-0000',email:'tutor@example.com',endereco:'Rua Teste',cidade:'Cidade',pet:'Luna',raca:'SRD',idade:'2',servico:'banho',data:data(1),hora:'09:00'}))campos[id].value=v;campos.local.checked=true;campos.ciente.checked=true;}
  function enviar(){let cancelado=false;eventos.submit({preventDefault(){cancelado=true}});assert.ok(cancelado);}
  return {campos,eventos,preencher,enviar,data};
}
test('Pré-seleção de tosa pela URL e preço',()=>{const {campos:c}=ambiente('?servico=tosa');assert.equal(c.servico.value,'tosa');assert.match(c.estimativa.textContent,/70,00/);assert.equal(c.enviar.disabled,false)});
test('Parâmetro inválido é ignorado',()=>{assert.equal(ambiente('?servico=teste').campos.servico.value,'')});
test('Agendamento local: resumo, foco e valor',()=>{const a=ambiente();a.preencher();a.enviar();assert.equal(a.campos.confirmacao.hidden,false);assert.equal(a.campos.confirmacao.focado,true);assert.match(a.campos.resumo.textContent,/Luna.*entrega no local.*45,00/)});
test('Tele-busca: aviso e resumo',()=>{const a=ambiente();a.preencher();a.campos.local.checked=false;a.campos.tele.checked=true;a.campos.servico.value='tosa';a.eventos.change();assert.equal(a.campos['aviso-tele'].hidden,false);a.enviar();assert.match(a.campos.resumo.textContent,/tele-busca.*70,00/)});
test('CPF inválido rejeitado',()=>{const a=ambiente();a.preencher();a.campos.cpf.value='123';a.enviar();assert.ok(a.campos.cpf.validationMessage);assert.equal(a.campos.confirmacao.hidden,true)});
test('Telefone inválido rejeitado',()=>{const a=ambiente();a.preencher();a.campos.telefone.value='abc';a.enviar();assert.ok(a.campos.telefone.validationMessage)});
test('Nome composto por espaços rejeitado',()=>{const a=ambiente();a.preencher();a.campos.nome.value='  ';a.enviar();assert.ok(a.campos.nome.validationMessage)});
test('Data passada rejeitada',()=>{const a=ambiente();a.preencher();a.campos.data.value='2000-01-01';a.enviar();assert.ok(a.campos.data.validationMessage)});
test('Domingo rejeitado',()=>{const a=ambiente();a.preencher();a.campos.data.value=a.data(0);a.enviar();assert.match(a.campos.data.validationMessage,/Domingo/)});
test('Horário sábado após expediente rejeitado',()=>{const a=ambiente();a.preencher();a.campos.data.value=a.data(6);a.campos.hora.value='16:00';a.enviar();assert.ok(a.campos.hora.validationMessage);assert.equal(a.campos.hora.max,'15:30')});
test('Horário de sábado 15:30 permitido',()=>{const a=ambiente();a.preencher();a.campos.data.value=a.data(6);a.campos.hora.value='15:30';a.enviar();assert.equal(a.campos.confirmacao.hidden,false)});
test('Intervalo inválido rejeitado',()=>{const a=ambiente();a.preencher();a.campos.hora.value='09:15';a.enviar();assert.ok(a.campos.hora.validationMessage)});
test('Alteração limpa confirmação anterior',()=>{const a=ambiente();a.preencher();a.enviar();a.eventos.input();assert.equal(a.campos.confirmacao.hidden,true);assert.equal(a.campos.resumo.textContent,'')});
test('Reset limpa resumo e erros',()=>{const a=ambiente();a.preencher();a.enviar();a.eventos.reset();assert.equal(a.campos.confirmacao.hidden,true);assert.equal(a.campos.resumo.textContent,'');assert.equal(a.campos.erro.hidden,true)});
test('Relógio escreve conteúdo e registra intervalo de 1 segundo',()=>{const relogio={textContent:''};let ms;vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../js/site.js'),'utf8'),{document:{getElementById:()=>relogio},Date,setInterval:(fn,interval)=>{ms=interval;}});assert.ok(relogio.textContent);assert.equal(ms,1000)});

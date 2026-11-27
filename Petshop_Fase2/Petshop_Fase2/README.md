# PetShop Amigo Fiel — Fase 2

**Disciplina:** Fundamentos de Sistemas Web (PUCRS).  
**Projeto:** continuidade do site HTML da Fase 1.  
**Repositório previsto:** https://github.com/MoserMonza/petshop  
**Publicação prevista:** https://mosermonza.github.io/petshop/index.html

## Objetivo

Evoluir o front-end estático do petshop com CSS, Bootstrap 5.3.6, funções JavaScript, cadastro do cliente e do pet, escolha do serviço e agendamento demonstrativo, mantendo o catálogo e a identidade da Fase 1.

## Como executar

1. Extraia o ZIP e abra a pasta `Petshop_Fase2` (a pasta que contém `index.html`).
2. Abra `index.html` em um navegador moderno, ou use Live Server no VS Code.
3. Navegue pelo menu. Não é necessário npm, servidor de aplicação, banco de dados nem internet para o funcionamento local: Bootstrap está na pasta `vendor`.

Opcionalmente, execute um servidor estático na pasta do projeto, com `python3 -m http.server 8000`, e abra `http://localhost:8000/`. No Windows, também é possível usar `py -m http.server 8000`.

## Funcionalidades

| Página | Função |
|---|---|
| Início | Apresentação, carrossel Bootstrap com três destaques e atalhos |
| Produtos | Dois itens de cada categoria, fotos ilustrativas SVG, descrição e valor |
| Serviços | Banho (R$ 45,00) e tosa com banho (R$ 70,00); escolha antecipada do serviço |
| Agendamento | Cadastro do tutor e pet, seleção de serviço e método, calendário, horário e resumo local |
| Contato | Endereço e horários fictícios da Fase 1 |
| Ajuda | Manual, acessibilidade, ajustes e limites |

O relógio em JavaScript atualiza a data/hora a cada segundo. A estimativa de preço e o aviso de tele-busca são atualizados conforme o formulário. O carrossel tem controles e indicadores manuais, sem reprodução automática para facilitar a leitura.

## Ajustes realizados em relação à Fase 1

- Preservação das cinco páginas originais, dos seis produtos, descrições e preços e dos caminhos das imagens; adição de `agendamento.html`.
- Padronização do cabeçalho, rodapé, autoria, navegação e títulos semânticos. Correção de erros de digitação no nome e na disciplina.
- Categorização explícita em rações não perecíveis, acessórios/brinquedos e higiene e limpeza, com preservação dos IDs de âncora antigos.
- Remoção de consulta veterinária, vacinação e hospedagem, que extrapolavam os dois serviços requeridos. A oferta de tosa foi mantida com banho incluso para preservar o preço e a descrição da Fase 1.
- Substituição dos símbolos genéricos das imagens SVG por ilustrações dos produtos; manutenção de texto alternativo descritivo.
- Inclusão de CSS em arquivo separado e Bootstrap local, grid responsivo, menu móvel, carrossel e cartões.
- Inclusão de scripts separados para relógio e formulário, estimativa de valor, validação e confirmação local.
- Acessibilidade: `lang`, H1 único, HTML semântico, texto alternativo, rótulos, fieldsets, grupo de opções, foco visível, atalho de salto ao conteúdo, mensagens de status e preferência de movimento reduzido. São medidas de melhoria, não uma certificação WCAG.
- Atualização do manual e dos avisos de simulação; criação de roteiro de verificação e testes de scripts.

## Agendamento: decisões e limites

O usuário pode escolher banho ou tosa (com banho), com tele-busca ou entrega no local. Os preços são os valores iniciais da Fase 1; nenhuma taxa de tele-busca foi inventada. O calendário utiliza a data e hora locais do dispositivo, exige horário futuro e impede domingo, horário fora do expediente e minutos fora dos intervalos de 30 minutos. Segunda a sexta: 08:00–17:30 para o último atendimento; sábado: 08:00–15:30. Feriados não são calculados. Idade em anos inteiros (0 para filhotes), de 0 a 40; sexo opcional. CPF é validado apenas pelo formato, não pelos dígitos verificadores ou pela identidade. Dados fictícios são exigidos por aviso e caixa de ciência.

O projeto é um **front-end demonstrativo**, sem backend: não envia, não grava CPF ou outros dados em armazenamento da aplicação, não verifica disponibilidade real, não reserva horários comerciais e não recebe pagamentos. Os dados permanecem no formulário até limpar ou sair da página. O resumo é exibido por `textContent` para evitar interpretar os valores como HTML. Não use dados pessoais reais.

## Estrutura de arquivos

```text
Petshop_Fase2/
  index.html, produtos.html, servicos.html, agendamento.html, contato.html, ajuda.html
  css/estilo.css
  js/site.js, js/agendamento.js
  img/ (seis SVGs)
  vendor/ (Bootstrap 5.3.6 e licença MIT)
  tests/validacao.cjs
  docs/resultado-testes.txt, ROTEIRO_VALIDACAO.md
  README.md
```

## Validação técnica

`node --test tests/validacao.cjs` executa os testes de funções JavaScript com um DOM simulado. O resultado incluído comprova 15 testes aprovados. Também foram verificados links e referências locais, IDs, títulos, atributos alt, rótulos e quantidade de produtos nas seis páginas. O navegador Chromium do ambiente de geração bloqueou a navegação por política administrativa; **não houve teste completo de navegador**. Antes da publicação, execute o roteiro em `docs/ROTEIRO_VALIDACAO.md` no seu navegador. A validação nativa do HTML, comportamento efetivo do Bootstrap, responsividade e leitores de tela precisam de conferência manual.

## Publicar no GitHub Pages

1. Abra o repositório existente: https://github.com/MoserMonza/petshop . Faça backup da Fase 1 (por exemplo, crie uma branch ou baixe o ZIP).
2. No repositório, use **Add file > Upload files**. Envie **o conteúdo interno** de `Petshop_Fase2`, mantendo as pastas `css`, `js`, `img`, `vendor`, `docs`, `tests`. Não envie apenas o ZIP nem coloque o site em uma subpasta `Petshop_Fase2` no repositório. O `index.html` deve estar na raiz.
3. Confirme a substituição dos arquivos existentes e faça commit na branch `main`, com mensagem como `Implementa fase 2 do petshop`.
4. Em Settings > Pages, confira se a publicação está em `Deploy from a branch`, branch `main`, pasta `/ (root)`. Se Pages já estiver configurado, mantenha essa configuração.
5. Aguarde o deploy terminar na aba Actions e abra https://mosermonza.github.io/petshop/index.html . Confirme que o menu contém Agendamento e teste as páginas em uma janela privada.
6. Somente depois da publicação e verificação envie o PDF oficial preenchido. Ele utiliza os mesmos links da Fase 1, sob a decisão de manter o repositório existente. Caso a URL mude, corrija o PDF antes da entrega.

Documentação oficial: https://docs.github.com/pt/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Estudo do código e uso de IA

A versão foi preparada com assistência de IA. O aluno deve estudar, executar, validar e adaptar o código, compreendendo os elementos HTML, as classes Bootstrap, os seletores CSS, eventos DOM, função temporal, validações e o fluxo de confirmação. A disciplina avalia a compreensão e a autonomia, não somente o funcionamento do site. Não foi presumido acesso às aulas 6 a 10 além do enunciado.

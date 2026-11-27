# Roteiro de validação antes de entregar

Registre os resultados depois de executar no seu navegador. Os testes manuais abaixo ainda precisam ser realizados; não representam aprovações registradas.

| ID | Requisito / teste | Resultado esperado |
|---|---|---|
| M01 | Abrir index.html e navegar pelos seis links | Cada página abre com cabeçalho, título e rodapé |
| M02 | Carrossel: anterior, próximo e indicadores | Três destaques alternam corretamente |
| M03 | Observar relógio por dois segundos | Hora é atualizada |
| M04 | Abrir Produtos e seus atalhos | Seis itens, dois por categoria, com imagens, descrição e preço |
| M05 | Abrir Serviços e clicar em Agendar banho/tosa | Formulário abre com serviço e estimativa correspondentes |
| M06 | Enviar formulário vazio | Campos obrigatórios impedem confirmação |
| M07 | Digitar e-mail inválido, CPF curto, telefone com letras e idade negativa | Campos inválidos rejeitados |
| M08 | Escolher data passada, domingo ou horário após expediente | Confirmação impedida |
| M09 | Escolher tele-busca | Aviso sobre endereço do tutor aparece |
| M10 | Confirmar com dados fictícios válidos e horário futuro | Resumo com pet, serviço, método, data, hora e estimativa |
| M11 | Alterar para entrega no local | Aviso de tele-busca e resumo anterior desaparecem |
| M12 | Limpar formulário | Dados e confirmação desaparecem |
| M13 | Redimensionar janela a 390 px | Menu móvel e campos utilizáveis, sem rolagem lateral indevida |
| M14 | Navegar com Tab/Shift+Tab e Enter | Foco visível, atalho para conteúdo e controles operáveis |
| M15 | Testar com leitor de tela, se disponível | Imagens, rótulos, grupos e confirmação são anunciados |
| M16 | Após publicar, repetir M01, M02 e M10 no GitHub Pages | Fase 2 publicada, caminhos relativos funcionando |

## Dados fictícios sugeridos

Nome: Tutor Teste; CPF: 123.456.789-00 (exemplo de formato, não de identidade válida); telefone: (51) 99999-0000; e-mail: tutor@example.com; endereço: Rua Teste, 123; cidade: Cidade Teste; pet: Luna; raça: SRD; idade: 2; espécie: cão. Escolha uma segunda-feira futura às 09:00, banho e tele-busca. Marque a ciência da simulação. Espera-se estimativa de R$ 45,00. Não use dados reais.

## Entenda e revise

- HTML: quais campos são obrigatórios e como `label for` se liga ao `id`?
- Bootstrap: como `data-bs-target` conecta os controles ao carrossel? Como funciona o grid responsivo?
- CSS: como o seletor `:focus-visible` melhora a navegação? Como as variáveis centralizam cores?
- JavaScript: como `setInterval`, `Date`, `addEventListener`, `preventDefault`, `setCustomValidity` e `textContent` funcionam?
- GitHub Pages: por que a confirmação é local e não uma reserva real?

# Clínica Aura Estética — Site Demonstrativo

Site fictício de uma clínica de estética criado do zero apenas como exemplo de portfólio. O projeto usa somente HTML, CSS e JavaScript puros, sem frameworks, bibliotecas, fontes externas, imagens externas ou qualquer outra dependência.

> **Aviso importante:** a clínica, os profissionais, os serviços, os preços e os horários apresentados são fictícios. Este projeto não representa uma empresa real, não faz promessas médicas ou de resultados e não deve ser usado como orientação médica.

## Visão geral

A página apresenta uma clínica de estética imaginária chamada **Clínica Aura Estética** e inclui:

- cabeçalho com navegação principal;
- seção inicial com chamada para ação;
- serviços fictícios com preços e durações demonstrativas;
- profissionais fictícios identificados por iniciais em elementos visuais criados com CSS;
- horários fictícios de funcionamento;
- avisos de que o conteúdo é demonstrativo e não constitui orientação médica;
- formulário de agendamento demonstrativo;
- prévia da mensagem gerada a partir dos dados preenchidos;
- botão que abre uma conversa do WhatsApp usando um número placeholder;
- layout responsivo para celulares, tablets e computadores;
- recursos básicos de acessibilidade.

## Estrutura do projeto

```text
exemplo-clinica-estetica/
├── index.html
├── style.css
├── script.js
└── README.md
```

### `index.html`

Contém toda a estrutura e o conteúdo da página, incluindo:

- metadados básicos;
- banner de aviso demonstrativo;
- navegação;
- seções de serviços, profissionais e horários;
- formulário de agendamento;
- rodapé com avisos sobre o caráter fictício do projeto.

### `style.css`

Contém toda a apresentação visual:

- variáveis de cores;
- layout com CSS Grid e Flexbox;
- cartões de serviços e profissionais;
- formulário estilizado;
- estados de foco visíveis;
- media queries para telas menores;
- suporte a `prefers-reduced-motion`;
- menu móvel.

Não há imagens externas. Os elementos visuais são criados com CSS, símbolos de texto e iniciais dos profissionais fictícios.

### `script.js`

Contém as interações da página:

- abertura e fechamento do menu móvel;
- fechamento do menu com a tecla `Escape`;
- atualização automática do ano no rodapé;
- definição da data mínima do formulário como a data atual;
- atualização da prévia da mensagem;
- validação dos campos obrigatórios;
- montagem da mensagem de agendamento;
- abertura do link do WhatsApp com a mensagem codificada na URL.

### `README.md`

Este arquivo, com a descrição, instruções de uso, personalização, acessibilidade e limitações do projeto.

## Como executar

Como o projeto não possui dependências, basta abrir o arquivo `index.html` em um navegador.

Também é possível usar um servidor local simples, se preferir. Por exemplo, dentro da pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, acesse no navegador:

```text
http://localhost:8000
```

O servidor local é opcional e não é necessário para visualizar a página.

## Agendamento demonstrativo pelo WhatsApp

O formulário solicita:

- nome;
- serviço fictício;
- data preferida;
- horário preferido;
- observação opcional.

Ao preencher os campos, a página mostra uma prévia da mensagem. Ao enviar o formulário, o JavaScript monta um texto semelhante a:

```text
Olá! Gostaria de solicitar um agendamento demonstrativo.

Nome: Ana Silva
Serviço fictício: Limpeza de pele demonstrativa
Data preferida: 15/01/2027
Horário preferido: 10:30
Observação: Prefiro atendimento no período da tarde.

Mensagem gerada por um site demonstrativo de portfólio.
```

Em seguida, abre um link no formato:

```text
https://wa.me/5500000000000?text=MENSAGEM_CODIFICADA
```

O número `5500000000000` é apenas um placeholder. Ele não deve ser tratado como número real de atendimento. Em um projeto real e autorizado, esse valor precisaria ser substituído pelo número oficial do estabelecimento no arquivo `script.js`, na constante `WHATSAPP_PLACEHOLDER`.

Nenhum dado do formulário é enviado para um servidor próprio neste exemplo. Os dados permanecem no navegador até o usuário clicar no botão que abre o WhatsApp. Ainda assim, não é recomendado inserir informações médicas, sensíveis ou confidenciais em formulários demonstrativos.

## Conteúdo fictício

Todo o conteúdo comercial e profissional é inventado:

- **Clínica:** Clínica Aura Estética;
- **Profissionais:** Marina Costa, Rafael Almeida e Larissa Souza;
- **Serviços:** limpeza de pele, hidratação facial, massagem relaxante e avaliação estética, todos identificados como demonstrativos;
- **Preços:** valores fictícios exibidos apenas para compor o layout;
- **Horários:** funcionamento fictício de segunda a sábado;
- **WhatsApp:** número placeholder `5500000000000`.

Nenhum dado real, chave de API, credencial ou informação de projetos anteriores foi utilizado.

## Acessibilidade

O projeto inclui cuidados básicos de acessibilidade:

- idioma da página definido como português brasileiro (`lang="pt-BR"`);
- link “Pular para o conteúdo principal”;
- estrutura semântica com `header`, `nav`, `main`, `section`, `article` e `footer`;
- títulos organizados hierarquicamente;
- rótulos associados aos campos do formulário;
- `aria-label` em navegação e elementos relevantes;
- `aria-expanded` e `aria-controls` no botão do menu móvel;
- mensagem de erro com `role="alert"`;
- prévia da mensagem com `aria-live="polite"`;
- foco visível para navegação por teclado;
- fechamento do menu móvel com `Escape`;
- redução de animações quando o sistema solicita `prefers-reduced-motion`;
- textos alternativos não são necessários porque não há imagens.

Esses recursos são uma base demonstrativa. Um site real deveria passar por testes adicionais com teclado, leitores de tela, zoom, contraste e diferentes dispositivos.

## Responsividade

O layout se adapta a diferentes tamanhos de tela:

- em telas largas, serviços aparecem em quatro colunas;
- em telas intermediárias, os cartões passam para duas colunas;
- em celulares, os conteúdos principais ocupam uma coluna;
- o menu principal vira um menu recolhível;
- os botões principais ocupam a largura disponível em telas pequenas;
- data e horário do formulário ficam empilhados no celular.

## Personalização

Para adaptar o exemplo a outro projeto fictício ou a um projeto real autorizado:

1. Altere textos, serviços, preços e horários em `index.html`.
2. Ajuste cores, espaçamentos e componentes em `style.css`.
3. Substitua o número placeholder em `script.js` somente se houver um número oficial e autorização para uso.
4. Revise todos os avisos legais, profissionais e de privacidade antes de publicar.
5. Não prometa resultados médicos, estéticos ou terapêuticos sem respaldo e sem avaliação profissional adequada.
6. Confirme registros profissionais, regras de publicidade e exigências legais aplicáveis ao local de atuação.

## Validação do JavaScript

Para verificar a sintaxe do arquivo JavaScript com Node.js, execute dentro da pasta do projeto:

```bash
node --check script.js
```

Se nenhum erro for exibido, a sintaxe foi aceita pelo Node.js. Esse comando apenas verifica a sintaxe; ele não executa a página nem testa o comportamento no navegador.

## Limitações

Este é um exemplo estático de portfólio. Ele não possui:

- backend;
- banco de dados;
- login;
- confirmação real de disponibilidade;
- reserva ou bloqueio de horários;
- pagamentos;
- envio de e-mails;
- painel administrativo;
- integração oficial com sistemas de agendamento;
- coleta ou armazenamento de dados;
- garantia de que o número placeholder funcione no WhatsApp.

Portanto, o formulário apenas demonstra como uma mensagem pode ser montada e aberta no WhatsApp. Ele não confirma agendamentos.

## Aviso médico e de responsabilidade

Este site é somente uma demonstração visual e interativa. Ele não fornece diagnóstico, tratamento, recomendação ou orientação médica. Procedimentos estéticos reais podem envolver riscos, contraindicações e necessidade de avaliação individual. Qualquer decisão relacionada à saúde deve ser tomada com um profissional habilitado.

Os preços e serviços fictícios não constituem oferta comercial. Os profissionais mencionados não existem neste contexto e não devem ser procurados para atendimento.

## Tecnologias utilizadas

- HTML5;
- CSS3;
- JavaScript puro;
- link público `wa.me` do WhatsApp com número placeholder.

Nenhuma dependência externa é carregada pela página.

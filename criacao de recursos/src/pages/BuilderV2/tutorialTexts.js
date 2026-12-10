// Tutorial de cada componente no Editor Estrutural — Versão 2 (popup "?").
// No V2 tudo se edita no próprio componente, como o aluno vê; por isso os passos falam em
// "clique no texto", na barra azul do componente e na engrenagem ⚙ — não em campos de formulário.
//   what  – o que é e como aparece para o aluno
//   when  – quando vale a pena usar
//   steps – passo a passo no Editor V2
//   tips  – dicas e cuidados

const FORMAT = 'Para negrito, itálico ou lista: selecione o trecho e use os botões B, I e lista da barra do componente (ou Ctrl+B e Ctrl+I).';

export const HELP_V2 = {
  intro: {
    what: 'Texto corrido, direto na página e sem moldura. Aceita negrito, itálico e listas.',
    when: 'Introduções, explicações e qualquer parágrafo da aula.',
    steps: [
      'Clique no texto e escreva. Enter ou Shift+Enter pulam de linha.',
      FORMAT,
      'Clique fora do texto para terminar. Ele já fica salvo.',
    ],
    tips: ['Prefira parágrafos de 3 a 6 linhas: textos longos cansam o aluno.', 'Ao colar de outro site, a formatação de lá é descartada. Refaça o negrito pela barra.'],
  },
  heading: {
    what: 'Um título avulso entre os componentes de um capítulo.',
    when: 'Quando um capítulo tem mais de um assunto e você quer separar as partes com um título.',
    steps: [
      'Clique no título e escreva.',
      'Na engrenagem ⚙ da barra do componente, escolha o tamanho (grande, médio ou pequeno) e o alinhamento.',
    ],
    tips: ['Para o título principal do trecho, use o título do próprio capítulo.', 'Títulos curtos funcionam melhor.'],
  },
  image: {
    what: 'Uma imagem centralizada, com legenda opcional. O aluno pode ampliar clicando nela.',
    when: 'Esquemas, fotos, gráficos ou capturas de tela que complementam o texto.',
    steps: [
      'Clique em "⬆ Enviar imagem" para escolher um arquivo do computador, ou cole o endereço da imagem (https://…) na caixa.',
      'Com a imagem no lugar, passe o mouse sobre ela para Trocar, ver o Endereço ou Remover.',
      'Clique em "Legenda (opcional)", abaixo da imagem, para escrever a legenda.',
      'Na engrenagem ⚙, descreva a imagem em "Texto alternativo": é o que os leitores de tela leem.',
    ],
    tips: ['Nunca deixe o texto alternativo em branco: ele garante a acessibilidade.', 'Prefira imagens JPG, PNG ou WEBP de até alguns MB.'],
  },
  video: {
    what: 'Vídeo do YouTube ou do Google Drive, tocando dentro da página.',
    when: 'Aulas gravadas, entrevistas ou demonstrações.',
    steps: [
      'Na faixa de baixo do vídeo, escolha a origem: YouTube ou Google Drive.',
      'Cole o link inteiro do vídeo na caixa ao lado. O editor encontra o código do vídeo sozinho.',
      'Clique na faixa de cima para dar um título (opcional).',
      'Para dar play no editor, primeiro clique no componente para selecioná-lo.',
    ],
    tips: ['O vídeo do Drive precisa estar compartilhado como "qualquer pessoa com o link".', 'Confira na Visão do aluno se o vídeo abre.'],
  },
  carousel: {
    what: 'Galeria de imagens: o aluno vê uma de cada vez e navega pelas setas.',
    when: 'Várias imagens relacionadas, como etapas de um processo ou slides.',
    steps: [
      'Clique em "+ Adicionar imagem" para criar um quadro.',
      'Em cada quadro, envie a imagem ou cole o endereço, e escreva a legenda e o texto alternativo.',
      'Passe o mouse sobre um quadro: ‹ › mudam a ordem e ✕ remove a imagem.',
    ],
    tips: ['Use imagens com proporções parecidas.', 'Evite mais de 8 imagens por carrossel.'],
  },
  dropdown_group: {
    what: 'Itens que abrem e fecham ao clicar (acordeão). O aluno só vê o conteúdo do item que abrir.',
    when: 'Perguntas frequentes, tópicos numerados ou textos longos que ficam melhor divididos em partes.',
    steps: [
      'No editor, todos os itens aparecem abertos. Clique no título e no conteúdo de cada um para escrever.',
      'Use "+ Adicionar item" para criar outro.',
      'Passe o mouse sobre um item: ↑ ↓ mudam a ordem e ✕ remove.',
      'Na engrenagem ⚙, escolha uma ou duas colunas.',
    ],
    tips: ['Numere os títulos (1., 2., 3.) quando a ordem importar.', 'O conteúdo aceita negrito, itálico e listas pela barra.'],
  },
  bullet_cards: {
    what: 'Lista vertical de cartões em destaque, um por item.',
    when: 'Listas curtas e importantes: objetivos, etapas, características.',
    steps: [
      'Clique em um card e escreva. "+ Adicionar card" cria outro.',
      'Deixe a primeira palavra em negrito (botão B) para criar um "rótulo".',
      'Passe o mouse sobre um card: ↑ ↓ mudam a ordem e ✕ remove.',
    ],
    tips: ['Escreva itens de tamanho parecido.', 'Para itens longos, prefira o acordeão.'],
  },
  timeline: {
    what: 'Linha do tempo com marcos. Cada marco mostra o ano e um título e, ao clicar, revela o evento.',
    when: 'História de um tema, evolução de teorias ou sequência de acontecimentos.',
    steps: [
      'Em cada marco, clique no selo para escrever o ano e ao lado para o autor ou título curto.',
      'Escreva a descrição embaixo. O aluno só vê essa parte ao abrir o marco.',
      'Na descrição, para negrito ou lista: selecione o trecho e use os botões B e lista da barra do componente. A descrição já fica toda em itálico.',
      '"+ Adicionar marco" cria outro. Passe o mouse sobre um marco para mudar a ordem (↑ ↓) ou remover (✕).',
    ],
    tips: ['Ordene do mais antigo para o mais recente.', 'O ano pode ser texto, como "Séc. XIX" ou "1990-2000".'],
  },
  data_table: {
    what: 'Tabela com cabeçalho e várias linhas e colunas.',
    when: 'Dados, definições ou qualquer informação que fique mais clara em colunas.',
    steps: [
      'Clique em qualquer célula (inclusive no cabeçalho) e escreva. Nas células, Enter pula de linha.',
      'Dentro de uma célula: para negrito, itálico ou lista com marcadores, selecione o trecho e use os botões B, I e lista da barra do componente.',
      '"+ Linha" e "+ Coluna", abaixo da tabela, aumentam a tabela.',
      'Passe o mouse: o ✕ no cabeçalho remove a coluna e o ✕ no fim da linha remove a linha.',
    ],
    tips: ['Mantenha o texto das células curto.', 'Para comparar só dois lados, use a tabela comparativa.'],
  },
  comparison_table: {
    what: 'Duas colunas lado a lado para comparar dois conceitos.',
    when: 'Contrastes diretos, como presencial x EaD ou vantagens x desvantagens.',
    steps: [
      'Clique nos títulos das duas colunas e escreva.',
      'Em cada linha, escreva o item da esquerda e o correspondente da direita. Enter pula de linha.',
      FORMAT,
      '"+ Adicionar linha" cria outra. O ✕ (ao passar o mouse) remove a linha.',
    ],
    tips: ['Cada linha deve comparar o mesmo aspecto dos dois lados.', 'Para mais de dois conceitos, use a tabela de dados.'],
  },
  reference_box: {
    what: 'Citação em caixa de destaque, com a fonte indicada abaixo.',
    when: 'Citar um autor, trecho de obra ou definição de um documento oficial.',
    steps: [
      'Clique na caixa e cole ou escreva a citação.',
      'Para negrito ou lista: selecione o trecho e use os botões B e lista da barra do componente. A citação já fica toda em itálico.',
      'Clique depois do travessão (—) e escreva a fonte: autor, obra e ano.',
    ],
    tips: ['Copie a citação exatamente como no original.', 'Sempre preencha a fonte, para dar o crédito correto.'],
  },
  conclusion: {
    what: 'Frase curta em destaque, centralizada, com o autor opcional.',
    when: 'Fechar um tópico ou a aula com uma frase de efeito ou uma síntese.',
    steps: [
      'Clique no centro do cartão e escreva a frase. Enter pula de linha.',
      'Para negrito ou lista: selecione o trecho e use os botões B e lista da barra do componente (ou Ctrl+B). A citação já fica toda em itálico.',
      'Se a frase for de alguém, clique em "Autor (opcional)" e escreva o nome.',
    ],
    tips: ['Prefira uma ou duas frases.', 'Para citações acadêmicas com referência completa, use a caixa de referência.'],
  },
  quiz: {
    what: 'Perguntas de múltipla escolha: o aluno escolhe e vê na hora se acertou.',
    when: 'Fixar o conteúdo ao final de um tópico ou da aula.',
    steps: [
      'Clique em "Escreva a pergunta…" e escreva o enunciado. ' + FORMAT,
      'Escreva as alternativas. "+ Adicionar alternativa" cria mais uma.',
      'Clique no círculo (●) da alternativa certa: ela fica verde.',
      '"+ Adicionar pergunta" cria a próxima questão. O ✕ remove a pergunta ou a alternativa.',
    ],
    tips: ['Use de 3 a 5 alternativas por pergunta.', 'Confira na Visão do aluno se marcou a resposta certa.'],
  },
  cta: {
    what: 'Caixa de destaque com uma mensagem e um botão que leva a um link.',
    when: 'Convidar o aluno a uma ação: responder um questionário, acessar um fórum, baixar um material.',
    steps: [
      'Clique na parte de cima e escreva a mensagem. Para itálico ou lista, use os botões I e lista da barra do componente (a mensagem já fica toda em negrito).',
      'Clique na faixa do botão e escreva o texto dele (curto).',
      'Na linha 🔗 "Link do botão", logo abaixo, cole o endereço completo (https://…).',
    ],
    tips: ['Use verbos no botão: "Responder", "Acessar", "Baixar".', 'A linha do link só aparece no editor: o aluno vê apenas o botão.'],
  },
  access_link: {
    what: 'Caixa simples com um ícone de link e um texto clicável.',
    when: 'Materiais complementares, leituras ou sites de apoio.',
    steps: ['Clique no texto ao lado do ícone e diga o que o aluno vai encontrar.', 'Na linha 🔗 "Endereço", logo abaixo, cole o link completo (https://…).'],
    tips: ['O texto deve fazer sentido sozinho: evite "clique aqui".'],
  },
  formula: {
    what: 'Uma equação em destaque, com número, a explicação das variáveis ("onde…") e legenda.',
    when: 'Cálculo, Física, Química, Estatística: sempre que uma equação merecer destaque.',
    steps: [
      'Clique na fórmula para abrir o editor de fórmulas: use os botões de símbolos ou escreva em LaTeX.',
      'Clique fora para ver como fica. Para reações químicas, use \\ce{…} (ex: \\ce{2H2 + O2 -> 2H2O}).',
      'Opcional: o número entre parênteses, o texto "Onde…" e a legenda. Cada um se edita com um clique.',
    ],
    tips: ['No texto, escreva $x^2$ para uma fórmula no meio da frase.', 'Fórmula com erro aparece em vermelho.'],
  },
  formula_sheet: {
    what: 'Cartões lado a lado, cada um com o nome, a fórmula e uma observação.',
    when: 'Resumos e "formulários" de consulta rápida (ex: derivadas básicas, constantes).',
    steps: [
      'Em cada cartão, clique no selo para o nome, na fórmula para editá-la e embaixo para a observação.',
      'Na observação: ' + FORMAT.charAt(0).toLowerCase() + FORMAT.slice(1),
      '"+ Adicionar fórmula" cria outro cartão. Passe o mouse para mudar a ordem (‹ ›) ou remover (✕).',
      'Na engrenagem ⚙, escolha 1, 2 ou 3 colunas.',
    ],
    tips: ['Use 3 colunas para fórmulas curtas e 1 coluna para fórmulas longas.'],
  },
  step_by_step: {
    what: 'Exercício resolvido que o aluno revela um passo por vez.',
    when: 'Exemplos resolvidos em que o raciocínio importa mais que a resposta.',
    steps: [
      'Clique no enunciado e escreva o exercício.',
      'Em cada passo, escreva a explicação e, se quiser, clique em "Fórmula do passo".',
      '"+ Adicionar passo" cria o próximo. Passe o mouse para mudar a ordem (↑ ↓) ou remover (✕).',
      'Na caixa "Resposta", escreva a resposta final em texto, em fórmula ou nos dois.',
    ],
    tips: ['Um raciocínio por passo.', 'A resposta só aparece para o aluno depois do último passo.'],
  },
  callout: {
    what: 'Caixa de destaque com selo: Definição, Teorema, Demonstração, Exemplo, Observação, Dica ou Atenção.',
    when: 'Separar do texto o que o aluno precisa guardar: definições, teoremas, avisos de erros comuns.',
    steps: [
      'Clique no selo (ex: DEFINIÇÃO ▾) para escolher o tipo. "Atenção" fica em tom quente.',
      'Ao lado do selo, escreva um título (opcional).',
      'Clique no texto da caixa e escreva. ' + FORMAT,
    ],
    tips: ['Use poucas caixas por capítulo, para que continuem chamando atenção.'],
  },
  glossary: {
    what: 'Lista de termos com suas definições, em linhas alternadas.',
    when: 'Vocabulário de uma unidade: grandezas, símbolos, conceitos.',
    steps: ['Clique no termo e, ao lado, na definição para escrever.', '"+ Adicionar termo" cria outra linha. O ✕ (ao passar o mouse) remove.'],
    tips: ['Coloque os termos em ordem alfabética.'],
  },
  code_block: {
    what: 'Código com as cores da linguagem, números de linha, botão Copiar e, se quiser, a saída e um botão Executar.',
    when: 'Qualquer exemplo de código: trechos, programas, comandos de terminal, SQL, HTML/CSS.',
    steps: [
      'Na faixa escura de cima, escolha a linguagem e, se quiser, escreva o nome do arquivo.',
      'Clique no código para escrever ou colar (Tab insere espaços). Clique fora para ver colorido.',
      'Opcional: a "Saída esperada" embaixo do código e a legenda.',
      'Na engrenagem ⚙: números de linha, linhas em destaque (ex: 2,4-6) e o botão Executar (JavaScript e HTML).',
    ],
    tips: ['Destaque as linhas que você comenta no texto.', 'O código executado pelo aluno fica isolado: não mexe na página nem no computador dele.'],
  },
  code_tabs: {
    what: 'O mesmo exemplo em abas, uma por linguagem. O aluno escolhe qual ver.',
    when: 'Mostrar o mesmo algoritmo em Python, Java, C… ou comparar sintaxes.',
    steps: [
      'Clique numa aba para abri-la e escolha a linguagem nela.',
      'Clique no código para escrever. Embaixo, a saída esperada (opcional).',
      '"+ Linguagem" cria outra aba. O ✕ na aba aberta a remove.',
      'Na engrenagem ⚙, ligue ou desligue os números de linha.',
    ],
    tips: ['Mantenha a mesma lógica em todas as abas, para a comparação ser justa.'],
  },
  code_quiz: {
    what: 'Um código e uma pergunta ("o que este código imprime?"). O aluno escolhe e vê a sua explicação.',
    when: 'Treinar leitura de código, rastreamento de variáveis e depuração.',
    steps: [
      'Escreva a pergunta, escolha a linguagem e clique no código para escrevê-lo.',
      'Escreva as alternativas e clique no círculo (●) da certa: ela fica verde.',
      'Na caixa "Explicação", diga por que aquela é a resposta. O aluno só vê depois de responder.',
    ],
    tips: ['Use alternativas parecidas: o erro comum do aluno é o melhor distrator.'],
  },
};

// Os ícones da barra azul que aparece em cima do componente selecionado.
export const TOOLBAR_GUIDE = [
  { icon: '⠿', text: 'Arraste para mudar o componente de lugar (até para outro capítulo).' },
  { icon: '↑ ↓', text: 'Sobe ou desce uma posição.' },
  { icon: '⧉', text: 'Duplica o componente.' },
  { icon: '⚙', text: 'Opções que não são texto: tamanho, colunas, espaçamento…' },
  { icon: '?', text: 'Abre este tutorial.' },
  { icon: '🗑', text: 'Exclui (também pela tecla Delete). Dá para desfazer no aviso que aparece.' },
];

// Conteúdo estruturado do e-book "Código da Abundância" (Margarete Faccioli)
// para a leitura interativa dentro do app. Texto extraído de
// conteudo/ebook-original/codigo-abundancia-copy.docx.

export type Block =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string; attr?: string }
  | { type: "tip"; id: string; text: string }
  | { type: "list"; items: { n: string; text: string }[] }
  | { type: "example"; text: string }
  | { type: "crystalGrid" }
  | { type: "affirmations" };

export interface EbookSection {
  id: string;
  kind: "intro" | "chapter" | "bonus" | "closing";
  label: string;
  title: string;
  partNumber?: number;
  partTitle?: string;
  partSubtitle?: string;
  blocks: Block[];
}

export const CRYSTAL_GUIDE_ROWS = [
  { n: 1, title: "Vermelho · Granada / Jaspe Vermelho", text: "Use em dias de decisão ou negociação. Tenha o cristal no ambiente de trabalho ou na bolsa." },
  { n: 2, title: "Laranja · Cornalina", text: "Use em reuniões onde parcerias estão em jogo. Pode ser usada como pulseira." },
  { n: 3, title: "Amarelo · Citrino natural", text: "Tenha no espaço de trabalho. Use amarelo em apresentações e momentos de visibilidade." },
  { n: 4, title: "Verde escuro · Aventurina Verde", text: "Coloque na gaveta de documentos financeiros. Use verde em dias de planejamento." },
  { n: 5, title: "Turquesa · Calcedônia Azul", text: "Use em dias de mudança ou negociação, como pingente próximo ao pescoço." },
  { n: 6, title: "Rosa · Quartzo Rosa", text: "Coloque no centro da casa ou do ambiente familiar. Use rosa em tons suaves." },
  { n: 7, title: "Violeta · Ametista", text: "Tenha no espaço de estudo ou meditação. Use violeta em decisões importantes." },
  { n: 8, title: "Dourado · Quartzo Rosa geométrico", text: "Use dourado em posições estratégicas — maçaneta, porta-canetas, porta-cartões." },
  { n: 9, title: "Branco · Quartzo transparente", text: "Limpa energias residuais. Use branco em momentos de renovação e fechamento." },
];

export const AFFIRMATIONS_LIST = [
  "Eu sou merecedora de prosperidade. Meu sucesso não tira de ninguém — ele inspira e multiplica.",
  "Minha relação com o dinheiro é de respeito e autoridade. Eu o gerencio com sabedoria e ele permanece na minha vida.",
  "Eu reconheço e libero os padrões que me impediam de prosperar. O espaço que criei está sendo preenchido com abundância real.",
  "Eu confio no meu mapa. Meus talentos são ferramentas reais de prosperidade, e eu os uso com intenção e estratégia.",
  "Eu ajo no tempo certo. Reconheço os ciclos da minha vida e me movo com eles, não contra eles.",
  "Minha assinatura e meu nome vibram em alta frequência. A cada vez que eu os uso, reafirmo minha identidade próspera.",
  "Eu sou o código da minha própria abundância. E a virada já começou.",
];

export const EBOOK_SECTIONS: EbookSection[] = [
  {
    id: "mensagem",
    kind: "intro",
    label: "Antes de Começar",
    title: "Uma Mensagem de Margarete Faccioli",
    blocks: [
      { type: "lead", text: "Você tem em mãos mais do que um e-book. Tem um mapa." },
      { type: "p", text: "Ao longo de anos trabalhando com Numerologia Cabalística, percebi algo que se repetia em todas as consultas: as pessoas não estavam sem prosperidade por falta de esforço. Estavam sem ela porque nunca havia ninguém para mostrar onde estavam os vazamentos de energia — os padrões mentais, os bloqueios simbólicos, os ciclos que se repetiam sem que elas conseguissem identificar o porquê." },
      { type: "p", text: "Este guia é o meu presente para você. Uma metodologia completa, direta e acolhedora, para que você possa olhar para o seu próprio mapa e encontrar ali não limitações, mas ferramentas — muitas delas que já estavam no seu nome desde o dia em que nasceu." },
      { type: "p", text: "Leia com calma. Faça os cálculos. Responda às perguntas. E, acima de tudo, permita-se enxergar a si mesma com novos olhos." },
      { type: "quote", text: "O Universo não pune. Ele orienta. E esse guia é parte dessa orientação." },
      { type: "p", text: "Com carinho e estratégia,\nMargarete Faccioli" },
    ],
  },
  {
    id: "como-usar",
    kind: "intro",
    label: "Antes de Mergulhar",
    title: "Como Usar Este Guia",
    blocks: [
      { type: "p", text: "Este material foi criado para ser vivido, não apenas lido. Cada parte tem uma função específica na sua jornada:" },
      { type: "list", items: [
        { n: "1", text: "O Despertar do Código — Entenda a metodologia e a simbologia dos números." },
        { n: "2", text: "Identificando Bloqueios — Reconheça os padrões que drenam sua energia financeira." },
        { n: "3", text: "As Chaves da Ativação — Calcule seu DNA Financeiro e aprenda a usá-lo." },
        { n: "4", text: "O Tempo da Abundância — Entenda seus ciclos e saiba quando agir." },
        { n: "5", text: "Prática e Harmonização — Rituais, assinatura e os 21 dias de ancoragem." },
      ]},
      { type: "p", text: "Tenha em mãos sua certidão de nascimento. Reserve um caderno para os cálculos. Crie um ambiente tranquilo para essa leitura." },
      { type: "tip", id: "como-usar-1", text: "Não pule partes. Cada capítulo constrói sobre o anterior. A transformação real acontece quando você percorre o mapa inteiro." },
    ],
  },

  // PARTE 1
  {
    id: "cap-1",
    kind: "chapter",
    label: "Capítulo 1",
    title: "Bem-vindo ao Portal da Prosperidade",
    partNumber: 1,
    partTitle: "O Despertar do Código",
    partSubtitle: "Como os números moldam sua realidade financeira",
    blocks: [
      { type: "lead", text: "Prosperidade não é sorte. Não é herança. Não é uma benção reservada para poucos." },
      { type: "p", text: "Prosperidade é frequência. E frequência pode ser lida, compreendida e ajustada." },
      { type: "p", text: "A Numerologia Cabalística existe há milênios exatamente para isso: funcionar como um mapa detalhado da sua trajetória de vida, revelando onde estão seus talentos naturais, seus desafios recorrentes e — especialmente — onde a energia da abundância está encontrando obstáculos." },
      { type: "p", text: "Diferente do que muitos pensam, esse não é um sistema de crenças que exige fé cega. É um sistema simbólico de autoconhecimento, tão profundo quanto a psicologia e tão prático quanto uma planilha financeira." },
      { type: "quote", text: "Quando você para de ver os números como matemática e começa a vê-los como linguagem, o mapa da sua vida ganha uma dimensão completamente nova.", attr: "Margarete Faccioli" },
      { type: "tip", id: "cap-1-1", text: "A partir de hoje, observe os números que aparecem repetidamente na sua vida. Datas, valores, endereços, horários. Eles carregam mensagens que seu campo vibracional reconhece — mesmo que sua mente consciente ainda não saiba decodificá-los." },
    ],
  },
  {
    id: "cap-2",
    kind: "chapter",
    label: "Capítulo 2",
    title: "O que é a Numerologia Cabalística",
    blocks: [
      { type: "lead", text: "A Numerologia Cabalística não é a mesma coisa que a numerologia popular que você encontra em revistas." },
      { type: "p", text: "Ela é um sistema complexo e estruturado, enraizado na tradição da Cabala — palavra que, em hebraico, significa literalmente 'receber'." },
      { type: "p", text: "Receber o quê? O conhecimento que transcende o visível. A compreensão de que cada elemento do universo — incluindo letras, nomes e datas — possui uma vibração específica que se conecta com padrões maiores de existência." },
      { type: "p", text: "Nessa tradição, a realidade é organizada em quatro dimensões que se interpenetram:" },
      { type: "list", items: [
        { n: "🜃", text: "O plano material (a terra) — onde a prosperidade se manifesta fisicamente" },
        { n: "🜄", text: "O plano emocional (a água) — onde os bloqueios afetivos surgem" },
        { n: "🜁", text: "O plano mental (o ar) — onde os padrões de pensamento se formam" },
        { n: "🜂", text: "O plano espiritual (o fogo) — onde o propósito original da sua vida está inscrito" },
      ]},
      { type: "p", text: "A Numerologia Cabalística trabalha com todos esses planos simultaneamente. Quando calculamos seu mapa, não estamos apenas fazendo aritmética — estamos lendo a linguagem simbólica que conecta quem você é com o que você veio fazer nesta vida." },
      { type: "tip", id: "cap-2-1", text: "Entenda seu nome como um mantra pessoal. Cada vez que ele é pronunciado, uma vibração específica é ativada no campo energético ao seu redor." },
    ],
  },
  {
    id: "cap-3",
    kind: "chapter",
    label: "Capítulo 3",
    title: "A Simbologia dos Números 1 a 9",
    blocks: [
      { type: "lead", text: "Cada número de 1 a 9 possui uma essência própria — um aspecto 'luz' que representa seu potencial máximo, e um aspecto 'sombra' que revela os desafios a serem superados." },
      { type: "p", text: "Para atrair prosperidade, precisamos vibrar no aspecto equilibrado de cada energia. Os números e suas essências financeiras:" },
      { type: "list", items: [
        { n: "1", text: "Iniciativa e Liderança — a coragem de empreender e liderar. Sombra: isolamento e teimosia." },
        { n: "2", text: "Parceria e Sensibilidade — prosperidade por conexões e colaborações. Sombra: dependência excessiva." },
        { n: "3", text: "Comunicação e Criatividade — riqueza pela expressão e relacionamento. Sombra: dispersão." },
        { n: "4", text: "Disciplina e Construção — bases sólidas pelo planejamento. Sombra: rigidez." },
        { n: "5", text: "Liberdade e Versatilidade — riqueza pela adaptabilidade. Sombra: excessos e fuga de compromissos." },
        { n: "6", text: "Responsabilidade e Cuidado — prosperidade por servir com amor. Sombra: sacrifício excessivo." },
        { n: "7", text: "Conhecimento e Análise — sucesso pelo domínio técnico. Sombra: isolamento." },
        { n: "8", text: "Gestão e Poder Material — autoridade e equilíbrio financeiro. Sombra: ganância ou medo do dinheiro." },
        { n: "9", text: "Generosidade e Universalidade — abundância pela generosidade. Sombra: apego ao passado." },
      ]},
      { type: "tip", id: "cap-3-1", text: "Identifique qual desses números aparece com mais frequência no seu dia a dia — em datas, valores recebidos, endereços. Isso já é um sinal do campo vibracional mais ativo na sua vida agora." },
    ],
  },
  {
    id: "cap-4",
    kind: "chapter",
    label: "Capítulo 4",
    title: "Seu Nome: A Mala de Ferramentas da Sua Vida",
    blocks: [
      { type: "lead", text: "Imagine que ao nascer, você recebeu uma mala. Dentro dela, todas as ferramentas que você precisaria para cumprir sua missão nesta vida." },
      { type: "p", text: "Algumas são perfeitas para abrir cofres. Outras precisam de ajuste. E algumas — quando mal usadas — podem até trabalhar contra você. Essa mala é o seu nome original de nascimento." },
      { type: "p", text: "Não foi por acaso que seus pais escolheram esse nome. Na perspectiva cabalística, existe uma força maior que guia esse processo — garantindo que as ferramentas certas estejam disponíveis para a jornada que você veio cumprir." },
      { type: "p", text: "É por isso que trabalhamos sempre com o nome completo exatamente como consta na certidão de nascimento. Qualquer abreviação, apelido ou variação representa uma versão incompleta — e portanto menos poderosa — do seu mapa original." },
      { type: "tip", id: "cap-4-1", text: "Agora mesmo, pegue sua certidão de nascimento e escreva seu nome completo exatamente como ele aparece no documento, com todos os acentos. Esse será o nome usado em todos os cálculos a seguir." },
    ],
  },

  // PARTE 2
  {
    id: "cap-5",
    kind: "chapter",
    label: "Capítulo 5",
    title: "Dívidas Cármicas: Os Avisos do Seu Mapa",
    partNumber: 2,
    partTitle: "Identificando Bloqueios",
    partSubtitle: "Onde a energia da prosperidade está vazando",
    blocks: [
      { type: "lead", text: "Antes de falarmos em bloqueios, precisamos deixar algo muito claro: as Dívidas Cármicas não são punições." },
      { type: "p", text: "Elas são avisos. São como aquele alarme que dispara no painel do carro antes que o motor quebre — não para te assustar, mas para te dizer que algo precisa de atenção antes que a situação piore." },
      { type: "p", text: "Na Numerologia Cabalística, as Dívidas Cármicas aparecem como números específicos (13, 14, 16 e 19) nos seus cálculos de Motivação, Expressão ou Destino — antes da redução final. Elas indicam padrões que, em algum momento da sua trajetória, criaram desequilíbrios que ainda precisam ser ajustados." },
      { type: "list", items: [
        { n: "13", text: "O Esforço Consciente — indica padrões de estagnação ou de esforço mal direcionado em jornadas anteriores. Pede organização, disciplina e método em vez de esperar que as coisas se resolvam sozinhas." },
        { n: "14", text: "A Lição da Temperança — desequilíbrios ligados a excessos. Se manifesta como dificuldade em manter bases financeiras sólidas. Veja o Capítulo 6." },
        { n: "16", text: "A Queda da Torre — surge quando estruturas foram construídas sobre vaidade, egoísmo ou ilusão. Veja o Capítulo 7." },
        { n: "19", text: "A Lição da Colaboração — indica um padrão de individualismo excessivo ou abuso de poder pessoal em jornadas anteriores. Pede que se aprenda a colaborar e pedir ajuda, em vez de depender apenas da própria força." },
      ]},
      { type: "tip", id: "cap-5-1", text: "Ao calcular seus números, preste atenção especial quando um resultado parcial for 13, 14, 16 ou 19 — mesmo que depois seja reduzido a um único dígito." },
    ],
  },
  {
    id: "cap-6",
    kind: "chapter",
    label: "Capítulo 6",
    title: "A Instabilidade do 14: A Lição da Temperança",
    blocks: [
      { type: "lead", text: "Das quatro dívidas cármicas, o 14 é um dos que mais impacta diretamente a construção de patrimônio." },
      { type: "p", text: "Sua essência é a instabilidade. Ela indica que, em jornadas anteriores, houve desequilíbrios sérios — abusos de prazer, vidas desregradas às custas do bem-estar alheio ou do próprio. Na vida presente, esse padrão se manifesta como uma dificuldade genuína em manter bases financeiras sólidas." },
      { type: "p", text: "Quem carrega o 14 pode reconhecer esses sintomas:" },
      { type: "list", items: [
        { n: "·", text: "Períodos de boa renda seguidos de perdas inexplicáveis" },
        { n: "·", text: "Sensação de que o dinheiro 'escorrega entre os dedos'" },
        { n: "·", text: "Dificuldade em manter acordos e compromissos financeiros" },
        { n: "·", text: "Traições repetidas em parcerias de negócios" },
      ]},
      { type: "p", text: "A solução não é uma técnica mágica. É a Temperança — a virtude do equilíbrio consciente. Aprender a poupar de forma consistente, moderar os impulsos de consumo e manter o foco em objetivos de longo prazo são as práticas que 'pagam' essa dívida." },
      { type: "tip", id: "cap-6-1", text: "Se você se identificou com os sintomas do 14, comece pequeno: defina um valor fixo — mesmo que simbólico — para poupar todo mês, sem exceção." },
    ],
  },
  {
    id: "cap-7",
    kind: "chapter",
    label: "Capítulo 7",
    title: "A Queda da Torre: A Lição da Humildade",
    blocks: [
      { type: "lead", text: "O 16 é o arcano d'A Torre no Tarô — aquela imagem perturbadora de uma torre sendo atingida por um raio, com figuras caindo." },
      { type: "p", text: "Perturbadora para quem não entende. Libertadora para quem compreende a mensagem." },
      { type: "p", text: "A Dívida Cármica 16 surge quando estruturas foram construídas sobre bases de vaidade, egoísmo ou ilusão. A vida, então, providencia os 'raios' necessários para derrubar o que não tem sustentação real — não para destruir, mas para que uma reconstrução mais verdadeira e duradoura possa acontecer." },
      { type: "list", items: [
        { n: "·", text: "Perdas bruscas de posição, reputação ou fortuna" },
        { n: "·", text: "Planos que pareciam sólidos e desmoronaram sem aviso claro" },
        { n: "·", text: "A sensação de 'recomeçar do zero' mais de uma vez" },
      ]},
      { type: "p", text: "A saída para o 16 é a humildade genuína — não a submissão, mas a abertura para construir sobre fundamentos reais." },
      { type: "tip", id: "cap-7-1", text: "Pergunte-se honestamente: 'Meus projetos financeiros atuais estão ancorados em valores reais ou em imagem e vaidade?'" },
    ],
  },
  {
    id: "cap-8",
    kind: "chapter",
    label: "Capítulo 8",
    title: "Lições Cármicas: O que Você Ainda Precisa Aprender",
    blocks: [
      { type: "lead", text: "Diferente das Dívidas Cármicas, as Lições Cármicas indicam o que ainda não foi suficientemente desenvolvido." },
      { type: "p", text: "Elas aparecem quando determinados números estão completamente ausentes no seu nome de nascimento. Se não existe nenhuma letra no seu nome cujo valor numérico seja 8, por exemplo, você carrega a Lição Cármica 8 — a gestão financeira é uma habilidade que o universo vai colocar repetidamente em teste até que você a desenvolva." },
      { type: "list", items: [
        { n: "1", text: "Dificuldade em tomar iniciativa e liderar. A vida exige autonomia e coragem de agir sem aprovação." },
        { n: "4", text: "Resistência à disciplina e ao planejamento. A vida testa através de instabilidades que só se resolvem com organização." },
        { n: "8", text: "Relação conflituosa com o dinheiro e o poder material, até que uma gestão consciente seja desenvolvida." },
      ]},
      { type: "tip", id: "cap-8-1", text: "Escreva todos os números de 1 a 9 e vá eliminando aqueles que aparecem como valor de pelo menos uma letra do seu nome. Os que sobram são suas lições." },
    ],
  },
  {
    id: "cap-9",
    kind: "chapter",
    label: "Capítulo 9",
    title: "Tendências Ocultas: O Perigo do Excesso",
    blocks: [
      { type: "lead", text: "Se a ausência de um número cria uma Lição, o excesso cria o que chamamos de Tendência Oculta." },
      { type: "p", text: "A Tendência Oculta 8, por exemplo, surge quando o número 8 aparece mais de três vezes no seu nome. Isso cria uma atração intensa pelo mundo material — o que pode ser ótimo para gerar renda, mas perigoso se não for equilibrado com outros valores." },
      { type: "list", items: [
        { n: "·", text: "Ganância ou apego excessivo ao dinheiro" },
        { n: "·", text: "Sacrifício de relacionamentos em nome do trabalho" },
        { n: "·", text: "Sensação de que 'nunca é suficiente', mesmo quando a renda é boa" },
        { n: "·", text: "Dificuldade em compartilhar e em confiar em parceiros financeiros" },
      ]},
      { type: "p", text: "O objetivo não é eliminar a tendência, mas equilibrá-la." },
      { type: "tip", id: "cap-9-1", text: "Inclua na sua rotina práticas de generosidade intencional — doação financeira ou compartilhamento de conhecimento. Isso reequilibra o campo vibracional da Tendência 8." },
    ],
  },

  // PARTE 3
  {
    id: "cap-10",
    kind: "chapter",
    label: "Capítulo 10",
    title: "A Tabela Caldeu-Hebraica",
    partNumber: 3,
    partTitle: "As Chaves da Ativação",
    partSubtitle: "Calculando seu DNA Financeiro",
    blocks: [
      { type: "lead", text: "Agora chegamos ao coração técnico da metodologia." },
      { type: "p", text: "Para calcular seus números, precisamos converter as letras do seu nome em valores numéricos usando a Tabela Caldeu-Hebraica:" },
      { type: "list", items: [
        { n: "1", text: "A, I, J, Q, Y" },
        { n: "2", text: "B, K, R" },
        { n: "3", text: "C, G, L, S" },
        { n: "4", text: "D, M, T" },
        { n: "5", text: "E, N, H" },
        { n: "6", text: "U, V, X, W" },
        { n: "7", text: "O, Z" },
        { n: "8", text: "F, P" },
        { n: "9", text: "Sem correspondência direta — reservado ao Arcano Maior" },
      ]},
      { type: "p", text: "Na Numerologia Cabalística, os sinais gráficos do português não são decorativos — eles alteram a voltagem da letra:" },
      { type: "list", items: [
        { n: "~", text: "Til — soma +3 ao valor da letra base" },
        { n: "Ç", text: "Cedilha — vale 6 independentemente" },
        { n: "´", text: "Acento agudo — soma +2 ao valor da letra base" },
        { n: "^", text: "Circunflexo — soma +7 ao valor da letra base" },
      ]},
      { type: "tip", id: "cap-10-1", text: "Use sempre o nome exatamente como consta na certidão de nascimento, com todos os acentos e sinais. Cada caractere importa." },
    ],
  },
  {
    id: "cap-11",
    kind: "chapter",
    label: "Capítulo 11",
    title: "Número de Motivação: O Desejo da Sua Alma",
    blocks: [
      { type: "lead", text: "O Número de Motivação — também chamado de Número de Alma — é calculado somando apenas as vogais do seu nome completo." },
      { type: "p", text: "Ele revela o que sua alma genuinamente deseja; a força interior que te move mesmo quando ninguém está olhando. No campo financeiro, esse número responde à pergunta: o que você realmente busca através da prosperidade?" },
      { type: "p", text: "Como calcular: escreva seu nome completo, sublinhe as vogais (A,E,I,O,U, incluindo acentuadas), atribua o valor de cada uma pela tabela, some tudo e reduza a um único dígito (exceto 11 e 22, Números Mestres)." },
      { type: "list", items: [
        { n: "1", text: "Busca independência e autonomia. Quer prosperar para não precisar depender de ninguém." },
        { n: "2", text: "Busca segurança emocional através da estabilidade. Prospera melhor em parcerias de confiança." },
        { n: "3", text: "Busca alegria e expressão. O dinheiro é meio de viver criativamente e com liberdade." },
        { n: "4", text: "Busca solidez e permanência. Quer construir algo que dure para as próximas gerações." },
        { n: "5", text: "Busca liberdade e movimento. Quer prosperar sem se sentir presa a uma rotina ou a um único caminho." },
        { n: "6", text: "Busca cuidar e nutrir. Prospera quando a riqueza serve ao bem da família e da comunidade." },
        { n: "7", text: "Busca profundidade e verdade. Quer prosperar através do domínio de um conhecimento, não apenas do acúmulo." },
        { n: "8", text: "Busca poder e realização material. Tem uma ambição natural que, quando honrada, torna-se força propulsora." },
        { n: "9", text: "Busca significado e contribuição. Quer que sua prosperidade sirva a algo maior do que ela mesma." },
      ]},
      { type: "tip", id: "cap-11-1", text: "Se sua Motivação for o 8 ou o 1, pare de pedir desculpas pela sua ambição. Ela é a engrenagem natural da sua alma para manifestar no mundo material." },
    ],
  },
  {
    id: "cap-12",
    kind: "chapter",
    label: "Capítulo 12",
    title: "Número de Impressão: Sua Marca no Mercado",
    blocks: [
      { type: "lead", text: "Enquanto a Motivação revela o que está dentro, a Impressão revela o que está fora — como o mundo te enxerga." },
      { type: "p", text: "Calculada pela soma das consoantes, ela descreve a imagem que você projeta naturalmente e o que as pessoas esperam de você em termos de competência e presença. No campo dos negócios, a Impressão determina o tipo de oportunidade que vai naturalmente em sua direção." },
      { type: "list", items: [
        { n: "1", text: "Transmite liderança e coragem. Atrai naturalmente posições de comando e independência." },
        { n: "2", text: "Transmite gentileza e diplomacia. Atrai naturalmente parcerias e papéis de mediação." },
        { n: "3", text: "Transmite criatividade e carisma. Atrai oportunidades ligadas à comunicação e ao público." },
        { n: "4", text: "Transmite confiabilidade e organização. Atrai projetos que exigem estrutura e comprometimento." },
        { n: "5", text: "Transmite dinamismo e versatilidade. Atrai oportunidades ligadas a mudança, negociação e novidade." },
        { n: "6", text: "Transmite acolhimento e responsabilidade. Atrai naturalmente papéis de cuidado, família e comunidade." },
        { n: "7", text: "Transmite seriedade e profundidade intelectual. Atrai oportunidades ligadas a especialização e consultoria." },
        { n: "8", text: "Transmite autoridade e capacidade executiva. Atrai naturalmente grandes negócios e parcerias de alto nível." },
        { n: "9", text: "Transmite generosidade e visão ampla. Atrai causas e projetos de impacto coletivo." },
      ]},
      { type: "tip", id: "cap-12-1", text: "Use sua Impressão conscientemente. Em reuniões financeiras ou negociações, posicione-se alinhada ao arquétipo do seu número." },
    ],
  },
  {
    id: "cap-13",
    kind: "chapter",
    label: "Capítulo 13",
    title: "Número de Expressão: Sua Ferramenta de Ganho",
    blocks: [
      { type: "lead", text: "O Número de Expressão é o mais completo dos três: ele soma todas as letras do nome — vogais, consoantes, acentos e sinais gráficos." },
      { type: "p", text: "Se a Motivação é o motor e a Impressão é a embalagem, a Expressão é o veículo completo — o conjunto de talentos e ferramentas que você trouxe para esta vida." },
      { type: "list", items: [
        { n: "1", text: "Talento para liderar e inaugurar. Prospera empreendendo ou em posições de pioneirismo." },
        { n: "2", text: "Talento para mediar e unir. Prospera em parcerias, atendimento e trabalho em equipe." },
        { n: "3", text: "Talento para comunicar e criar. Prospera em marketing, ensino, arte e vendas." },
        { n: "4", text: "Talento para organizar e construir. Prospera com planejamento sólido e trabalho metódico." },
        { n: "5", text: "Talento para persuadir e adaptar. Prospera em ambientes dinâmicos e de negociação." },
        { n: "6", text: "Talento para cuidar e servir. Prospera em áreas ligadas à família, saúde, educação e comunidade." },
        { n: "7", text: "Talento para pesquisar e analisar. Prospera como especialista, consultora ou pesquisadora." },
        { n: "8", text: "Talento para gerir em grande escala. Prospera em posições executivas e negócios de impacto." },
        { n: "9", text: "Talento para inspirar e unir causas. Prospera em projetos filantrópicos, artísticos ou de alcance social." },
      ]},
      { type: "tip", id: "cap-13-1", text: "Se você está lutando financeiramente numa área que não condiz com sua Expressão, talvez o esforço esteja sendo aplicado no lugar errado." },
    ],
  },
  {
    id: "cap-14",
    kind: "chapter",
    label: "Capítulo 14",
    title: "O Número 8 e a Maestria Material",
    blocks: [
      { type: "lead", text: "Em toda a Numerologia Cabalística, o 8 ocupa uma posição única: é o regente máximo da gestão, da justiça material e do equilíbrio financeiro." },
      { type: "p", text: "Não é coincidência que, visualmente, o 8 seja o símbolo do infinito posicionado verticalmente — a dança constante entre o dar e o receber, entre o material e o espiritual." },
      { type: "p", text: "A Lei que rege o 8 é a Lei da Causa e Efeito — e ela é absolutamente precisa: você colhe exatamente o que plantou, não mais, não menos. O verdadeiro mestre do 8 não é escravo do dinheiro nem o desperdiça. Ele usa as finanças como ferramentas para crescimento." },
      { type: "quote", text: "O dinheiro é um amplificador. Ele torna maiores as qualidades que você já tem — as boas e as que ainda precisam ser trabalhadas.", attr: "Margarete Faccioli" },
      { type: "tip", id: "cap-14-1", text: "Se você não possui a vibração 8 no seu nome, isso não significa que prosperidade não é para você — busque educação financeira e organize seu dinheiro com disciplina crescente." },
    ],
  },

  // PARTE 4
  {
    id: "cap-15",
    kind: "chapter",
    label: "Capítulo 15",
    title: "Número de Destino: O Propósito que Guia Tudo",
    partNumber: 4,
    partTitle: "O Tempo da Abundância",
    partSubtitle: "Quando as portas se abrem para você",
    blocks: [
      { type: "lead", text: "Se o nome revela quem você é, a data de nascimento revela para onde você vai." },
      { type: "p", text: "O Número de Destino é calculado somando todos os dígitos da sua data de nascimento completa. Ele responde: por que você nasceu? Para onde a sua vida está naturalmente inclinada?" },
      { type: "example", text: "15/03/1985 → 1+5+0+3+1+9+8+5 = 32 → 3+2 = Destino 5" },
      { type: "list", items: [
        { n: "1", text: "Seu sucesso vem da autonomia e do pioneirismo. Você está aqui para liderar, não para seguir." },
        { n: "2", text: "Seu sucesso vem da cooperação e da sensibilidade. Você está aqui para unir pessoas e mediar." },
        { n: "3", text: "Seu sucesso vem da expressão e da alegria de criar. Você está aqui para comunicar e inspirar." },
        { n: "4", text: "Seu sucesso vem da construção consistente. Bases sólidas são sua marca e sua proteção." },
        { n: "5", text: "Seu sucesso vem da versatilidade e das conexões. A prosperidade chega através de mudanças e trocas." },
        { n: "6", text: "Seu sucesso vem do cuidado e da responsabilidade. Você está aqui para servir com amor e construir lar e comunidade." },
        { n: "7", text: "Seu sucesso vem do conhecimento profundo. Você está aqui para estudar, especializar-se e ensinar." },
        { n: "8", text: "Seu caminho é ligado à realização material. Aptidão natural para negócios de grande escala." },
        { n: "9", text: "Seu sucesso vem da generosidade e do desapego. Você está aqui para contribuir com algo maior do que você." },
        { n: "11", text: "Número Mestre. Seu destino é inspirar e iluminar através do exemplo e da intuição." },
        { n: "22", text: "Número Mestre. Seu destino é construir algo que impacte muitas vidas — serviço coletivo." },
      ]},
      { type: "tip", id: "cap-15-1", text: "Seu Destino não é uma prisão — é um vetor. Quanto mais você alinha suas escolhas com sua essência, mais a vida 'colabora' com seus projetos." },
    ],
  },
  {
    id: "cap-16",
    kind: "chapter",
    label: "Capítulo 16",
    title: "A Missão da Maturidade: O Grande Farol",
    blocks: [
      { type: "lead", text: "Por volta dos 45 anos, muitas pessoas experienciam algo desconcertante: alcançaram conquistas materiais significativas, mas sentem um vazio inexplicável." },
      { type: "p", text: "Esse chamado tem um nome na Numerologia: é a ativação do Número de Missão — também chamado de Número da Maturidade. Calculado pela soma do seu Destino com sua Expressão, ele representa o grande farol que orienta a segunda metade da vida." },
      { type: "p", text: "Para a prosperidade, a Missão é especialmente relevante porque indica qual tipo de contribuição traz a sensação de plenitude — e geralmente é essa contribuição que gera os maiores frutos financeiros da vida." },
      { type: "tip", id: "cap-16-1", text: "Não espere os 45 anos para investigar sua Missão. Quanto mais cedo você identificar o que te preenche de verdade, mais tempo tem para construir uma prosperidade alinhada com esse propósito." },
    ],
  },
  {
    id: "cap-17",
    kind: "chapter",
    label: "Capítulo 17",
    title: "Ciclos de Vida: O Ritmo da Colheita",
    blocks: [
      { type: "lead", text: "A vida se organiza em três grandes Ciclos — períodos extensos que definem o tom de cada fase da existência." },
      { type: "list", items: [
        { n: "·", text: "Ciclo Formativo (mês de nascimento) — infância e juventude, o período de formar a identidade." },
        { n: "·", text: "Ciclo Produtivo (dia de nascimento) — fase adulta, maior atividade e construção." },
        { n: "·", text: "Ciclo da Colheita (ano de nascimento) — maturidade, onde você recebe o que plantou." },
      ]},
      { type: "p", text: "Essa última revelação é poderosa: os resultados financeiros que você vive hoje são, em grande medida, a colheita das sementes que você plantou (ou não) nos ciclos anteriores. Isso não é para gerar culpa — é para gerar poder." },
      { type: "tip", id: "cap-17-1", text: "Se você está no Ciclo da Colheita e os resultados não são o esperado, não é tarde. É o momento de revisar as sementes que ainda podem ser plantadas." },
    ],
  },
  {
    id: "cap-18",
    kind: "chapter",
    label: "Capítulo 18",
    title: "Anos Pessoais: Quando Investir e Quando Pausar",
    blocks: [
      { type: "lead", text: "A cada aniversário, você inicia um novo capítulo — um Ano Pessoal numerado de 1 a 9, que dita o tom dos próximos 12 meses." },
      { type: "example", text: "Nascida em 15/03, aniversário em 2024 → 1+5+0+3+2+0+2+4 = 17 → 1+7 = Ano Pessoal 8" },
      { type: "list", items: [
        { n: "1", text: "Plantio — inaugurar projetos, apostas corajosas, novas direções." },
        { n: "2", text: "Paciência — parcerias, detalhes, construção silenciosa." },
        { n: "3", text: "Expansão — comunicação, visibilidade, novas conexões." },
        { n: "4", text: "Consolidação — organizar e fortalecer bases. Não é ano de grandes apostas." },
        { n: "5", text: "Movimento — mudanças e oportunidades rápidas. Esteja adaptável." },
        { n: "6", text: "Responsabilidade — família, casa e compromissos em destaque." },
        { n: "7", text: "Introspecção — estudo e recolhimento. Correr atrás de dinheiro tende a afastá-lo." },
        { n: "8", text: "Colheita — o grande momento de realização material." },
        { n: "9", text: "Fechamento — resolva pendências, prepare o terreno para um novo ciclo." },
      ]},
      { type: "tip", id: "cap-18-1", text: "Se você está em um Ano 7 e está desesperada atrás de dinheiro, respire. O Ano 8 está logo à frente." },
    ],
  },

  // PARTE 5
  {
    id: "cap-19",
    kind: "chapter",
    label: "Capítulo 19",
    title: "A Faxina da Prosperidade",
    partNumber: 5,
    partTitle: "Prática e Harmonização",
    partSubtitle: "Ancorando a nova vibração na sua vida",
    blocks: [
      { type: "lead", text: "O universo não habita o caos. A abundância — como qualquer energia — precisa de espaço para se instalar." },
      { type: "p", text: "Antes de atrair o novo, precisamos liberar o que está estagnado. Não é superstição — é física. Ambientes congestionados são depósitos de energia parada que pesam sobre a clareza mental necessária para boas decisões financeiras." },
      { type: "list", items: [
        { n: "·", text: "Gavetas e armários — guarde apenas o que usa e tem valor real." },
        { n: "·", text: "Objetos quebrados — conserte ou descarte." },
        { n: "·", text: "Documentos antigos — clareza administrativa reflete clareza mental." },
        { n: "·", text: "Aparelhos com defeito — podem 'emperrar' projetos." },
        { n: "·", text: "Geladeira e despensa — reflete como você cuida do que alimenta o patrimônio." },
      ]},
      { type: "tip", id: "cap-19-1", text: "Reserve um final de semana para a Faxina da Prosperidade completa. Comece pela gaveta mais entulhada da casa." },
    ],
  },
  {
    id: "cap-20",
    kind: "chapter",
    label: "Capítulo 20",
    title: "Sua Assinatura: A Marca Energética",
    blocks: [
      { type: "lead", text: "A sua assinatura não é apenas burocracia. Ela é a sua marca energética — o símbolo mais repetido da sua existência." },
      { type: "p", text: "O que evitar: traços que voltam para trás, rabiscos 'embolados', cortes sobre o próprio nome, pontos finais após o nome, traços que caem para baixo." },
      { type: "p", text: "O que buscar: traço firme e para frente, forma limpa e legível, traço ascendente, sem excessos decorativos." },
      { type: "tip", id: "cap-20-1", text: "Observe sua assinatura atual com novos olhos. Onde ela vai? O traço sobe ou desce? Há cortes ou voltas?" },
    ],
  },
  {
    id: "cap-21",
    kind: "chapter",
    label: "Capítulo 21",
    title: "O Nome de Realização: Sintonizando o Sucesso",
    blocks: [
      { type: "lead", text: "Quando o mapa numerológico revela bloqueios significativos, existe uma ferramenta de ajuste chamada Nome de Realização." },
      { type: "p", text: "Não se trata de mudar sua identidade. É uma harmonização sutil da nomenclatura ou da assinatura, guiada por um numerólogo, para que a soma vibre em números de poder — especialmente o 8." },
      { type: "list", items: [
        { n: "1", text: "Análise completa do Triângulo da Vida (nome e data de nascimento)" },
        { n: "2", text: "Identificação dos bloqueios e sequências a neutralizar" },
        { n: "3", text: "Cálculo do Nome de Realização harmonizado pelo numerólogo" },
        { n: "4", text: "Treinamento e implementação gradual da nova assinatura" },
      ]},
      { type: "tip", id: "cap-21-1", text: "O Nome de Realização não substitui o trabalho interno — ele amplifica. A música muda quando os dois estão alinhados." },
    ],
  },
  {
    id: "cap-22",
    kind: "chapter",
    label: "Capítulo 22",
    title: "O Ritual dos 21 Dias: Ancorando a Nova Energia",
    blocks: [
      { type: "lead", text: "21 dias. Esse é o tempo que a neurociência e a tradição esotérica concordam ser necessário para criar um novo padrão." },
      { type: "list", items: [
        { n: "1", text: "Escolha um horário fixo diário — preferencialmente pela manhã." },
        { n: "2", text: "Escreva seu Nome de Realização 11 vezes com intenção e foco." },
        { n: "3", text: "Declare em voz alta sua intenção de prosperidade." },
        { n: "4", text: "Faça uma pequena ação financeira consciente naquele dia." },
        { n: "5", text: "Registre uma conquista ou percepção do dia anterior relacionada à abundância." },
      ]},
      { type: "p", text: "Se por algum motivo você perder um dia, não comece do zero — retome com o dobro da intenção no dia seguinte." },
      { type: "tip", id: "cap-22-1", text: "Os primeiros efeitos costumam aparecer entre o 7º e o 14º dia. Se em três meses você não perceber mudança, continue por mais um ciclo de 21 dias." },
    ],
  },

  {
    id: "fechamento",
    kind: "closing",
    label: "O Próximo Passo",
    title: "É um Novo Tempo, com tudo para dar certo",
    blocks: [
      { type: "p", text: "Você chegou até aqui. Isso não é pouca coisa. Enquanto muitas pessoas continuam repetindo os mesmos padrões sem nunca parar para olhar o próprio mapa, você escolheu diferente." },
      { type: "p", text: "O Código da Abundância não é uma fórmula mágica. É uma bússola. E agora que você sabe usá-la, a responsabilidade — e o poder — da sua prosperidade está completamente nas suas mãos." },
      { type: "p", text: "Trace suas metas. Harmonize sua assinatura. Cuide do seu ambiente. Complete os 21 dias. E, acima de tudo, aja — porque o Universo apoia quem se move." },
      { type: "quote", text: "Você é o único responsável pela grande virada que está por vir — desde o momento em que assume o comando da sua própria energia.", attr: "Margarete Faccioli" },
    ],
  },

  {
    id: "bonus-1",
    kind: "bonus",
    label: "Bônus 1",
    title: "Guia de Cores e Cristais",
    blocks: [
      { type: "p", text: "Para preencher suas Lições Cármicas e amplificar suas vibrações de poder. Eles não substituem o trabalho interno, mas ampliam o campo vibracional que você está cultivando." },
      { type: "crystalGrid" },
      { type: "tip", id: "bonus-1-1", text: "Cristais precisam ser limpos periodicamente — luz do sol por algumas horas ou luz da lua cheia." },
    ],
  },
  {
    id: "bonus-2",
    kind: "bonus",
    label: "Bônus 2",
    title: "Calendário Estratégico",
    blocks: [
      { type: "p", text: "Assim como os Anos Pessoais, cada mês carrega uma vibração específica." },
      { type: "example", text: "Ano Pessoal 8 + Mês 3 (março) = 11 → 1+1 = Mês Pessoal 2" },
      { type: "list", items: [
        { n: "1", text: "Inicie projetos, tome decisões, assuma posições." },
        { n: "2", text: "Cultive parcerias, finalize detalhes, seja paciente." },
        { n: "3", text: "Comunique, apareça, amplie sua rede." },
        { n: "4", text: "Organize, planeje, revise contratos e finanças." },
        { n: "5", text: "Esteja aberta a mudanças e oportunidades inesperadas." },
        { n: "6", text: "Cuide das relações e dos compromissos pessoais." },
        { n: "7", text: "Estude, reflita, recarregue. Evite decisões impulsivas." },
        { n: "8", text: "O mês de ouro para negócios. Avance, invista, feche contratos." },
        { n: "9", text: "Finalize pendências, libere o que não serve." },
      ]},
    ],
  },
  {
    id: "bonus-3",
    kind: "bonus",
    label: "Bônus 3",
    title: "As 7 Afirmações do Código",
    blocks: [
      { type: "p", text: "Elaboradas para acompanhar o Ritual dos 21 Dias — declarações de reprogramação para neutralizar as crenças limitantes mais comuns que bloqueiam a prosperidade." },
      { type: "affirmations" },
    ],
  },
];

export function getSectionIndex(id: string): number {
  return EBOOK_SECTIONS.findIndex((s) => s.id === id);
}

export function getAllTipIds(): string[] {
  const ids: string[] = [];
  for (const section of EBOOK_SECTIONS) {
    for (const block of section.blocks) {
      if (block.type === "tip") ids.push(block.id);
    }
  }
  return ids;
}

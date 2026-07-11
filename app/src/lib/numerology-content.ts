// Conteúdo interpretativo — adaptado do e-book "Código da Abundância" (Margarete Faccioli)
// Textos marcados com base nos capítulos indicados; entradas sem citação direta
// foram redigidas seguindo a mesma essência descrita no Capítulo 3 do e-book.

export const NUMBER_ESSENCE: Record<number, { titulo: string; luz: string; sombra: string }> = {
  1: { titulo: "Iniciativa e Liderança", luz: "a coragem de empreender e liderar sem depender de validação externa", sombra: "o isolamento e a teimosia que afasta parcerias valiosas" },
  2: { titulo: "Parceria e Sensibilidade", luz: "prosperidade através de conexões e colaborações", sombra: "a dependência excessiva e a dificuldade em decidir sozinha" },
  3: { titulo: "Comunicação e Criatividade", luz: "a riqueza que flui pela expressão criativa e pelo relacionamento", sombra: "a dispersão de talentos espalhados sem foco" },
  4: { titulo: "Disciplina e Construção", luz: "bases sólidas construídas com planejamento metódico", sombra: "a rigidez que impede a adaptação" },
  5: { titulo: "Liberdade e Versatilidade", luz: "a riqueza que chega pela adaptabilidade e pela negociação", sombra: "os excessos e a fuga de compromissos" },
  6: { titulo: "Responsabilidade e Cuidado", luz: "a prosperidade que vem de servir com amor", sombra: "o sacrifício excessivo que drena a própria energia" },
  7: { titulo: "Conhecimento e Análise", luz: "o sucesso que vem do domínio técnico e da especialização", sombra: "o isolamento e a dificuldade em confiar nos outros" },
  8: { titulo: "Gestão e Poder Material", luz: "autoridade, equilíbrio financeiro e capacidade executiva", sombra: "a ganância ou o medo intenso do dinheiro" },
  9: { titulo: "Generosidade e Universalidade", luz: "a abundância que chega através da generosidade e do propósito maior", sombra: "o apego ao passado que impede novos ciclos" },
};

export const MOTIVACAO_TEXT: Record<number, string> = {
  1: "Busca independência e autonomia. Quer prosperar para não precisar depender de ninguém.",
  2: "Busca segurança emocional através da estabilidade. Prospera melhor em parcerias de confiança.",
  3: "Busca alegria e expressão. O dinheiro é meio de viver criativamente e com liberdade.",
  4: "Busca solidez e permanência. Quer construir algo que dure para as próximas gerações.",
  5: "Busca liberdade e movimento. Quer prosperar sem se sentir presa a uma rotina ou a um único caminho.",
  6: "Busca cuidar e nutrir. Prospera quando a riqueza serve ao bem da família e da comunidade.",
  7: "Busca profundidade e verdade. Quer prosperar através do domínio de um conhecimento, não apenas do acúmulo.",
  8: "Busca poder e realização material. Tem uma ambição natural que, quando honrada, torna-se força propulsora.",
  9: "Busca significado e contribuição. Quer que sua prosperidade sirva a algo maior do que ela mesma.",
  11: "Número Mestre. Busca inspirar e iluminar outras pessoas através do próprio exemplo — a prosperidade se conecta a uma missão intuitiva amplificada.",
  22: "Número Mestre. Busca construir algo de impacto duradouro e coletivo — a prosperidade se conecta à realização de grandes projetos que beneficiam muitos.",
};

export const IMPRESSAO_TEXT: Record<number, string> = {
  1: "Transmite liderança e coragem. Atrai naturalmente posições de comando e independência.",
  2: "Transmite gentileza e diplomacia. Atrai naturalmente parcerias e papéis de mediação.",
  3: "Transmite criatividade e carisma. Atrai oportunidades ligadas à comunicação e ao público.",
  4: "Transmite confiabilidade e organização. Atrai projetos que exigem estrutura e comprometimento.",
  5: "Transmite dinamismo e versatilidade. Atrai oportunidades ligadas a mudança, negociação e novidade.",
  6: "Transmite acolhimento e responsabilidade. Atrai naturalmente papéis de cuidado, família e comunidade.",
  7: "Transmite seriedade e profundidade intelectual. Atrai oportunidades ligadas a especialização e consultoria.",
  8: "Transmite autoridade e capacidade executiva. Atrai naturalmente grandes negócios e parcerias de alto nível.",
  9: "Transmite generosidade e visão ampla. Atrai causas e projetos de impacto coletivo.",
  11: "Transmite magnetismo e inspiração. Atrai pessoas em busca de orientação e propósito.",
  22: "Transmite grandiosidade construtiva. Atrai projetos de grande escala e responsabilidade coletiva.",
};

export const EXPRESSAO_TEXT: Record<number, string> = {
  1: "Talento para liderar e inaugurar. Prospera empreendendo ou em posições de pioneirismo.",
  2: "Talento para mediar e unir. Prospera em parcerias, atendimento e trabalho em equipe.",
  3: "Talento para comunicar e criar. Prospera em áreas como marketing, ensino, arte e vendas.",
  4: "Talento para organizar e construir. Prospera com planejamento sólido e trabalho metódico.",
  5: "Talento para persuadir e adaptar. Prospera em ambientes dinâmicos e de negociação.",
  6: "Talento para cuidar e servir. Prospera em áreas ligadas à família, saúde, educação e comunidade.",
  7: "Talento para pesquisar e analisar. Prospera como especialista, consultora ou pesquisadora.",
  8: "Talento para gerir e liderar em grande escala. Prospera em posições executivas e em negócios de impacto.",
  9: "Talento para inspirar e unir causas. Prospera em projetos filantrópicos, artísticos ou de alcance social.",
  11: "Talento para inspirar e intuir. Prospera quando une sensibilidade espiritual a uma missão concreta.",
  22: "Talento para construir em grande escala. Prospera liderando projetos que impactam muitas vidas.",
};

export const DESTINO_TEXT: Record<number, string> = {
  1: "Seu sucesso vem da autonomia e do pioneirismo. Você está aqui para liderar, não para seguir.",
  2: "Seu sucesso vem da cooperação e da sensibilidade. Você está aqui para unir pessoas e mediar.",
  3: "Seu sucesso vem da expressão e da alegria de criar. Você está aqui para comunicar e inspirar.",
  4: "Seu sucesso vem da construção consistente. Bases sólidas são sua marca e sua proteção.",
  5: "Seu sucesso vem da versatilidade e das conexões. A prosperidade chega através de mudanças e trocas.",
  6: "Seu sucesso vem do cuidado e da responsabilidade. Você está aqui para servir com amor e construir lar e comunidade.",
  7: "Seu sucesso vem do conhecimento profundo. Você está aqui para estudar, especializar-se e ensinar.",
  8: "Seu caminho é diretamente ligado à realização material. Você tem aptidão natural para negócios de grande escala.",
  9: "Seu sucesso vem da generosidade e do desapego. Você está aqui para contribuir com algo maior do que você.",
  11: "Número Mestre. Seu destino é inspirar e iluminar através do exemplo e da intuição.",
  22: "Número Mestre. Seu destino é construir algo que impacte muitas vidas. A prosperidade aqui está ligada ao serviço coletivo.",
};

export const KARMIC_DEBT_TEXT: Record<number, { titulo: string; texto: string }> = {
  13: {
    titulo: "Dívida Cármica 13 — A Lição do Esforço Consciente",
    texto: "Indica padrões de estagnação ou de esforço mal direcionado em jornadas anteriores. Na vida presente, pede organização, disciplina e a disposição de trabalhar com método em vez de esperar que as coisas se resolvam sozinhas.",
  },
  14: {
    titulo: "Dívida Cármica 14 — A Lição da Temperança",
    texto: "Indica desequilíbrios ligados a excessos em jornadas anteriores. Na vida presente, se manifesta como dificuldade em manter bases financeiras sólidas — dinheiro que 'escorrega entre os dedos'. A saída é a Temperança: poupar com consistência e moderar impulsos.",
  },
  16: {
    titulo: "Dívida Cármica 16 — A Queda da Torre",
    texto: "Surge quando estruturas foram construídas sobre vaidade, egoísmo ou ilusão. A vida provoca quedas para permitir uma reconstrução mais verdadeira. A saída é a humildade genuína e a construção sobre fundamentos reais.",
  },
  19: {
    titulo: "Dívida Cármica 19 — A Lição da Colaboração",
    texto: "Indica um padrão de individualismo excessivo ou abuso de poder pessoal em jornadas anteriores. Na vida presente, pede que se aprenda a colaborar, pedir ajuda e não depender apenas da própria força.",
  },
};

export const KARMIC_LESSON_TEXT: Record<number, string> = {
  1: "Dificuldade em tomar iniciativa e liderar. A vida oferece situações que exigem autonomia e coragem de agir sem aprovação.",
  2: "Dificuldade em cooperar e considerar o outro. A vida convida a desenvolver diplomacia, paciência e escuta em parcerias.",
  3: "Dificuldade em se expressar e assumir riscos criativos. A vida oferece situações que pedem voz, visibilidade e comunicação.",
  4: "Resistência à disciplina e ao planejamento. A vida testa através de instabilidades que só se resolvem com organização.",
  5: "Resistência a mudanças e à adaptação. A vida traz reviravoltas que ensinam flexibilidade e abertura ao novo.",
  6: "Dificuldade em assumir responsabilidades com família e comunidade. A vida testa através de compromissos que não podem ser evitados.",
  7: "Dificuldade em se aprofundar e confiar em processos internos. A vida convida ao estudo, à introspecção e à fé no que não é imediatamente visível.",
  8: "Relação conflituosa com o dinheiro e o poder material. A vida oferece situações financeiras desafiadoras até que uma gestão consciente seja desenvolvida.",
};

export const HIDDEN_TENDENCY_TEXT: Record<number, string> = {
  1: "Tendência a um comando excessivo — pode gerar autoritarismo ou dificuldade em aceitar ajuda e parcerias.",
  2: "Tendência a uma dependência emocional acentuada — dificuldade em decidir e agir sem aprovação alheia.",
  3: "Tendência à dispersão — talentos e energia espalhados em excesso, com dificuldade de foco e conclusão.",
  4: "Tendência à rigidez — apego exagerado ao controle e à rotina, resistência a mudanças necessárias.",
  5: "Tendência ao excesso — busca constante por estímulo e mudança, dificuldade em manter compromissos.",
  6: "Tendência ao sacrifício — anular-se em nome dos outros, com dificuldade em receber cuidado em troca.",
  7: "Tendência ao isolamento — retração excessiva, dificuldade em confiar e compartilhar processos internos.",
  8: "Atração intensa pelo mundo material. Ótima para gerar renda, mas arriscada se não for equilibrada — ganância, apego excessivo ao dinheiro e sensação de que 'nunca é suficiente'.",
};

export const ANO_PESSOAL_TEXT: Record<number, { titulo: string; texto: string }> = {
  1: { titulo: "Plantio", texto: "Momento de inaugurar projetos, fazer apostas corajosas e estabelecer novas direções." },
  2: { titulo: "Paciência", texto: "As sementes estão germinando. Foque em parcerias, detalhes e construção silenciosa." },
  3: { titulo: "Expansão", texto: "Momento de se comunicar, ganhar visibilidade e expandir a rede de conexões." },
  4: { titulo: "Consolidação", texto: "Foque em organizar, planejar e fortalecer bases. Não é ano de grandes apostas." },
  5: { titulo: "Movimento", texto: "Mudanças e oportunidades surgem rapidamente. Esteja aberta e adaptável." },
  6: { titulo: "Responsabilidade", texto: "Família, casa e compromissos ganham destaque. Invista em estabilidade." },
  7: { titulo: "Introspecção", texto: "Ano de estudo, espiritualidade e recolhimento. Correr atrás de dinheiro desesperadamente tende a afastá-lo." },
  8: { titulo: "Colheita", texto: "O grande momento de realização material. Ideal para abrir negócios, investir e colher resultados." },
  9: { titulo: "Fechamento", texto: "Resolva pendências, libere o que não serve mais. Prepare o terreno para um novo ciclo." },
};

export const MES_PESSOAL_TEXT: Record<number, string> = {
  1: "Inicie projetos, tome decisões, assuma posições. A energia favorece começos.",
  2: "Cultive parcerias, finalize detalhes, seja paciente. Não force resultados.",
  3: "Comunique, apareça, amplie sua rede. Mês de visibilidade e conexões.",
  4: "Organize, planeje, revise contratos e finanças. Mês de estrutura.",
  5: "Esteja aberta a mudanças e oportunidades inesperadas. Adaptabilidade é a chave.",
  6: "Cuide das relações e dos compromissos pessoais. Equilíbrio entre o profissional e o humano.",
  7: "Estude, reflita, recarregue. Evite decisões financeiras impulsivas.",
  8: "O mês de ouro para negócios. Avance, invista, feche contratos.",
  9: "Finalize pendências, libere o que não serve. Prepare-se para o novo ciclo.",
};

export const CRYSTAL_GUIDE: Record<number, { cor: string; cristal: string; uso: string }> = {
  1: { cor: "Vermelho", cristal: "Granada (para mulheres) ou Jaspe Vermelho (para homens)", uso: "Use vermelho em acessórios estratégicos em dias de decisão ou negociação. Tenha o cristal no ambiente de trabalho ou na bolsa." },
  2: { cor: "Laranja", cristal: "Cornalina", uso: "Use laranja em reuniões onde parcerias estão em jogo. A Cornalina pode ser usada como pulseira ou próxima ao coração." },
  3: { cor: "Amarelo", cristal: "Citrino natural ou Topázio Imperial", uso: "Tenha um Citrino natural no seu espaço de trabalho. Use amarelo em apresentações e momentos de visibilidade." },
  4: { cor: "Verde escuro", cristal: "Esmeralda ou Aventurina Verde", uso: "Coloque uma Aventurina Verde na gaveta de documentos financeiros. Use verde em dias de planejamento estratégico." },
  5: { cor: "Azul turquesa", cristal: "Turquesa ou Calcedônia Azul", uso: "Use turquesa em dias de mudança ou negociação. Use como pingente próximo ao pescoço." },
  6: { cor: "Verde claro ou rosa", cristal: "Quartzo Rosa", uso: "Coloque um Quartzo Rosa no centro da casa ou do ambiente familiar. Use rosa em tons suaves no cotidiano." },
  7: { cor: "Violeta ou índigo", cristal: "Ametista", uso: "Tenha uma Ametista no espaço de estudo ou meditação. Use violeta em momentos de tomada de decisão importante." },
  8: { cor: "Rosa dourado ou dourado", cristal: "Quartzo Rosa lapidado em formas geométricas", uso: "Use dourado em posições estratégicas — maçaneta da entrada, porta-canetas, porta-cartões. O Quartzo Rosa equilibra a energia de poder." },
  9: { cor: "Branco ou dourado claro", cristal: "Cristal de Quartzo transparente", uso: "Um Cristal de Quartzo no seu espaço pessoal limpa energias residuais. Use branco em momentos de renovação e fechamento de ciclos." },
};

export const AFFIRMATIONS: string[] = [
  "Eu sou merecedora de prosperidade. Meu sucesso não tira de ninguém — ele inspira e multiplica.",
  "Minha relação com o dinheiro é de respeito e autoridade. Eu o gerencio com sabedoria e ele permanece na minha vida.",
  "Eu reconheço e libero os padrões que me impediam de prosperar. O espaço que criei está sendo preenchido com abundância real.",
  "Eu confio no meu mapa. Meus talentos são ferramentas reais de prosperidade, e eu os uso com intenção e estratégia.",
  "Eu ajo no tempo certo. Reconheço os ciclos da minha vida e me movo com eles, não contra eles.",
  "Minha assinatura e meu nome vibram em alta frequência. A cada vez que eu os uso, reafirmo minha identidade próspera.",
  "Eu sou o código da minha própria abundância. E a virada já começou.",
];

const TERMOS = [
  {
    id: "mvp", n: "01", termo: "MVP",
    en: "Minimum Viable Product", pt: "Produto Mínimo Viável",
    definicao: "A menor versão que já entrega valor e permite aprender com pessoas reais.",
    porque: "O maior risco de quem constrói algo não é errar o detalhe. É construir uma coisa que ninguém quer. Segundo a CB Insights, 35% das startups que fecharam apontaram a falta de demanda como causa.",
    modelo: "Pensa numa casa. A fundação é a parte mais importante da obra, mas ninguém mora numa fundação. A pergunta certa é: qual é a menor versão que já me abriga hoje? Primeiro uma barraca, simples, mas na primeira noite você já dorme protegida. Depois, uma cabana. E só então, a casa.",
    aplicar: [
      ["Escreva", "O problema que você quer resolver, em uma frase."],
      ["Defina", "A menor versão que já resolve parte dele: a sua barraca."],
      ["Teste", "Com pessoas reais, antes de investir na versão completa."],
      ["Ajuste", "Com o que aprendeu, e só então construa a cabana."]
    ],
    contrasteA: "MVP ≠ produto mal feito",
    contrasteB: "É a versão mínima que já funciona.",
    motion: {
      passos: [
        "O problema em uma frase",
        "A sua barraca: a menor versão",
        "Com pessoas reais",
        "E só então construa a cabana"
      ]
    },
    video: "videos/mvp.mp4",
    poster: "videos/mvp.jpg",
    data: "novembro de 2026"
  },
  {
    id: "icp", n: "02", termo: "ICP",
    en: "Ideal Customer Profile", pt: "Perfil de Cliente Ideal",
    definicao: "Quem mais ganha com o que você entrega, e quem mais faz o seu negócio crescer.",
    porque: "Não é todo mundo que pode comprar. É quem compra, fica, indica e volta. Quando uma marca fala com todo mundo, ninguém se reconhece.",
    modelo: "Pensa num jantar. Você não cozinha o mesmo prato para a cidade inteira. Primeiro decide quem vem: quem é, do que gosta, o que não come. Só então escolhe o cardápio. Quem vem jantar é o seu ICP. O cardápio é a sua oferta, a sua apresentação, o seu conteúdo.",
    aplicar: [
      ["Liste", "As pessoas com quem você mais quer falar e trabalhar: clientes, colegas, líderes, empresas."],
      ["Descreva", "O momento que elas vivem e o que as faz buscar ajuda agora. O contexto diz mais do que a idade."],
      ["Escute", "As palavras que elas usam para falar do problema, em conversas, comentários e mensagens."],
      ["Escreva", "O seu ICP em uma frase: eu falo com ___ que ___. E use essas palavras no perfil, no site e nos posts."]
    ],
    contrasteA: "ICP ≠ persona",
    contrasteB: "ICP é o perfil. Persona é a pessoa dentro dele.",
    motion: {
      passos: [
        "Com quem você quer falar",
        "O momento que essas pessoas vivem",
        "As palavras que elas usam",
        "O seu ICP em uma frase"
      ]
    },
    video: "videos/icp.mp4",
    poster: "videos/icp.jpg",
    data: "18/11/2026"
  },
  {
    id: "jtbd", n: "03", termo: "JTBD",
    en: "Jobs To Be Done", pt: "Trabalho a Ser Feito",
    definicao: "O problema que a pessoa precisa resolver, e o resultado que ela espera, quando escolhe um produto ou serviço.",
    porque: "Quando você entende o problema que a pessoa quer resolver, descobre com quem você compete de verdade: qualquer coisa que ela já usa hoje para isso, até uma planilha, um tutorial no YouTube ou um amigo que ajuda. Seu MVP nasce daí: a menor versão que resolve esse problema melhor do que o jeito que ela resolve hoje.",
    modelo: "Quem me procura para arrumar o LinkedIn não quer um perfil bonito. Quer um trabalho. O perfil é o que a pessoa contrata. Ser encontrada, ser chamada para conversar e conseguir a vaga é o job. Se eu vendo só o perfil bonito, falo com o que ela compra. Se eu falo do trabalho novo, falo com o que ela quer.",
    aplicar: [
      ["Troque de lugar", "Se coloque no papel de quem busca. Esqueça o seu produto por um minuto."],
      ["Descubra", "Como a pessoa resolve isso hoje: o que ela já usa, paga ou improvisa. Essa é a sua concorrência real."],
      ["Use", "As palavras que ela usaria para buscar ajuda, e não os termos técnicos do seu mercado."],
      ["Mostre", "O resultado que ela quer alcançar, e não só o que você entrega."]
    ],
    contrasteA: "JTBD ≠ ICP",
    contrasteB: "O ICP define quem. O JTBD revela o que essa pessoa quer resolver.",
    motion: {
      def: "O problema que a pessoa quer resolver e o resultado que ela espera.",
      passos: [
        "Se coloque no papel de quem busca",
        "Como a pessoa resolve hoje",
        "As palavras que ela usaria",
        "O resultado que ela quer"
      ]
    },
    video: "videos/jtbd.mp4",
    poster: "videos/jtbd.jpg",
    data: "25/11/2026"
  },
  {
    id: "persona", n: "04", termo: "Persona",
    en: "Persona", pt: "Pessoa Representativa do Público",
    definicao: "Retrato de uma pessoa que representa o seu público, com rotina, dúvidas, medos e a linguagem que ela usa.",
    porque: "Sem persona, o conteúdo fala com todo mundo e não fala com ninguém.",
    modelo: "Pensa na mesa do jantar do ICP. O ICP decide quem vem. A persona é uma dessas pessoas, sentada à sua frente: você vê a cara dela, sabe o que ela não come, percebe quando ela fica quieta. É nela que você pensa quando escreve o convite.",
    aplicar: [
      ["Imagine", "Uma pessoa só, dentro do seu ICP. Dê um nome, uma rotina e um momento de vida a ela."],
      ["Descreva", "O dia dela: o que faz, o que a trava, o que ela já tentou e não deu certo."],
      ["Escute", "As palavras que ela usa para falar do problema. Guarde as frases inteiras, do jeito que saíram."],
      ["Escreva", "Para ela, e só para ela. Quando você consegue imaginar quem lê, o texto muda de tom."]
    ],
    contrasteA: "PERSONA ≠ ICP",
    contrasteB: "O ICP define quem. A persona mostra como essa pessoa pensa.",
    motion: {
      passos: [
        "Uma pessoa só, com nome e rotina",
        "O dia dela e o que a trava",
        "As palavras que ela usa",
        "Para ela, e só para ela"
      ]
    },
    video: "videos/persona.mp4",
    poster: "videos/persona.jpg",
    data: "02/12/2026"
  },
  {
    id: "lead", n: "05", termo: "Lead",
    en: "Lead", pt: "Contato Interessado",
    definicao: "A pessoa ou a empresa que chega até você e se interessa por algo que você pode oferecer, um produto ou um serviço.",
    porque: "Seguidor não é lead. Curtida não é lead. Lead é quem levantou a mão e te deu um caminho para continuar a conversa. É a diferença entre ter audiência e ter negócio.",
    modelo: "Pensa no jantar do ICP outra vez. O ICP é quem você decidiu convidar. A persona é uma dessas pessoas, sentada à sua frente. O lead é quem respondeu o convite e disse que vem. Ainda não comeu nada, ainda pode desistir no caminho. Mas já te deu o telefone e um sim.",
    aplicar: [
      ["Ofereça", "Algo que valha o contato da pessoa: um material, um diagnóstico, uma conversa."],
      ["Peça", "Só o que você vai usar. Cada campo a mais derruba o número de pessoas que preenchem."],
      ["Responda", "Rápido. O interesse tem prazo de validade, e ele é curto."],
      ["Separe", "Quem está pronto para comprar de quem só está estudando o assunto. Os dois são leads, e não se fala igual com eles."]
    ],
    contrasteA: "LEAD ≠ seguidor",
    contrasteB: "Seguidor acompanha. Lead levantou a mão e deixou um contato.",
    motion: {
      passos: [
        "Algo que valha o contato dela",
        "Só o que você vai usar",
        "Rápido, o interesse tem prazo",
        "Quem já quer de quem só pesquisa"
      ]
    },
    video: "videos/lead.mp4",
    poster: "videos/lead.jpg",
    data: "09/12/2026"
    },
  {
    id: "cpl", n: "06", termo: "CPL",
    en: "Cost Per Lead", pt: "Custo por Lead",
    definicao: "Quanto custa, em média, cada lead que chega até você: o que você investiu dividido pelo número de leads.",
    porque: "Muita gente olha só para o valor investido em mídia, e esse não é o custo real. Para o lead chegar, entram também o tempo de quem faz o marketing, o de quem faz as vendas, as ferramentas e os materiais. Sem somar tudo, o CPL parece menor do que é, e você repete ações que custam mais do que imagina.",
    modelo: "Pensa no jantar do ICP mais uma vez. Você gastou R$ 200 com os convites e 10 pessoas disseram que vêm. Parece que cada sim custou R$ 20. Mas alguém passou a tarde ligando para cada convidado, e essas horas valem R$ 300. O custo real foi R$ 500, e cada sim custou R$ 50. Esse é o seu CPL.",
    aplicar: [
      ["Some", "Todos os custos da ação, no período: mídia, ferramentas, materiais e o tempo das pessoas envolvidas, do marketing às vendas."],
      ["Conte", "Quantos leads chegaram por essa mesma ação, nesse mesmo período."],
      ["Divida", "O total investido pelo número de leads. O resultado é o seu CPL."],
      ["Compare", "O CPL de cada canal e de cada ação, olhando também quantos viraram cliente. Lead barato que nunca compra sai caro."]
    ],
    contrasteA: "Custo real ≠ custo da mídia",
    contrasteB: "O CPL é a soma de todos os custos reais da ação e não apenas o investimento em mídia.",
    motion: {
      passos: [
        "Todos os custos da ação",
        "Os leads da mesma ação",
        "Investimento ÷ leads",
        "Cada canal e quem comprou"
      ]
    },
    video: "videos/cpl.mp4",
    poster: "videos/cpl.jpg",
    data: "16/12/2026"
  }
];

// Catálogo de demonstração do ConectaTreina.
// Todos os nomes, materiais, datas e avaliações são fictícios.
// Para atualizar a demonstração, edite este arquivo: as telas leem tudo daqui.
// Os conteúdos são referenciados por ID nas trilhas, nos destaques e nas atividades.

import INTERNO from './interno.js'

export const CONFIG = {
  produto: 'ConectaTreina',
  subtitulo: 'Biblioteca Digital de Aprendizagem',
  rodape: 'Material de uso interno do contrato 11/2023 · Equipe de Treinamento',
  perfilDemo: { nome: 'Marina Azevedo', iniciais: 'MA', email: 'marina.azevedo@centralit.com.br', papel: 'Colaboradora em Ambientação', celula: 'Atendimento N1' },
  trilhaPrioritaria: 'ambientacao',
}

export const CATEGORIAS = [
  { id: 'ambientacao', nome: 'Ambientação', resumo: 'Integração e primeiros passos', cor: 'vermelho' },
  { id: 'capacitacao', nome: 'Capacitação Continuada', resumo: 'Treinamentos e atualizações', cor: 'verde' },
  { id: 'videos', nome: 'Vídeos e tutoriais', resumo: 'Tutoriais e conteúdos rápidos', cor: 'azul' },
  { id: 'quizzes', nome: 'Quizzes e provas', resumo: 'Pratique e avalie', cor: 'amarelo' },
]

// Conteúdo: id, titulo, descricao, categoria, tema, celula, formato, publico,
// versao, atualizadoEm (AAAA-MM-DD), responsavel, recurso, palavrasChave, duracao.
export const CONTEUDOS = [
  {
    id: 'boas-vindas',
    titulo: 'Boas-vindas à operação',
    descricao: 'Quem somos, como a operação se organiza, onde ficam as ferramentas do dia a dia e a quem recorrer nas primeiras semanas.',
    categoria: 'ambientacao', tema: 'Integração', celula: 'Todas as células', formato: 'Guia',
    publico: 'Novos colaboradores', versao: '1.4', atualizadoEm: '2026-11-03',
    responsavel: 'Marina Costa · Equipe de Treinamento', duracao: '10 min',
    palavrasChave: ['integração', 'primeiro dia', 'ferramentas', 'contatos'],
    recurso: {
      tipo: 'documento',
      paginas: [
        { titulo: 'Seja bem-vindo(a)', blocos: [
          { t: 'p', x: 'Este guia acompanha suas primeiras semanas na operação. Ele mostra como o atendimento se organiza, quais ferramentas você vai usar e onde encontrar ajuda.' },
          { t: 'h', x: 'Como a operação se organiza' },
          { t: 'lista', x: ['Atendimento N1: primeiro contato, registro e solução das demandas mais frequentes.', 'Suporte N2: análise técnica das demandas encaminhadas pelo N1.', 'Qualidade: revisão de casos, indicadores e melhoria dos procedimentos.'] },
          { t: 'h', x: 'Seu primeiro dia' },
          { t: 'passos', x: ['Confirme seu acesso à ferramenta de chamados e à base de conhecimento.', 'Conheça sua supervisão e o canal oficial para dúvidas.', 'Siga a Trilha de Ambientação no ConectaTreina, na ordem sugerida.'] },
          { t: 'nota', x: 'Dúvidas sobre acesso: procure a supervisão da sua célula. Não compartilhe senhas.' },
        ] },
      ],
    },
  },
  {
    id: 'fluxo-atendimento',
    titulo: 'Fluxo de atendimento',
    descricao: 'As cinco etapas de um atendimento, do acolhimento ao encerramento, com o que registrar em cada uma.',
    categoria: 'ambientacao', tema: 'Atendimento', celula: 'Atendimento N1', formato: 'Apresentação',
    publico: 'Novos colaboradores', versao: '2.0', atualizadoEm: '2026-10-21',
    responsavel: 'Rafael Nunes · Qualidade', duracao: '15 min',
    palavrasChave: ['etapas', 'acolhimento', 'registro', 'diagnóstico', 'encaminhamento', 'encerramento', 'chamado'],
    recurso: {
      tipo: 'apresentacao',
      slides: [
        { titulo: 'Fluxo de atendimento', pontos: ['Cinco etapas, sempre na mesma ordem', 'Cada etapa deixa um registro no chamado'] },
        { titulo: '1. Acolhimento', pontos: ['Cumprimente e apresente-se', 'Confirme a identificação do solicitante', 'Escute a demanda completa antes de responder'] },
        { titulo: '2. Registro', pontos: ['Abra o chamado com categoria, descrição e impacto', 'Use as palavras do solicitante na descrição', 'Informe o número do chamado'] },
        { titulo: '3. Diagnóstico', pontos: ['Consulte a base de conhecimento', 'Siga apenas a versão vigente do procedimento', 'Teste a orientação com o solicitante'] },
        { titulo: '4. Encaminhamento', pontos: ['Quando a solução não está ao alcance do N1', 'Transfira com histórico completo e evidências', 'Avise o solicitante sobre o próximo passo'] },
        { titulo: '5. Encerramento', pontos: ['Confirme a solução com o solicitante', 'Registre o que foi feito e o artigo usado', 'Encerre com a mensagem padrão do roteiro'] },
      ],
    },
  },
  {
    id: 'guia-base-conhecimento',
    titulo: 'Guia de consulta à base de conhecimento',
    descricao: 'Como buscar, ler e confirmar a versão vigente de um procedimento antes de orientar o solicitante. Inclui a nova seção sobre versões.',
    categoria: 'ambientacao', tema: 'Base de conhecimento', celula: 'Todas as células', formato: 'PDF',
    publico: 'Todos os colaboradores', versao: '2.1', atualizadoEm: '2026-12-01',
    responsavel: 'Juliana Prado · Equipe de Treinamento', duracao: '20 min',
    palavrasChave: ['procedimento', 'versão vigente', 'busca', 'artigo', 'chamado', 'consulta'],
    recurso: {
      tipo: 'pdf', arquivo: 'guia-consulta-base-v2-1.pdf',
      paginas: [
        { titulo: '1. Para que serve a base', blocos: [
          { t: 'p', x: 'A base de conhecimento reúne os procedimentos aprovados para orientar solicitantes. Cada artigo tem responsável, versão e data de revisão.' },
          { t: 'p', x: 'Antes de orientar qualquer solicitante, confirme que o artigo está marcado como Vigente.' },
          { t: 'nota', x: 'Novo na versão 2.1: seção 3, “Como identificar a versão vigente”.' },
        ] },
        { titulo: '2. Como buscar', blocos: [
          { t: 'passos', x: ['Digite o sintoma com as palavras do solicitante, por exemplo “não recebo o código”.', 'Filtre pela categoria do chamado.', 'Abra os dois primeiros resultados e compare o título com a demanda.', 'Se nada corresponder, troque por um termo mais geral, por exemplo “acesso”.'] },
          { t: 'p', x: 'Evite buscar pelo nome de um sistema apenas: os artigos são organizados pelo problema, não pela ferramenta.' },
        ] },
        { titulo: '3. Como identificar a versão vigente', blocos: [
          { t: 'lista', x: ['Etiqueta “Vigente” no topo do artigo.', 'Data de revisão dentro dos últimos 12 meses.', 'Sem aviso de “Substituído por”.'] },
          { t: 'p', x: 'Se dois artigos tratam do mesmo procedimento, siga o que tem a etiqueta Vigente e a revisão mais recente. Artigos substituídos ficam arquivados apenas para consulta histórica.' },
        ] },
        { titulo: '4. Quando não encontrar', blocos: [
          { t: 'passos', x: ['Registre no chamado o termo buscado e o que foi encontrado.', 'Acione a supervisão pelo canal oficial da célula.', 'Informe ao solicitante o prazo do retorno.'] },
          { t: 'nota', x: 'Não improvise procedimentos. Uma lacuna registrada ajuda a Equipe de Treinamento a atualizar a base.' },
        ] },
      ],
    },
  },
  {
    id: 'pratica-encerramento',
    titulo: 'Prática de encerramento',
    descricao: 'Simulação curta: revise um chamado fictício, confira os itens obrigatórios e escolha a mensagem de encerramento adequada.',
    categoria: 'ambientacao', tema: 'Encerramento', celula: 'Atendimento N1', formato: 'Prática',
    publico: 'Novos colaboradores', versao: '1.0', atualizadoEm: '2026-11-18',
    responsavel: 'Rafael Nunes · Qualidade', duracao: '15 min',
    palavrasChave: ['encerrar', 'simulação', 'chamado', 'mensagem padrão'],
    recurso: { tipo: 'atividade', atividadeId: 'pratica-encerramento' },
  },
  {
    id: 'roteiro-encerramento',
    titulo: 'Roteiro de encerramento',
    descricao: 'Mensagens padrão e itens que precisam estar registrados antes de encerrar um chamado.',
    categoria: 'capacitacao', tema: 'Encerramento', celula: 'Atendimento N1', formato: 'Roteiro',
    publico: 'Colaboradores em operação', versao: '3.2', atualizadoEm: '2026-11-25',
    responsavel: 'Rafael Nunes · Qualidade', duracao: '8 min',
    palavrasChave: ['encerrar', 'mensagem padrão', 'chamado', 'confirmação'],
    recurso: {
      tipo: 'documento',
      paginas: [
        { titulo: 'Antes de encerrar', blocos: [
          { t: 'passos', x: ['A solução foi confirmada pelo solicitante.', 'O chamado descreve o que foi feito, com o artigo da base usado.', 'A categoria final corresponde ao que foi resolvido.', 'Não há pendência aberta com outro nível.'] },
          { t: 'h', x: 'Mensagem padrão' },
          { t: 'citacao', x: 'Confirmamos que sua solicitação foi resolvida. O chamado será encerrado com o registro do atendimento. Se precisar, é só abrir um novo contato informando este número.' },
          { t: 'nota', x: 'Se o solicitante não confirmar, siga a regra de três tentativas de contato registradas antes do encerramento.' },
        ] },
      ],
    },
  },
  {
    id: 'faq-chamados',
    titulo: 'Perguntas frequentes sobre chamados',
    descricao: 'Respostas curtas para as dúvidas mais comuns sobre abertura, categoria, prazo e reabertura de chamados.',
    categoria: 'capacitacao', tema: 'Chamados', celula: 'Todas as células', formato: 'FAQ',
    publico: 'Todos os colaboradores', versao: '1.6', atualizadoEm: '2026-11-28',
    responsavel: 'Equipe de Treinamento', duracao: '6 min',
    palavrasChave: ['dúvidas', 'categoria', 'prazo', 'reabertura', 'chamado'],
    recurso: { tipo: 'faq', faqIds: ['faq-versao-vigente', 'faq-categoria', 'faq-reabrir', 'faq-sem-resposta'] },
  },
  {
    id: 'checklist-passagem-turno',
    titulo: 'Checklist de passagem de turno',
    descricao: 'O que conferir e registrar na troca de turno para que nenhum chamado em andamento fique sem dono.',
    categoria: 'capacitacao', tema: 'Passagem de turno', celula: 'Atendimento N1', formato: 'Documento de consulta',
    publico: 'Colaboradores em operação', versao: '1.3', atualizadoEm: '2026-11-12',
    responsavel: 'Juliana Prado · Equipe de Treinamento', duracao: '5 min',
    palavrasChave: ['turno', 'troca', 'pendências', 'chamado em andamento'],
    recurso: {
      tipo: 'documento',
      paginas: [
        { titulo: 'Checklist da troca de turno', blocos: [
          { t: 'checklist', x: ['Chamados em andamento listados com o próximo passo.', 'Retornos combinados com solicitantes registrados com horário.', 'Encaminhamentos ao N2 sem resposta sinalizados.', 'Indisponibilidades conhecidas comunicadas ao turno seguinte.', 'Passagem registrada no canal oficial da célula.'] },
          { t: 'nota', x: 'Use a lista para conferência. A passagem só termina quando o colega do turno seguinte confirma o recebimento.' },
        ] },
      ],
    },
  },
  {
    id: 'registro-chamados',
    titulo: 'Registro de chamados',
    descricao: 'Como escrever uma descrição clara, escolher a categoria certa e registrar o impacto para quem vai continuar o atendimento.',
    categoria: 'capacitacao', tema: 'Chamados', celula: 'Atendimento N1', formato: 'Guia',
    publico: 'Colaboradores em operação', versao: '2.4', atualizadoEm: '2026-10-30',
    responsavel: 'Marina Costa · Equipe de Treinamento', duracao: '12 min',
    palavrasChave: ['descrição', 'categoria', 'impacto', 'abertura', 'chamado'],
    recurso: {
      tipo: 'documento',
      paginas: [
        { titulo: 'Um bom registro', blocos: [
          { t: 'p', x: 'Um chamado bem registrado permite que qualquer colega continue o atendimento sem repetir perguntas ao solicitante.' },
          { t: 'h', x: 'O que todo registro precisa ter' },
          { t: 'lista', x: ['O que o solicitante relatou, com as palavras dele.', 'O que já foi testado e o resultado.', 'O impacto: quantas pessoas ou serviços estão afetados.', 'O artigo da base consultado, quando houver.'] },
          { t: 'h', x: 'Exemplo' },
          { t: 'citacao', x: 'Solicitante informa que “não recebe o código de acesso por SMS desde ontem”. Testado reenvio pelo portal, sem sucesso. Afeta apenas o solicitante. Consultado o artigo Acesso ao portal (vigente).' },
        ] },
      ],
    },
  },
  {
    id: 'comunicacao-solicitante',
    titulo: 'Comunicação com o solicitante',
    descricao: 'Linguagem simples, escuta ativa e como comunicar prazos e encaminhamentos sem criar expectativas incorretas.',
    categoria: 'capacitacao', tema: 'Comunicação', celula: 'Todas as células', formato: 'Apresentação',
    publico: 'Colaboradores em operação', versao: '1.1', atualizadoEm: '2026-11-07',
    responsavel: 'Equipe de Treinamento', duracao: '18 min',
    palavrasChave: ['linguagem simples', 'escuta', 'prazo', 'empatia'],
    recurso: {
      tipo: 'apresentacao',
      slides: [
        { titulo: 'Comunicação com o solicitante', pontos: ['Clareza, respeito e previsibilidade'] },
        { titulo: 'Escuta ativa', pontos: ['Deixe o solicitante concluir', 'Repita o que entendeu com suas palavras', 'Pergunte antes de supor'] },
        { titulo: 'Linguagem simples', pontos: ['Troque siglas por palavras do dia a dia', 'Uma orientação por frase', 'Confirme se a pessoa conseguiu seguir'] },
        { titulo: 'Prazos e encaminhamentos', pontos: ['Informe apenas prazos previstos no procedimento', 'Diga quem fará o próximo contato', 'Registre o que foi combinado'] },
      ],
    },
  },
  {
    id: 'revisao-casos',
    titulo: 'Revisão de casos',
    descricao: 'Três casos fictícios comentados pela Qualidade: o que funcionou, o que faltou registrar e como o procedimento orienta.',
    categoria: 'capacitacao', tema: 'Qualidade', celula: 'Qualidade', formato: 'Roteiro',
    publico: 'Colaboradores em operação', versao: '1.0', atualizadoEm: '2026-12-02',
    responsavel: 'Rafael Nunes · Qualidade', duracao: '20 min',
    palavrasChave: ['estudo de caso', 'qualidade', 'feedback', 'chamado'],
    recurso: {
      tipo: 'documento',
      paginas: [
        { titulo: 'Caso 1 · Acesso bloqueado', blocos: [
          { t: 'p', x: 'O atendimento resolveu o bloqueio em poucos minutos, mas o chamado não citou o artigo usado. Na reabertura, o colega seguinte repetiu o diagnóstico.' },
          { t: 'nota', x: 'Aprendizado: registre sempre o artigo da base consultado.' },
        ] },
        { titulo: 'Caso 2 · Encaminhamento sem histórico', blocos: [
          { t: 'p', x: 'O chamado foi enviado ao N2 com a descrição “não funciona”. O N2 precisou contatar o solicitante de novo para entender o problema.' },
          { t: 'nota', x: 'Aprendizado: encaminhe com o que foi testado e o resultado de cada teste.' },
        ] },
        { titulo: 'Caso 3 · Encerramento confirmado', blocos: [
          { t: 'p', x: 'Exemplo positivo: solução testada com o solicitante, mensagem padrão do roteiro e categoria final ajustada.' },
          { t: 'nota', x: 'Aprendizado: o roteiro de encerramento evita reaberturas.' },
        ] },
      ],
    },
  },
  {
    id: 'glossario-operacao',
    titulo: 'Glossário da operação',
    descricao: 'Termos e siglas usados nos chamados, nas passagens de turno e nos indicadores da operação.',
    categoria: 'ambientacao', tema: 'Integração', celula: 'Todas as células', formato: 'Documento de consulta',
    publico: 'Todos os colaboradores', versao: '1.2', atualizadoEm: '2026-09-15',
    responsavel: 'Equipe de Treinamento', duracao: '5 min',
    palavrasChave: ['siglas', 'termos', 'N1', 'N2', 'vigente'],
    recurso: {
      tipo: 'documento',
      paginas: [
        { titulo: 'Termos frequentes', blocos: [
          { t: 'definicoes', x: [
            ['Chamado', 'Registro de uma demanda do solicitante, do contato ao encerramento.'],
            ['N1', 'Primeiro nível de atendimento.'],
            ['N2', 'Segundo nível, que recebe os encaminhamentos técnicos.'],
            ['Vigente', 'Versão aprovada e em uso de um procedimento.'],
            ['Reabertura', 'Retorno de um chamado já encerrado porque a demanda persiste.'],
          ] },
        ] },
      ],
    },
  },
  {
    id: 'apresentacao-institucional',
    titulo: 'Apresentação institucional do contrato',
    descricao: 'Visão geral do contrato, das áreas atendidas e dos canais de atendimento. Aguarda os arquivos oficiais.',
    categoria: 'ambientacao', tema: 'Integração', celula: 'Todas as células', formato: 'Apresentação',
    publico: 'Novos colaboradores', versao: '—', atualizadoEm: '2026-11-30',
    responsavel: 'Equipe de Treinamento', duracao: '10 min',
    palavrasChave: ['institucional', 'contrato', 'canais'],
    recurso: { tipo: 'indisponivel', motivo: 'A versão oficial depende dos arquivos institucionais e do alinhamento com a gestão do contrato.', previsao: 'Publicação prevista para o piloto.' },
  },
  {
    id: 'video-localizar-procedimento',
    titulo: 'Como localizar um procedimento',
    descricao: 'Miniaula de dois minutos: da busca pelo sintoma à confirmação da versão vigente do artigo.',
    categoria: 'videos', tema: 'Base de conhecimento', celula: 'Todas as células', formato: 'Vídeo',
    publico: 'Todos os colaboradores', versao: '1.0', atualizadoEm: '2026-11-20',
    responsavel: 'Juliana Prado · Equipe de Treinamento', duracao: '2 min',
    palavrasChave: ['tutorial', 'busca', 'versão vigente', 'procedimento'],
    recurso: { tipo: 'video', cenas: [
      { ate: 20, visual: 'busca', titulo: 'Comece pelo sintoma', texto: 'Na base de conhecimento, digite o problema com as palavras do solicitante. Por exemplo: não recebo o código.' },
      { ate: 45, visual: 'filtro', titulo: 'Filtre pela categoria', texto: 'Use a categoria do chamado para reduzir os resultados. Assim você compara poucos artigos.' },
      { ate: 75, visual: 'artigo', titulo: 'Confira a versão', texto: 'Abra o artigo e procure a etiqueta Vigente e a data de revisão. Artigos substituídos não devem orientar o atendimento.' },
      { ate: 100, visual: 'registro', titulo: 'Registre no chamado', texto: 'Anote no chamado o título do artigo usado. Isso ajuda quem continuar o atendimento.' },
      { ate: 120, visual: 'fim', titulo: 'Não encontrou?', texto: 'Registre o termo buscado e acione a supervisão pelo canal oficial. Não improvise procedimentos.' },
    ] },
  },
  {
    id: 'video-registro-chamado',
    titulo: 'Registro de chamado em quatro passos',
    descricao: 'Tutorial rápido com um exemplo de descrição clara, categoria e impacto.',
    categoria: 'videos', tema: 'Chamados', celula: 'Atendimento N1', formato: 'Vídeo',
    publico: 'Colaboradores em operação', versao: '1.1', atualizadoEm: '2026-11-05',
    responsavel: 'Marina Costa · Equipe de Treinamento', duracao: '1 min',
    palavrasChave: ['tutorial', 'descrição', 'categoria', 'chamado'],
    recurso: { tipo: 'video', cenas: [
      { ate: 15, visual: 'registro', titulo: 'Relato', texto: 'Escreva o que o solicitante relatou, com as palavras dele.' },
      { ate: 30, visual: 'filtro', titulo: 'Testes', texto: 'Inclua o que já foi testado e o resultado de cada teste.' },
      { ate: 45, visual: 'artigo', titulo: 'Impacto e artigo', texto: 'Informe quantas pessoas estão afetadas e o artigo da base consultado.' },
      { ate: 60, visual: 'fim', titulo: 'Categoria', texto: 'Escolha a categoria que corresponde ao problema relatado, não à ferramenta usada.' },
    ] },
  },
  {
    id: 'quiz-localize',
    titulo: 'Localize a orientação correta',
    descricao: 'Quiz de três perguntas sobre como encontrar e confirmar o procedimento vigente.',
    categoria: 'quizzes', tema: 'Base de conhecimento', celula: 'Todas as células', formato: 'Quiz',
    publico: 'Todos os colaboradores', versao: '1.0', atualizadoEm: '2026-11-22',
    responsavel: 'Equipe de Treinamento', duracao: '3 min',
    palavrasChave: ['prática', 'versão vigente', 'busca'],
    recurso: { tipo: 'atividade', atividadeId: 'quiz-localize' },
  },
  {
    id: 'jogo-etapas',
    titulo: 'Associe as etapas do atendimento',
    descricao: 'Jogo curto: ligue cada etapa do atendimento à ação correspondente.',
    categoria: 'quizzes', tema: 'Atendimento', celula: 'Atendimento N1', formato: 'Jogo',
    publico: 'Novos colaboradores', versao: '1.0', atualizadoEm: '2026-11-22',
    responsavel: 'Equipe de Treinamento', duracao: '3 min',
    palavrasChave: ['jogo', 'etapas', 'fluxo', 'associação'],
    recurso: { tipo: 'atividade', atividadeId: 'jogo-etapas' },
  },
  {
    id: 'prova-ambientacao',
    titulo: 'Verificação de Ambientação',
    descricao: 'Prova demonstrativa com cinco questões sobre a Trilha de Ambientação. Simulação: nenhum resultado é registrado.',
    categoria: 'quizzes', tema: 'Integração', celula: 'Todas as células', formato: 'Prova',
    publico: 'Novos colaboradores', versao: '1.0', atualizadoEm: '2026-11-26',
    responsavel: 'Equipe de Treinamento', duracao: '10 min',
    palavrasChave: ['avaliação', 'simulação', 'ambientação'],
    recurso: { tipo: 'atividade', atividadeId: 'prova-ambientacao' },
  },
]

// Trilha → Etapa. As etapas apontam para conteúdos pelo ID.
export const TRILHAS = [
  {
    id: 'ambientacao', nome: 'Primeiros passos na operação', rotulo: 'Trilha de Ambientação', categoria: 'ambientacao',
    descricao: 'Sequência de chegada: conheça a operação, o fluxo de atendimento, a base de conhecimento e pratique um encerramento.',
    etapas: [
      { id: 'amb-1', titulo: 'Boas-vindas', conteudoId: 'boas-vindas', duracao: '10 min' },
      { id: 'amb-2', titulo: 'Fluxo de atendimento', conteudoId: 'fluxo-atendimento', duracao: '15 min' },
      { id: 'amb-3', titulo: 'Consulta à base de conhecimento', conteudoId: 'guia-base-conhecimento', duracao: '20 min', complementos: ['video-localizar-procedimento'] },
      { id: 'amb-4', titulo: 'Prática de encerramento', conteudoId: 'pratica-encerramento', duracao: '15 min', complementos: ['roteiro-encerramento'] },
    ],
  },
  {
    id: 'capacitacao', nome: 'Qualidade no atendimento', rotulo: 'Trilha de Capacitação Continuada', categoria: 'capacitacao',
    descricao: 'Atualização para quem já atua na operação: registro, comunicação e aprendizados dos casos revisados pela Qualidade.',
    etapas: [
      { id: 'cap-1', titulo: 'Registro de chamados', conteudoId: 'registro-chamados', duracao: '12 min', complementos: ['video-registro-chamado'] },
      { id: 'cap-2', titulo: 'Comunicação com o solicitante', conteudoId: 'comunicacao-solicitante', duracao: '18 min' },
      { id: 'cap-3', titulo: 'Revisão de casos', conteudoId: 'revisao-casos', duracao: '20 min' },
    ],
  },
]

// Estado inicial do progresso fictício: tudo zerado, nenhuma etapa concluída.
export const PROGRESSO_INICIAL = { concluidas: [], vistos: [] }

// Atividades: quiz, jogo, prova e prática.
export const ATIVIDADES = {
  'quiz-localize': {
    tipo: 'quiz', conteudoId: 'quiz-localize',
    perguntas: [
      { p: 'Um solicitante pergunta como redefinir o acesso ao portal. Onde você confirma o procedimento?', opcoes: ['Em uma anotação salva no computador', 'Na base de conhecimento, no artigo marcado como Vigente', 'Na conversa com um colega da semana passada'], certa: 1, explicacao: 'Só o artigo vigente da base tem responsável, versão e data de revisão confirmados.' },
      { p: 'Dois artigos tratam do mesmo procedimento. Qual deles seguir?', opcoes: ['O primeiro resultado da busca', 'O texto mais longo e detalhado', 'O que tem a etiqueta Vigente e a revisão mais recente'], certa: 2, explicacao: 'A ordem da busca não indica vigência. Confira a etiqueta e a data de revisão.' },
      { p: 'Você não encontrou o procedimento na base. Qual é o próximo passo?', opcoes: ['Registrar o termo buscado e acionar a supervisão pelo canal oficial', 'Encerrar o chamado como “sem solução”', 'Sugerir uma solução que funcionou em outro caso'], certa: 0, explicacao: 'Registrar a lacuna e acionar a supervisão evita orientações improvisadas e ajuda a atualizar a base.' },
    ],
  },
  'jogo-etapas': {
    tipo: 'jogo', conteudoId: 'jogo-etapas',
    pares: [
      { etapa: 'Acolhimento', acao: 'Cumprimentar e confirmar a identificação do solicitante' },
      { etapa: 'Registro', acao: 'Abrir o chamado com categoria, descrição e impacto' },
      { etapa: 'Diagnóstico', acao: 'Consultar o artigo vigente e testar a orientação' },
      { etapa: 'Encaminhamento', acao: 'Transferir ao nível adequado com o histórico completo' },
      { etapa: 'Encerramento', acao: 'Confirmar a solução e registrar o fechamento' },
    ],
    ordemAcoes: [3, 0, 4, 2, 1],
  },
  'prova-ambientacao': {
    tipo: 'prova', conteudoId: 'prova-ambientacao', referenciaDemo: 70,
    instrucoes: ['Cinco questões de múltipla escolha, uma resposta por questão.', 'Sem limite de tempo nesta demonstração.', 'O resultado aparece logo após o envio e não é registrado.', 'Pontuação e regras de aprovação de produção serão definidas pela Equipe de Treinamento com a TI.'],
    questoes: [
      { p: 'Qual etapa do fluxo vem logo depois do acolhimento?', opcoes: ['Diagnóstico', 'Registro', 'Encerramento'], certa: 1 },
      { p: 'O que indica que um artigo da base pode orientar o atendimento?', opcoes: ['A etiqueta Vigente e a revisão recente', 'Ter sido o mais acessado no mês', 'Estar salvo nos favoritos'], certa: 0 },
      { p: 'O que deve constar em um encaminhamento ao N2?', opcoes: ['Apenas o número do chamado', 'O que foi testado e o resultado de cada teste', 'Uma previsão de prazo para o solicitante'], certa: 1 },
      { p: 'Antes de encerrar um chamado, você deve…', opcoes: ['Confirmar a solução com o solicitante', 'Aguardar o fim do turno', 'Trocar a categoria para “Outros”'], certa: 0 },
      { p: 'Na passagem de turno, quando a passagem termina?', opcoes: ['Quando a lista é enviada', 'Quando o colega do turno seguinte confirma o recebimento', 'Quando o turno acaba'], certa: 1 },
    ],
  },
  'pratica-encerramento': {
    tipo: 'pratica', conteudoId: 'pratica-encerramento',
    caso: { numero: '2026-118204', solicitante: 'Solicitante fictício', relato: 'Não recebia o código de acesso por SMS. Orientado a atualizar o telefone no portal conforme o artigo Acesso ao portal (vigente). Código recebido durante a ligação.' },
    itens: [
      { x: 'A solução foi confirmada pelo solicitante', certo: true },
      { x: 'O artigo da base usado está registrado', certo: true },
      { x: 'A categoria final corresponde ao problema resolvido', certo: true },
      { x: 'O chamado foi transferido ao N2', certo: false },
    ],
    mensagens: [
      { x: 'Encerrado.', certa: false, motivo: 'Curta demais: não confirma a solução nem orienta sobre um novo contato.' },
      { x: 'Confirmamos que sua solicitação foi resolvida. O chamado será encerrado com o registro do atendimento. Se precisar, é só abrir um novo contato informando este número.', certa: true, motivo: 'É a mensagem padrão do Roteiro de encerramento.' },
      { x: 'Acho que agora deve funcionar. Qualquer coisa liga de novo.', certa: false, motivo: 'Não confirma a solução e cria incerteza para o solicitante.' },
    ],
  },
}

// FAQ
export const FAQS = [
  { id: 'faq-versao-vigente', pergunta: 'Onde encontro a versão vigente de um procedimento?', resposta: 'Na base de conhecimento, no artigo com a etiqueta Vigente e a revisão mais recente. O Guia de consulta à base de conhecimento mostra como conferir.', conteudoId: 'guia-base-conhecimento' },
  { id: 'faq-categoria', pergunta: 'Como escolho a categoria de um chamado?', resposta: 'Pelo problema relatado, não pela ferramenta usada. Em dúvida, consulte o guia Registro de chamados.', conteudoId: 'registro-chamados' },
  { id: 'faq-reabrir', pergunta: 'Quando um chamado deve ser reaberto?', resposta: 'Quando a mesma demanda persiste depois do encerramento. Registre o motivo da reabertura e o que mudou desde o último contato.' },
  { id: 'faq-sem-resposta', pergunta: 'O solicitante não responde. Posso encerrar?', resposta: 'Somente depois das três tentativas de contato registradas, como orienta o Roteiro de encerramento.', conteudoId: 'roteiro-encerramento' },
  { id: 'faq-trilha', pergunta: 'Preciso seguir a trilha na ordem?', resposta: 'É o recomendado. Você pode rever uma etapa concluída a qualquer momento pela própria trilha.' },
]

// Destaques: substituem os textos entre colchetes do slide 9. Mudam pelo catálogo, sem tocar nos componentes.
export const DESTAQUES = {
  duvida: { faqId: 'faq-versao-vigente' },
  novidade: { conteudoId: 'guia-base-conhecimento', rotulo: 'Guia de consulta atualizado', texto: 'Nova seção sobre como identificar a versão vigente de um procedimento.' },
  interativo: { conteudoId: 'fluxo-atendimento', texto: 'Já fez este treinamento? Conte como foi em menos de um minuto.' },
  filaEditorial: ['checklist-passagem-turno', 'roteiro-encerramento', 'video-localizar-procedimento'],
}

export const MURAL = {
  desafio: 'Atendimento sem número de protocolo',
  pergunta: 'Uma pessoa quer acompanhar uma solicitação e está sem o número de protocolo. Como você conduziria o atendimento?',
  categorias: [
    { id: 'respostas', nome: 'Respostas', cor: 'amarelo', icone: 'interacao' },
    { id: 'ideias', nome: 'Ideias', cor: 'azul', icone: 'sugestao' },
    { id: 'duvidas', nome: 'Dúvidas', cor: 'vermelho', icone: 'faq' },
    { id: 'boas-praticas', nome: 'Boas práticas', cor: 'verde', icone: 'checklist' },
  ],
  postIts: [
    { id: 'exemplo-resposta', categoria: 'respostas', autor: 'Carla Mendes', titulo: 'Entender o que a pessoa precisa',
      texto: 'Eu começaria perguntando qual é a solicitação e por qual canal ela foi registrada. Em seguida, consultaria o roteiro de atendimento.',
      comentarios: [{ id: 1, autor: 'Patrícia Lima', texto: 'Uma boa pergunta inicial também ajuda a confirmar o serviço procurado.' }] },
    { id: 'exemplo-ideia', categoria: 'ideias', autor: 'Diego Alves', titulo: 'Praticar em duplas',
      texto: 'Uma pessoa faz o papel de solicitante, a outra conduz o atendimento. Na rodada seguinte, a dupla troca de papel.', comentarios: [] },
    { id: 'exemplo-duvida', categoria: 'duvidas', autor: 'Henrique Sato', titulo: 'E se o registro não aparecer?',
      texto: 'Em que momento a gente deve encaminhar o caso para outro canal de atendimento?', comentarios: [] },
    { id: 'exemplo-pratica', categoria: 'boas-praticas', autor: 'Patrícia Lima', titulo: 'Consultar a orientação vigente',
      texto: 'Antes de indicar um canal, confira o procedimento atualizado na base de conhecimento.', comentarios: [] },
  ],
}

// Eventos do calendário
export const EVENTOS = [
  { id: 'ev-1', data: '2026-12-03', hora: '09:00', titulo: 'Boas-vindas da turma de dezembro', local: 'Sala de treinamento 2', tipo: 'Ambientação' },
  { id: 'ev-2', data: '2026-12-10', hora: '14:00', titulo: 'Oficina: consulta à base de conhecimento', local: 'Online', tipo: 'Capacitação', conteudoId: 'guia-base-conhecimento' },
  { id: 'ev-3', data: '2026-12-15', hora: '10:00', titulo: 'Revisão de casos com a Qualidade', local: 'Sala de treinamento 1', tipo: 'Capacitação', conteudoId: 'revisao-casos' },
  { id: 'ev-4', data: '2026-12-17', hora: '16:00', titulo: 'Pausa para Cuidar: alongamento guiado', local: 'Área de convivência', tipo: 'Bem-estar' },
  { id: 'ev-5', data: '2026-12-22', hora: '09:30', titulo: 'Publicação do lote de janeiro', local: 'ConectaTreina', tipo: 'Equipe de Treinamento' },
  { id: 'ev-6', data: '2027-01-12', hora: '14:00', titulo: 'Boas-vindas da turma de janeiro', local: 'Sala de treinamento 2', tipo: 'Ambientação' },
]

export const ANIVERSARIANTES = [
  { nome: 'Carla Mendes', dia: '09/12', celula: 'Atendimento N1' },
  { nome: 'Diego Alves', dia: '14/12', celula: 'Suporte N2' },
  { nome: 'Patrícia Lima', dia: '21/12', celula: 'Qualidade' },
  { nome: 'Henrique Sato', dia: '28/12', celula: 'Atendimento N1' },
]

// Pausa para Cuidar
export const CUIDADOS = [
  { titulo: 'Hidratação em dia', texto: 'Beba água ao longo do expediente. Manter-se hidratado contribui para o bom funcionamento do organismo.', icone: 'gota' },
  { titulo: 'Faça pequenas pausas', texto: 'Levante-se, alongue o corpo e mude de posição durante o dia. Pequenas pausas ajudam a reduzir o desconforto físico.', icone: 'pausa' },
  { titulo: 'Alimente-se bem', texto: 'Procure manter uma alimentação variada e equilibrada, respeitando seus horários de refeição.', icone: 'folha' },
  { titulo: 'Respeite seus limites', texto: 'Organize suas atividades, faça pausas e procure equilibrar produtividade e descanso.', icone: 'equilibrio' },
  { titulo: 'Movimente-se', texto: 'Inclua atividades físicas na rotina, de acordo com suas possibilidades.', icone: 'movimento' },
]

export const HUMORES = [
  { id: 'muito-feliz', emoji: '😁', rotulo: 'Muito feliz', eco: 'Que bom! Aproveite a energia e lembre-se das pausas.' },
  { id: 'bem', emoji: '😊', rotulo: 'Bem', eco: 'Que bom saber. Siga no seu ritmo.' },
  { id: 'neutro', emoji: '😐', rotulo: 'Neutro', eco: 'Um dia comum também merece pequenos cuidados.' },
  { id: 'desanimado', emoji: '😔', rotulo: 'Desanimado(a)', eco: 'Uma pausa curta e um copo de água podem ajudar. Se precisar, converse com alguém de confiança.' },
  { id: 'estressado', emoji: '😣', rotulo: 'Estressado(a)', eco: 'Respire fundo algumas vezes e, se possível, afaste-se da tela por alguns minutos.' },
  { id: 'cansado', emoji: '😴', rotulo: 'Cansado(a)', eco: 'Descanse a visão e alongue o corpo. Respeitar seus limites também é cuidado.' },
]

// Dica semanal: a publicação vale a partir de "semanaInicio" (segunda-feira).
// A tela mostra a dica mais recente já publicada; as próximas formam o espaço editorial.
export const DICAS_SEMANAIS = [
  { id: 'dica-2026-12-07', semanaInicio: '2026-12-07', tema: 'Saúde mental', titulo: 'Não espere sentir cansaço extremo para fazer uma pausa!', texto: 'Reserve alguns minutos para respirar, descansar a visão, beber água e reorganizar seus pensamentos.', fecho: 'Pequenos cuidados fazem diferença na sua rotina!' },
  { id: 'dica-2026-12-14', semanaInicio: '2026-12-14', tema: 'Visão', titulo: 'Regra 20-20-20 para as telas', texto: 'A cada 20 minutos, olhe para algo a cerca de 6 metros por 20 segundos.', fecho: 'Seus olhos agradecem.' },
  { id: 'dica-2026-12-21', semanaInicio: '2026-12-21', tema: 'Hidratação', titulo: 'Deixe a garrafa à vista', texto: 'Manter a água por perto ajuda a lembrar de beber ao longo do dia.', fecho: 'Hidratação também é rotina.' },
  { id: 'dica-2026-12-28', semanaInicio: '2026-12-28', tema: 'Sono', titulo: 'Desacelere antes de dormir', texto: 'Diminua as telas na última hora antes de deitar.', fecho: 'Descanso faz parte da jornada.' },
]

export const PAUTA_BEM_ESTAR = ['Ergonomia e postura', 'Cuidados com a visão', 'Alimentação saudável', 'Qualidade do sono', 'Hidratação', 'Atividade física e alongamentos', 'Saúde mental e equilíbrio emocional', 'Campanhas de vacinação e prevenção']

// Conteúdo interno (só no build interno): soma conteúdos, atividades e FAQ ao catálogo
// e põe as trilhas internas antes das de demonstração.
export function incorporar(x) {
  CONTEUDOS.push(...(x.conteudos ?? []))
  TRILHAS.unshift(...(x.trilhas ?? []))
  Object.assign(ATIVIDADES, x.atividades ?? {})
  FAQS.push(...(x.faqs ?? []))
  Object.assign(CONFIG, x.config ?? {})
}
if (INTERNO) incorporar(INTERNO)

// Tópicos do ConectaTreina: os mesmos blocos aparecem no Início e no menu "Tópicos" do cabeçalho.
export const TOPICOS = [
  { id: 'trilhas', hash: 'trilhas', nome: 'Minhas trilhas', desc: 'Ambientação e Capacitação Continuada', icone: 'trilhas',
    tom: 'vermelho', acao: 'Ver minhas trilhas', relacionados: ['biblioteca', 'videos', 'pratica'] },
  { id: 'biblioteca', hash: 'biblioteca', nome: 'Biblioteca', desc: 'Guias, PDFs, apresentações e roteiros', icone: 'biblioteca',
    tom: 'azul', acao: 'Abrir biblioteca', relacionados: ['faq', 'videos', 'trilhas'] },
  { id: 'videos', hash: 'videos', nome: 'Vídeos e tutoriais', desc: 'Aulas curtas com legenda e transcrição', icone: 'video',
    tom: 'azul', acao: 'Ver todos os vídeos', relacionados: ['biblioteca', 'pratica', 'trilhas'] },
  { id: 'pratica', hash: 'pratica', nome: 'Quizzes e jogos', desc: 'Exercícios rápidos para fixar o conteúdo', icone: 'jogo',
    tom: 'amarelo', acao: 'Explorar atividades', relacionados: ['provas', 'trilhas', 'videos'] },
  { id: 'provas', hash: 'provas', nome: 'Provas e avaliações', desc: 'Prova simulada da Ambientação', icone: 'prova',
    tom: 'vermelho', acao: 'Ver avaliações', relacionados: ['pratica', 'trilhas', 'biblioteca'] },
  { id: 'faq', hash: 'faq', nome: 'Dúvidas frequentes', desc: 'Respostas para o dia a dia da operação', icone: 'faq',
    tom: 'amarelo', acao: 'Ver todas as dúvidas', relacionados: ['biblioteca', 'interacao', 'trilhas'] },
  { id: 'interacao', hash: 'interacao', nome: 'Interação', desc: 'Calendário, aniversariantes e sugestões', icone: 'interacao',
    tom: 'verde', acao: 'Abrir espaço de interação', relacionados: ['faq', 'pausa', 'trilhas'] },
  { id: 'pausa', hash: 'pausa', nome: 'Pausa para Cuidar', desc: 'Bem-estar e dica da semana', icone: 'pausa',
    tom: 'verde', acao: 'Visitar Pausa para Cuidar', relacionados: ['interacao', 'trilhas'] },
]

export const TOPICOS_POR_ID = Object.fromEntries(TOPICOS.map((topico) => [topico.id, topico]))

// Qual tópico está aberto, a partir da rota (e da origem, quando se está num conteúdo).
export function topicoDaRota(rota, origem) {
  const r = rota.tela === 'conteudo' ? (origem ?? { tela: 'biblioteca' }) : rota
  if (r.tela === 'trilha') return 'trilhas'
  if (r.tela === 'interacao') return r.secao === 'faq' || r.hash === 'faq' ? 'faq' : 'interacao'
  return TOPICOS.some((t) => t.id === r.tela) ? r.tela : null
}

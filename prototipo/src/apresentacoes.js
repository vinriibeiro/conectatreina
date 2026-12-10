// Modelo padrão de apresentação do ConectaTreina e as apresentações criadas a partir dele.
// O arquivo do modelo (src/midia/modelo-apresentacao.pptx) fica embutido no sistema; as
// apresentações criadas são guardadas no navegador e aparecem na Biblioteca como material.

// Os slides de conteúdo do modelo, na ordem do arquivo (o slide 1 é a capa).
export const TIPOS_SLIDE = [
  { titulo: 'Agenda', dica: ['Tópico 1', 'Tópico 2', 'Tópico 3'] },
  { titulo: 'Objetivos do treinamento', dica: ['Objetivo 1', 'Objetivo 2', 'Objetivo 3'] },
  { titulo: 'Público-alvo', dica: ['Quem deve participar', 'Pré-requisitos'] },
  { titulo: 'Introdução', dica: ['Contexto', 'Por que é importante'] },
  { titulo: 'Conceitos fundamentais', dica: ['Conceito 1', 'Conceito 2', 'Conceito 3'] },
  { titulo: 'Módulo 1', dica: ['Conteúdo principal', 'Exemplo prático'] },
  { titulo: 'Módulo 2', dica: ['Conteúdo principal', 'Exemplo prático'] },
  { titulo: 'Módulo 3', dica: ['Conteúdo principal', 'Exemplo prático'] },
  { titulo: 'Passo a passo', dica: ['Passo 1', 'Passo 2', 'Passo 3'] },
  { titulo: 'Boas práticas', dica: ['Faça', 'Evite'] },
  { titulo: 'Estudo de caso', dica: ['Situação', 'Solução', 'Resultado'] },
  { titulo: 'Atividade prática', dica: ['Instruções', 'Tempo estimado'] },
  { titulo: 'Avaliação / Quiz', dica: ['Pergunta 1', 'Pergunta 2'] },
  { titulo: 'Resumo e próximos passos', dica: ['Principais aprendizados', 'Plano de ação'] },
]

export const ARQUIVO_MODELO = 'Conect_Treina_Treinamento_Atualizado.pptx'

// O próprio modelo, como material de consulta (os textos são os do arquivo).
export const CONTEUDO_MODELO = {
  id: 'modelo-apresentacao',
  titulo: 'Modelo padrão de apresentação',
  descricao: 'Layout oficial do ConectaTreina para qualquer apresentação de treinamento: capa, agenda, objetivos, módulos, atividade, avaliação e encerramento.',
  categoria: 'capacitacao', tema: 'Apresentações', celula: 'Todas as células', formato: 'Apresentação',
  publico: 'Equipe de Treinamento', versao: '2026.12', atualizadoEm: '2026-12-10', responsavel: 'Equipe de Treinamento', duracao: '5 min',
  palavrasChave: ['modelo', 'template', 'layout', 'apresentação', 'pptx', 'padrão'],
  recurso: {
    tipo: 'apresentacao',
    capa: { instrutor: '', data: '' },
    slides: TIPOS_SLIDE.map((t) => ({ titulo: t.titulo, pontos: t.dica })),
  },
}

export const novaApresentacao = (autor) => ({
  id: `apr-${Date.now().toString(36)}`,
  titulo: '', instrutor: autor ?? '', data: '', descricao: '', categoria: 'capacitacao',
  slides: [0, 1, 13].map((i) => ({ titulo: TIPOS_SLIDE[i].titulo, pontos: [] })),
})

export const pontosDoTexto = (texto) => texto.split('\n').map((l) => l.replace(/^\s*[•\-*]\s*/, '').trim()).filter(Boolean)

// Apresentação criada → material da Biblioteca (abre no visualizador com o layout do modelo).
export function conteudoDaApresentacao(a) {
  const slides = a.slides.map((s) => ({ titulo: s.titulo || 'Sem título', pontos: s.pontos ?? [], ...(s.imagem ? { imagem: s.imagem } : {}) }))
  return {
    id: a.id,
    titulo: a.titulo || 'Apresentação sem título',
    descricao: a.descricao || `Apresentação no modelo padrão do ConectaTreina, com ${slides.length + 1} slides.`,
    categoria: a.categoria ?? 'capacitacao', tema: 'Apresentações', celula: 'Todas as células', formato: 'Apresentação',
    publico: 'Todos os colaboradores', versao: '1.0', atualizadoEm: a.atualizadoEm, responsavel: a.instrutor || a.autor || 'Equipe de Treinamento',
    duracao: `${Math.max(5, (slides.length + 1) * 2)} min`,
    palavrasChave: ['apresentação', 'modelo padrão', ...slides.map((s) => s.titulo)],
    criadaNoSistema: true,
    recurso: { tipo: 'apresentacao', capa: { instrutor: a.instrutor, data: a.data }, slides },
  }
}

// Reduz a imagem enviada (até 1280 px, JPEG) para caber no armazenamento do navegador.
export function prepararImagem(arquivo) {
  return new Promise((resolver, rejeitar) => {
    const leitor = new FileReader()
    leitor.onerror = () => rejeitar(new Error('Não foi possível ler a imagem.'))
    leitor.onload = () => {
      const img = new Image()
      img.onerror = () => rejeitar(new Error('O arquivo não é uma imagem válida.'))
      img.onload = () => {
        const k = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight))
        const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k)
        const tela = document.createElement('canvas')
        tela.width = w; tela.height = h
        const ctx = tela.getContext('2d')
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
        resolver({ url: tela.toDataURL('image/jpeg', 0.82), largura: w, altura: h, descricao: arquivo.name.replace(/\.[^.]+$/, '') })
      }
      img.src = leitor.result
    }
    leitor.readAsDataURL(arquivo)
  })
}

export const nomeArquivo = (titulo) => `${(titulo || 'apresentacao').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w]+/g, '_').replace(/^_|_$/g, '').slice(0, 60) || 'apresentacao'}.pptx`

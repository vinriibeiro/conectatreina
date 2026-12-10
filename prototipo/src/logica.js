// Funções puras: busca, filtros, trilhas, datas e armazenamento local.
import { CATEGORIAS } from './dados.js'

export const normalizar = (s) =>
  String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export const nomeCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nome ?? id
export const corCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.cor ?? 'azul'

// ---------- Catálogo ----------
export function aplicarEdicoes(conteudos, edicoes) {
  const mud = edicoes?.conteudos ?? {}
  return conteudos.map((c) => (mud[c.id] ? { ...c, ...mud[c.id] } : c))
}

export const FACETAS = [
  { id: 'categoria', nome: 'Categoria', valor: (c) => nomeCategoria(c.categoria) },
  { id: 'tema', nome: 'Tema', valor: (c) => c.tema },
  { id: 'celula', nome: 'Célula', valor: (c) => c.celula },
  { id: 'formato', nome: 'Formato', valor: (c) => c.formato },
  { id: 'publico', nome: 'Público', valor: (c) => c.publico },
]

export const FILTROS_VAZIOS = { categoria: [], tema: [], celula: [], formato: [], publico: [] }

function textoBusca(c) {
  return normalizar([c.titulo, c.tema, c.descricao, c.formato, nomeCategoria(c.categoria), c.celula, c.publico, ...(c.palavrasChave ?? [])].join(' '))
}

// Todas as palavras da consulta precisam aparecer (sem diferenciar acentos e maiúsculas).
export function correspondeBusca(c, consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean)
  if (!termos.length) return true
  const alvo = textoBusca(c)
  return termos.every((t) => alvo.includes(t))
}

// Pontuação simples: título pesa mais que o restante.
function relevancia(c, consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean)
  const titulo = normalizar(c.titulo)
  return termos.reduce((s, t) => s + (titulo.includes(t) ? 3 : 0) + (normalizar(c.tema).includes(t) ? 2 : 0), 0)
}

export function filtrarConteudos(conteudos, consulta, filtros) {
  const lista = conteudos.filter((c) =>
    correspondeBusca(c, consulta) &&
    FACETAS.every((f) => !filtros[f.id]?.length || filtros[f.id].includes(f.valor(c))))
  if (!normalizar(consulta)) return lista
  return lista
    .map((c, i) => ({ c, i, r: relevancia(c, consulta) }))
    .sort((a, b) => b.r - a.r || a.i - b.i)
    .map((x) => x.c)
}

// Opções de cada faceta, com a contagem considerando a busca e as demais facetas.
export function opcoesFaceta(conteudos, consulta, filtros, facetaId) {
  const faceta = FACETAS.find((f) => f.id === facetaId)
  const outros = { ...filtros, [facetaId]: [] }
  const base = filtrarConteudos(conteudos, consulta, outros)
  const todos = [...new Set(conteudos.map(faceta.valor))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  return todos.map((v) => ({ valor: v, total: base.filter((c) => faceta.valor(c) === v).length }))
}

export const totalFiltros = (filtros) => Object.values(filtros).reduce((s, l) => s + l.length, 0)

// ---------- Trilhas ----------
export const minutos = (txt) => parseInt(String(txt).replace(/\D+/g, ''), 10) || 0

export function estadoTrilha(trilha, concluidas) {
  const etapas = trilha.etapas.map((e, i) => ({ ...e, indice: i, concluida: concluidas.includes(e.id) }))
  const atualIdx = etapas.findIndex((e) => !e.concluida)
  etapas.forEach((e, i) => { e.situacao = e.concluida ? 'concluida' : i === atualIdx ? 'atual' : 'futura' })
  const feitas = etapas.filter((e) => e.concluida).length
  return {
    ...trilha, etapas, feitas, total: etapas.length, atualIdx,
    atual: atualIdx >= 0 ? etapas[atualIdx] : null,
    completa: atualIdx < 0,
    duracaoTotal: etapas.reduce((s, e) => s + minutos(e.duracao), 0),
    duracaoRestante: etapas.filter((e) => !e.concluida).reduce((s, e) => s + minutos(e.duracao), 0),
  }
}

export const ROTULO_SITUACAO = { concluida: 'Concluída', atual: 'Etapa atual', futura: 'A seguir' }

// ---------- Datas ----------
export function dataLocal(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}
export function isoLocal(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
export const formatarData = (iso) => dataLocal(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
export const formatarDataLonga = (iso) => dataLocal(iso).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
export const formatarTempo = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

// A dica vigente é a mais recente já publicada; antes da primeira, mostra a primeira.
export function dicaVigente(dicas, hoje = isoLocal()) {
  const ordenadas = [...dicas].sort((a, b) => a.semanaInicio.localeCompare(b.semanaInicio))
  const publicadas = ordenadas.filter((d) => d.semanaInicio <= hoje)
  const atual = publicadas[publicadas.length - 1] ?? ordenadas[0]
  return { atual, proximas: ordenadas.filter((d) => d.semanaInicio > atual.semanaInicio) }
}

// ---------- Armazenamento local (somente progresso fictício e preferências) ----------
export const CHAVES = {
  progresso: 'conectatreina:progresso:v2',
  catalogo: 'conectatreina:catalogo:v1',
  prefs: 'conectatreina:preferencias:v1',
  sessao: 'conectatreina:sessao:v1',
  apresentacoes: 'conectatreina:apresentacoes:v1',
}
export function ler(chave, padrao) {
  try {
    const v = localStorage.getItem(chave)
    return v ? JSON.parse(v) : padrao
  } catch { return padrao }
}
export function gravar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)) } catch { /* armazenamento indisponível */ }
}
// Como gravar, mas diz se deu certo (as imagens das apresentações podem encher o armazenamento).
export function gravarOk(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); return true } catch { return false }
}
export function apagar(chave) {
  try { localStorage.removeItem(chave) } catch { /* armazenamento indisponível */ }
}

// ---------- Acesso (demonstração: qualquer senha entra; o nome vem do e-mail) ----------
export const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const MINUSCULAS = new Set(['da', 'de', 'do', 'das', 'dos', 'e'])
export function perfilDoEmail(email, base) {
  const local = String(email ?? '').trim().toLowerCase().split('@')[0]
  const partes = local.split(/[._-]+/).filter((x) => /[a-zà-ú]/i.test(x)).map((x) => x.replace(/\d+/g, '')).filter(Boolean)
  if (!partes.length) return { ...base, email }
  const nome = partes.map((x, i) => (i > 0 && MINUSCULAS.has(x) ? x : x[0].toUpperCase() + x.slice(1))).join(' ')
  const fortes = partes.filter((x) => !MINUSCULAS.has(x))
  const iniciais = (fortes[0][0] + (fortes.length > 1 ? fortes[fortes.length - 1][0] : '')).toUpperCase()
  return { ...base, nome, iniciais, email }
}

// Sessão: "manter conectado" guarda no navegador; sem isso, só até fechar a aba.
export function lerSessao() {
  try {
    const v = localStorage.getItem(CHAVES.sessao) ?? sessionStorage.getItem(CHAVES.sessao)
    return v ? JSON.parse(v) : null
  } catch { return null }
}
export function gravarSessao(sessao, manter) {
  try {
    localStorage.removeItem(CHAVES.sessao); sessionStorage.removeItem(CHAVES.sessao)
    if (sessao) (manter ? localStorage : sessionStorage).setItem(CHAVES.sessao, JSON.stringify(sessao))
  } catch { /* armazenamento indisponível */ }
}

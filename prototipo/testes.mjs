// Verificações do catálogo e da lógica (PDR, seção 5). Rode com: npm test
import assert from 'node:assert/strict'
import { ATIVIDADES, CONTEUDOS, DESTAQUES, DICAS_SEMANAIS, EVENTOS, FAQS, PROGRESSO_INICIAL, TRILHAS } from './src/dados.js'
import { EMAIL_VALIDO, FILTROS_VAZIOS, aplicarEdicoes, dicaVigente, estadoTrilha, filtrarConteudos, opcoesFaceta, perfilDoEmail } from './src/logica.js'

let n = 0
const ok = (nome, fn) => { fn(); n++; console.log(`ok  ${nome}`) }
// As trilhas da Ambientação real vêm antes; as de demonstração são achadas pelo id.
const TRILHA = (id) => TRILHAS.find((t) => t.id === id)
const ids = new Set(CONTEUDOS.map((c) => c.id))
const CAMPOS = ['id', 'titulo', 'descricao', 'categoria', 'tema', 'celula', 'formato', 'publico', 'versao', 'atualizadoEm', 'responsavel', 'recurso']

ok('pelo menos 12 conteúdos, ids únicos e campos obrigatórios', () => {
  assert.ok(CONTEUDOS.length >= 12)
  assert.equal(ids.size, CONTEUDOS.length)
  for (const c of CONTEUDOS) for (const k of CAMPOS) assert.ok(c[k], `${c.id} sem ${k}`)
})
ok('referências entre entidades apontam para conteúdos existentes', () => {
  for (const t of TRILHAS) for (const e of t.etapas) { assert.ok(ids.has(e.conteudoId), e.id); (e.complementos ?? []).forEach((x) => assert.ok(ids.has(x), x)) }
  for (const a of Object.values(ATIVIDADES)) assert.ok(ids.has(a.conteudoId))
  for (const f of FAQS) if (f.conteudoId) assert.ok(ids.has(f.conteudoId))
  for (const e of EVENTOS) if (e.conteudoId) assert.ok(ids.has(e.conteudoId))
  assert.ok(ids.has(DESTAQUES.novidade.conteudoId) && ids.has(DESTAQUES.interativo.conteudoId))
  DESTAQUES.filaEditorial.forEach((x) => assert.ok(ids.has(x)))
  for (const c of CONTEUDOS) if (c.recurso.tipo === 'atividade') assert.ok(ATIVIDADES[c.recurso.atividadeId])
})
ok('protótipo começa zerado: Ambientação em 0/4 na “Boas-vindas”; Capacitação com 3, também em 0', () => {
  const amb = estadoTrilha(TRILHA('ambientacao'), PROGRESSO_INICIAL.concluidas)
  assert.equal(amb.total, 4); assert.equal(amb.feitas, 0)
  assert.equal(amb.atual.id, TRILHA('ambientacao').etapas[0].id)
  assert.equal(TRILHA('capacitacao').etapas.length, 3)
  assert.equal(estadoTrilha(TRILHA('capacitacao'), PROGRESSO_INICIAL.concluidas).feitas, 0)
})
ok('concluir etapas avança a trilha: depois de três, a etapa seguinte vira a atual', () => {
  const amb = estadoTrilha(TRILHA('ambientacao'), ['amb-1', 'amb-2', 'amb-3'])
  assert.equal(amb.feitas, 3); assert.equal(amb.atual.titulo, 'Prática de encerramento')
})
ok('busca por “chamado” devolve itens reais do catálogo', () => {
  const r = filtrarConteudos(CONTEUDOS, 'chamado', FILTROS_VAZIOS)
  assert.ok(r.length >= 4)
  assert.ok(r.some((c) => c.titulo === 'Perguntas frequentes sobre chamados'))
})
ok('busca tolerante a acentos e maiúsculas', () => {
  const a = filtrarConteudos(CONTEUDOS, 'VERSAO VIGENTE', FILTROS_VAZIOS).map((c) => c.id)
  const b = filtrarConteudos(CONTEUDOS, 'versão vigente', FILTROS_VAZIOS).map((c) => c.id)
  assert.deepEqual(a, b); assert.ok(a.length > 0)
  assert.ok(filtrarConteudos(CONTEUDOS, 'ambientacao', FILTROS_VAZIOS).length > 0)
})
ok('filtros combinados e estado vazio', () => {
  const f = { ...FILTROS_VAZIOS, formato: ['Guia'], celula: ['Atendimento N1'] }
  const r = filtrarConteudos(CONTEUDOS, 'chamado', f)
  assert.ok(r.length >= 1 && r.every((c) => c.formato === 'Guia' && c.celula === 'Atendimento N1'))
  assert.equal(filtrarConteudos(CONTEUDOS, 'xyzinexistente', FILTROS_VAZIOS).length, 0)
  const op = opcoesFaceta(CONTEUDOS, 'chamado', FILTROS_VAZIOS, 'formato')
  assert.ok(op.find((o) => o.valor === 'FAQ').total === 1)
})
ok('editar título e versão no catálogo reflete na busca', () => {
  const ed = aplicarEdicoes(CONTEUDOS, { conteudos: { 'guia-base-conhecimento': { titulo: 'Guia renomeado de teste', versao: '9.9' } } })
  const r = filtrarConteudos(ed, 'renomeado', FILTROS_VAZIOS)
  assert.equal(r[0].id, 'guia-base-conhecimento'); assert.equal(r[0].versao, '9.9')
})
ok('dica da semana vigente pela data de publicação', () => {
  assert.equal(dicaVigente(DICAS_SEMANAIS, '2026-12-08').atual.id, 'dica-2026-12-07')
  assert.equal(dicaVigente(DICAS_SEMANAIS, '2026-12-15').atual.id, 'dica-2026-12-14')
  assert.equal(dicaVigente(DICAS_SEMANAIS, '2026-01-01').atual.id, 'dica-2026-12-07')
})
ok('quiz com 3 perguntas e prova com respostas válidas', () => {
  const q = ATIVIDADES['quiz-localize']; assert.equal(q.perguntas.length, 3)
  for (const x of [...q.perguntas, ...ATIVIDADES['prova-ambientacao'].questoes]) assert.ok(x.certa < x.opcoes.length)
  const j = ATIVIDADES['jogo-etapas']; assert.deepEqual([...j.ordemAcoes].sort(), j.pares.map((_, i) => i))
})
ok('login: nome e iniciais saem do e-mail; e-mail inválido é recusado', () => {
  const base = { nome: 'Lia Moraes', iniciais: 'LM', papel: 'x', celula: 'y' }
  const a = perfilDoEmail('lia.moraes@centralit.com.br', base)
  assert.equal(a.nome, 'Lia Moraes'); assert.equal(a.iniciais, 'LM'); assert.equal(a.celula, 'y')
  const b = perfilDoEmail('joao.da.silva@empresa.com', base)
  assert.equal(b.nome, 'Joao da Silva'); assert.equal(b.iniciais, 'JS')
  assert.equal(perfilDoEmail('ana@x.com', base).iniciais, 'A')
  assert.ok(EMAIL_VALIDO.test('lia.moraes@centralit.com.br'))
  assert.ok(!EMAIL_VALIDO.test('lia.moraes'))
  assert.ok(!EMAIL_VALIDO.test('lia@centralit'))
})
console.log(`\n${n} verificações passaram.`)

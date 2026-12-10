// Verificações do conteúdo interno (1º ao 7º dia). Rode com: npm run test:interno
import assert from 'node:assert/strict'
import { ATIVIDADES, CONTEUDOS, FAQS, PROGRESSO_INICIAL, TRILHAS } from '../dados.js'
import { FILTROS_VAZIOS, estadoTrilha, filtrarConteudos } from '../logica.js'
import INTERNO, { ARQUIVOS } from './index.js'

// dados.js já soma o conteúdo da Ambientação ao catálogo de demonstração
const base = { conteudos: CONTEUDOS.length - INTERNO.conteudos.length, trilhas: TRILHAS.length - INTERNO.trilhas.length }

let n = 0
const ok = (nome, fn) => { fn(); n++; console.log(`ok  ${nome}`) }
const ids = new Set(CONTEUDOS.map((c) => c.id))
const CAMPOS = ['id', 'titulo', 'descricao', 'categoria', 'tema', 'celula', 'formato', 'publico', 'versao', 'atualizadoEm', 'responsavel', 'recurso']

// Os arquivos das pastas, como estavam no SharePoint em 09/12/2026 (1º dia: 10/12/2026).
// Três vídeos do 4º dia têm dois espaços seguidos no nome real.
// O 1º dia só tem pasta na turma PCD; as versões novas estão no Acervo.
const PASTA_DIA_1_PCD = [
  'Severinas.mp4',
  'Contrato de Convivência.url',
  'Dinâmica eixos de interseccionalidade.pptx',
  'Exposição Dialogada Roteiro Padrão de Atendimento.pdf',
  'Exposição dialogada - A importância da Qualidade do atendimento no MDS.pptx',
  'EXPOSIÇÃO DIALOGADA OUVIDORIA MDS.pptx',
  'vídeo sobre qualidade no atendimento.mp4',
  'Script WhatsApp MDS.odt',
]
const ACERVO_DIA_1 = [
  '01. Contrato de Convicência (atualizado).pptx',
  '01. Contrato de Convivência.pptx',
  '02. Exposição dialogada - Ouvidoria MDS (15.01.26).pptx',
  'Exposição dialogada - Ouvidoria MDS (15.01.26).pptx',
  '02.1. Exposição dialogada - Ouvidoria MDS (16.10.25).pptx',
  '05. Exposição dialogada -  A importância da Qualidade do atendimento no MDS.pptx',
]
const PASTA_DIA_2 = [
  '01. Roteiro de Atendimento Generalista (RESUMIDO) - Copiar.docx',
  '01. Roteiro de Atendimento Generalista (RESUMIDO).docx',
  '02.1. Exposição dialogada sobre os sistemas Xcally, SIBEC e CitsmartX.pptx',
  '02.1. Exposição dialogada sobre os sistemas Xcally, SIBEC e CitsmartX.pptx.pdf',
  '03. Reflexão sobre o papel da Assitência Social e o dever da central 121 em fornecer informações de acesso à direitos.pptx',
  '03. Reflexão sobre o papel da Assitência Social e o dever da central 121 em fornecer informações de acesso à direitos NOVO MATERIAL.pdf',
  '04. SNAS - Atualizado.pptx',
  '05. Dinâmica Conceitos SUAS.docx',
]
const PASTA_DIA_3 = [
  '01. Apresentação do vídeo sobre Cadastro Único.mp4',
  '02. SAGICAD - ATUALIZADO.pptx',
  '03. Apresentação do Vídeo Diversidade.mp4',
  '04. Exposição Dialogada - Aplicativo do CadÚnico e o Portal de Gestão do Cadastro Único.pptx',
  '05. Apresentação do vídeo da Carteira da Pessoa Idosa.mp4',
  '06. Carteira da Pessoa Idosa - Atualizado.pptx',
  '07. BPC - Atualizado.pptx',
  'Carteira da pessoa idosa e BPC.docx',
  'EXERCICIO CARTEIRA DA PESSOA IDOSA E BPC - ALUNOS.odt',
  'EXERCICIO CARTEIRA DA PESSOA IDOSA E BPC - COM GABARITO.odt',
]
const PASTA_DIA_4 = [
  '01. Carta Beneficiaria Bolsa Familia.pdf',
  '02. Elogio Bolsa Familia.jpeg',
  '03. SENARC - Atualizado.pptx',
  '04. SENARC - Continuação.pptx',
  '05. SINAPSE.pptx',
  '19092026_Capacitacao_Central_121_Gas_do_Povo.pptx',
  'BOLSA FAMÍLIA  APLICATIVO MEU SOCIAL GÁS DO POVO COMO CONSULTAR O VALE GÁS DO POVO - VOCÊ ANTENADO NEWS (720p, h264, youtube) (1).mp4',
  'Cesta de Benefício PBF.pdf',
  'Gás do Povo Lula sanciona programa que deve favorecer 15 milhões de famílias - Jornal da Record (1080p, h264, youtube) (1).mp4',
  'Gás do Povo novo programa federal amplia benefício e facilita acesso ao botijão  #SBTBrasil - SBT News (1080p, h264, youtube).mp4',
  'Gás do Povo vendedores relatam aumento no movimento das revendas credenciadas - MDS (1080p, h264).mp4',
  'Gás do povo foi ampliado até 2031 - CanalGov (1080p, h264).mp4',
  'NOVA REGRA DE PROTEÇÃO.pdf',
  'O Gás do Povo tem ajudado no dia a dia muitas famílias  Governo do Brasil - Governo do Brasil (1080p, h264).mp4',
  'Tem dúvida sobre o Gás do Povo Vem conferir! #MDSResponde - MDS (1080p, h264).mp4',
  'The Gás l Ó U Gás - Canal do Gás (1080p, h264, youtube).mp4',
]
const PASTA_DIA_5 = [
  'EXERCICIO CALENDÁRIO OPERACIONAL ALUNOS.odt',
  'EXERCICIO CALENDÁRIO OPERACIONAL GABARITO.odt',
  'Informe_Bolsa_Familia_N_70.pdf',
  'SENARC - Atualizado.pptx',
  'SIBEC.pptx',
]
const PASTA_DIA_6 = [
  'Revisão.pdf',
  'Revisão Prova Teórica - Ambientação.docx',
]
const PASTA_DIA_7 = [
  'Prova prática  (1).pdf',
  'Capacitação Continuada.pdf',
  'Revisão.pdf',
  'REVISÃO PROVA - GABARITO.odt',
  'VIDEO DE EMPATIA.mp4',
]
const quizValido = (id, qtd) => {
  const q = ATIVIDADES[id]
  assert.equal(q.perguntas.length, qtd, id)
  for (const x of q.perguntas) { assert.equal(x.opcoes.length, 3); assert.ok(x.certa < 3); assert.equal(new Set(x.opcoes).size, 3, x.p); assert.ok(x.explicacao) }
  assert.equal(new Set(q.perguntas.map((x) => x.certa)).size, 3, `${id}: resposta certa sempre na mesma posição`)
}

ok('catálogo interno somado ao de demonstração, sem ids repetidos e com todos os campos', () => {
  assert.equal(ids.size, CONTEUDOS.length)
  assert.equal(CONTEUDOS.length, base.conteudos + INTERNO.conteudos.length)
  for (const c of INTERNO.conteudos) for (const k of CAMPOS) assert.ok(c[k], `${c.id} sem ${k}`)
  assert.deepEqual(TRILHAS.slice(0, 7).map((t) => t.id), ['amb-dia-1', 'amb-dia-2', 'amb-dia-3', 'amb-dia-4', 'amb-dia-5', 'amb-dia-6', 'amb-dia-7'])
  assert.equal(TRILHAS.length, base.trilhas + 7)
})
ok('todos os 46 arquivos do 2º ao 7º dia e os 16 do 1º dia estão em algum conteúdo, além de Links, Manual CadÚnico, Ordem Cronológica, prova prática e caderno', () => {
  const usados = new Set(INTERNO.conteudos.flatMap((c) => (c.fontes ?? []).map((f) => `${f.pasta}/${f.arquivo}`)))
  for (const a of PASTA_DIA_1_PCD) assert.ok(usados.has(`MDS_AMBIENTAÇÃO PCD/1º DIA/${a}`), a)
  for (const a of ACERVO_DIA_1) assert.ok(usados.has(`Acervo de Materiais Desatualizados/${a}`), a)
  assert.ok(usados.has('CRONOGRAMA ATIVIDADES TREINAMENTO/Cronograma Atividades Treinamento.xlsx'))
  assert.ok(usados.has('DOCUMENTOS/[Modelo] Termo de Sigilo MDS.docx'))
  // modelos preenchidos (FICUS, termo com nome) têm dados pessoais e ficam de fora
  assert.ok(![...usados].some((u) => /FICUS|Preenchimento/i.test(u)), 'arquivo com dados pessoais')
  // Em 10/12/2026 a Equipe de Treinamento moveu 8 desses arquivos para o Acervo e publicou versões novas.
  const ACERVO = 'Acervo de Materiais Desatualizados'
  for (const a of PASTA_DIA_2) assert.ok(usados.has(`2º DIA/${a}`) || usados.has(`${ACERVO}/${a}`), a)
  for (const a of PASTA_DIA_3) assert.ok(usados.has(`3º DIA/${a}`) || usados.has(`${ACERVO}/${a}`), a)
  for (const a of ['02. Exposicao dialogada sobre os sistemas - Atualizado.pptx', '04. SNAS - Atualizado 4.pptx']) assert.ok(usados.has(`2º DIA/${a}`), a)
  for (const a of ['02. SAGICAD - Atualizado 3.pptx', '06. Carteira da Pessoa Idosa - Atualizado 3.pptx', '07. BPC - Atualizado 3 (1).pptx']) assert.ok(usados.has(`3º DIA/${a}`), a)
  for (const a of PASTA_DIA_4) assert.ok(usados.has(`4º DIA/${a}`), a)
  for (const a of PASTA_DIA_5) assert.ok(usados.has(`5º DIA/${a}`), a)
  for (const a of PASTA_DIA_6) assert.ok(usados.has(`6º DIA/${a}`), a)
  for (const a of PASTA_DIA_7) assert.ok(usados.has(`7º DIA/${a}`), a)
  assert.equal(PASTA_DIA_6.length + PASTA_DIA_7.length, 7)
  assert.ok(usados.has(`PROVA/${ARQUIVOS.provaPratica.arquivo}`))
  assert.ok(usados.has(`ROTEIRO DE CAPACITAÇÃO/${ARQUIVOS.caderno.arquivo}`))
  assert.equal(PASTA_DIA_2.length + PASTA_DIA_3.length, 18)
  assert.equal(PASTA_DIA_4.length, 16); assert.equal(PASTA_DIA_5.length, 5)
  assert.ok(usados.has(`RESUMO E LINKS/${ARQUIVOS.links.arquivo}`))
  assert.ok(usados.has(`RESUMO E LINKS/${ARQUIVOS.manualCadunico.arquivo}`))
  assert.ok(usados.has(`ORDEM CRONOLÓGICA ATENDIMENTO/${ARQUIVOS.ordem.arquivo}`))
  assert.equal(Object.keys(ARQUIVOS).length, 72)
  for (const f of Object.values(ARQUIVOS)) assert.ok(usados.has(`${f.pasta}/${f.arquivo}`), `sem uso: ${f.arquivo}`)
})
ok('todo arquivo de origem tem o identificador do SharePoint para abrir embutido', () => {
  for (const f of Object.values(ARQUIVOS)) {
    assert.match(f.uid ?? '', /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/, f.arquivo)
    assert.ok(f.embed.endsWith(f.uid))
  }
  assert.equal(new Set(Object.values(ARQUIVOS).map((f) => f.uid)).size, Object.keys(ARQUIVOS).length)
  for (const c of INTERNO.conteudos.filter((x) => x.recurso.tipo === 'video')) assert.ok(c.recurso.externo.embed, c.id)
})
ok('cada conteúdo interno aponta para seus arquivos de origem com link do SharePoint', () => {
  for (const c of INTERNO.conteudos) {
    assert.ok(c.fontes?.length, `${c.id} sem fontes`)
    for (const f of c.fontes) assert.match(f.link, /^https:\/\/centralitltda\.sharepoint\.com\/.+AllItems\.aspx\?id=.+&parent=/)
  }
})
ok('referências das trilhas, atividades e FAQ apontam para conteúdos existentes', () => {
  for (const t of TRILHAS) for (const e of t.etapas) { assert.ok(ids.has(e.conteudoId), e.id); (e.complementos ?? []).forEach((x) => assert.ok(ids.has(x), x)) }
  for (const a of Object.values(ATIVIDADES)) assert.ok(ids.has(a.conteudoId))
  for (const f of FAQS) if (f.conteudoId) assert.ok(ids.has(f.conteudoId), f.id)
  for (const c of CONTEUDOS) if (c.recurso.tipo === 'atividade') assert.ok(ATIVIDADES[c.recurso.atividadeId], c.id)
  for (const a of Object.values(INTERNO.atividades)) {
    const rev = a.revisao ?? a.textos?.revisao
    if (rev) assert.ok(ids.has(rev.conteudoId), rev.conteudoId)
  }
})
ok('trilha do 1º dia começa zerada, com 10 etapas e a carga do caderno (310 min)', () => {
  const d1 = estadoTrilha(TRILHAS[0], PROGRESSO_INICIAL.concluidas)
  assert.equal(d1.total, 10); assert.equal(d1.feitas, 0)
  for (const e of d1.etapas) assert.match(e.duracao, /^\d+ min$/)
  assert.equal(d1.duracaoTotal, 310)
})
ok('trilhas do 2º e 3º dia começam zeradas, com 6 e 8 etapas e duração em minutos', () => {
  const d2 = estadoTrilha(TRILHAS[1], PROGRESSO_INICIAL.concluidas)
  const d3 = estadoTrilha(TRILHAS[2], PROGRESSO_INICIAL.concluidas)
  assert.equal(d2.total, 6); assert.equal(d3.total, 8)
  assert.equal(d2.feitas + d3.feitas, 0)
  for (const t of [d2, d3]) for (const e of t.etapas) assert.match(e.duracao, /^\d+ min$/)
  assert.equal(d2.duracaoTotal, 255); assert.equal(d3.duracaoTotal, 305)
})
ok('trilhas do 4º e 5º dia começam zeradas, com 7 e 6 etapas e duração em minutos', () => {
  const d4 = estadoTrilha(TRILHAS[3], PROGRESSO_INICIAL.concluidas)
  const d5 = estadoTrilha(TRILHAS[4], PROGRESSO_INICIAL.concluidas)
  assert.equal(d4.total, 7); assert.equal(d5.total, 6)
  assert.equal(d4.feitas + d5.feitas, 0)
  for (const t of [d4, d5]) for (const e of t.etapas) assert.match(e.duracao, /^\d+ min$/)
  assert.equal(d4.duracaoTotal, 320); assert.equal(d5.duracaoTotal, 260)
})
ok('trilhas do 6º e 7º dia começam zeradas, com 5 e 3 etapas e a carga do caderno (320 e 310 min)', () => {
  const d6 = estadoTrilha(TRILHAS[5], PROGRESSO_INICIAL.concluidas)
  const d7 = estadoTrilha(TRILHAS[6], PROGRESSO_INICIAL.concluidas)
  assert.equal(d6.total, 5); assert.equal(d7.total, 3)
  assert.equal(d6.feitas + d7.feitas, 0)
  for (const t of [d6, d7]) for (const e of t.etapas) assert.match(e.duracao, /^\d+ min$/)
  assert.equal(d6.duracaoTotal, 320); assert.equal(d7.duracaoTotal, 310)
})
ok('prova teórica: 19 questões, 4 opções distintas, resposta válida e em todas as posições', () => {
  const pv = ATIVIDADES['d6-prova-teorica']
  assert.equal(pv.tipo, 'prova'); assert.equal(pv.questoes.length, 19)
  for (const q of pv.questoes) { assert.equal(q.opcoes.length, 4, q.p); assert.equal(new Set(q.opcoes).size, 4, q.p); assert.ok(q.certa >= 0 && q.certa < 4) }
  assert.deepEqual([...new Set(pv.questoes.map((q) => q.certa))].sort(), [0, 1, 2, 3])
  assert.ok(pv.instrucoes.length >= 3 && pv.referenciaDemo > 0)
  // nas questões “INCORRETA”, a resposta certa é a afirmação falsa do arquivo
  const op = (i) => pv.questoes[i].opcoes[pv.questoes[i].certa]
  assert.match(op(9), /60 dias/); assert.match(op(13), /9 anos/); assert.match(op(16), /CPF/); assert.match(op(17), /dinheiro/)
})
ok('quiz da Carteira e do BPC: 10 perguntas, 3 opções, resposta válida e posições variadas', () => {
  quizValido('d3-quiz-carteira-bpc', 10)
  const q = ATIVIDADES['d3-quiz-carteira-bpc']
  assert.ok(!q.perguntas.some((x) => /379,50|1\.518/.test(JSON.stringify(x))), 'valores de salário mínimo desatualizados no quiz')
})
ok('quizzes do 4º ao 7º dia: cesta (8), administração (10), calendário (10) e revisão (19)', () => {
  quizValido('d4-quiz-cesta', 8)
  quizValido('d4-quiz-administracao', 10)
  quizValido('d5-quiz-calendario', 10)
  quizValido('d7-quiz-revisao', 19)
  // as respostas da cesta batem com a conta da dinâmica (valores de 2026)
  const esperado = ['R$ 1.889,00', 'R$ 984,00', 'R$ 922,00', 'R$ 1.725,00', 'R$ 980,00', 'R$ 922,00', 'R$ 749,00', 'R$ 691,00']
  assert.deepEqual(ATIVIDADES['d4-quiz-cesta'].perguntas.map((x) => x.opcoes[x.certa]), esperado)
})
ok('jogos: pares com permutação válida; categorias cobrem todas as unidades e canais', () => {
  const j = ATIVIDADES['d2-jogo-conceitos']
  assert.equal(j.pares.length, 6); assert.deepEqual([...j.ordemAcoes].sort(), j.pares.map((_, i) => i))
  const e = ATIVIDADES['d2-jogo-equipamentos']
  assert.equal(e.modo, 'categorias'); assert.equal(e.itens.length, 11)
  assert.deepEqual([...new Set(e.itens.map((x) => x.categoria))].sort(), [0, 1, 2, 3, 4])
  assert.equal(new Set(e.itens.map((x) => x.x)).size, 11)
  const g = ATIVIDADES['d4-jogo-canais-gas']
  assert.equal(g.modo, 'categorias'); assert.equal(g.categorias.length, 3); assert.equal(g.itens.length, 10)
  assert.deepEqual([...new Set(g.itens.map((x) => x.categoria))].sort(), [0, 1, 2])
  for (const x of g.itens) assert.ok(x.explicacao, x.x)
  // 1º dia: manifestações (3 destinos) e perfil do operador (fortalece ou atrapalha)
  for (const [id, cats, qtd] of [['d1-jogo-manifestacoes', 3, 10], ['d1-jogo-perfil', 2, 12]]) {
    const d = ATIVIDADES[id]
    assert.equal(d.modo, 'categorias', id); assert.equal(d.categorias.length, cats, id); assert.equal(d.itens.length, qtd, id)
    assert.deepEqual([...new Set(d.itens.map((x) => x.categoria))].sort(), [...Array(cats).keys()], id)
    assert.equal(new Set(d.itens.map((x) => x.x)).size, qtd, id)
    for (const x of d.itens) assert.ok(x.explicacao, x.x)
  }
  assert.ok(ATIVIDADES['d1-jogo-manifestacoes'].itens.filter((x) => x.categoria === 2).every((x) => /Ouvidoria|manifestação/.test(x.explicacao)))
  const f = ATIVIDADES['d5-jogo-efeitos']
  assert.equal(f.pares.length, 4); assert.deepEqual([...f.ordemAcoes].sort(), f.pares.map((_, i) => i))
  assert.notDeepEqual(f.ordemAcoes, f.pares.map((_, i) => i), 'ações na mesma ordem das etapas')
})
ok('práticas (roteiro, consulta, empatia e prova prática): item certo e errado, uma única mensagem certa', () => {
  for (const id of ['d2-pratica-roteiro', 'd5-pratica-consulta', 'd6-pratica-empatia', 'd7-prova-pratica']) {
    const p = ATIVIDADES[id]
    assert.ok(p.itens.some((x) => x.certo) && p.itens.some((x) => !x.certo), id)
    assert.equal(p.mensagens.filter((m) => m.certa).length, 1, id)
  }
  // a prova prática treina com os mesmos 15 requisitos da ficha
  const ficha = INTERNO.conteudos.find((c) => c.id === 'd7-ficha-prova-pratica').recurso.paginas[0].blocos[0].x
  assert.equal(ficha.length, 15)
  assert.deepEqual(ATIVIDADES['d7-prova-pratica'].itens.map((x) => x.x).sort(), [...ficha].sort())
})
ok('vídeos externos: arquivo, link e onde assistir; aparecem na lista de vídeos', () => {
  const v = INTERNO.conteudos.filter((c) => c.recurso.tipo === 'video')
  assert.equal(v.length, 14)
  assert.ok(CONTEUDOS.filter((c) => c.categoria === 'videos').length >= 14)
  for (const c of v) { assert.ok(c.recurso.externo.url && c.recurso.externo.arquivo.endsWith('.mp4') && c.recurso.externo.onde) }
})
ok('slides sem títulos repetidos dentro da mesma apresentação', () => {
  for (const c of INTERNO.conteudos.filter((x) => x.recurso.tipo === 'apresentacao')) {
    const t = c.recurso.slides.map((s) => s.titulo)
    assert.equal(new Set(t).size, t.length, c.id)
  }
})
ok('busca encontra o material real (com e sem acento)', () => {
  assert.ok(filtrarConteudos(CONTEUDOS, 'carteira da pessoa idosa', FILTROS_VAZIOS).some((c) => c.id === 'd3-carteira'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'cadunico', FILTROS_VAZIOS).some((c) => c.id === 'd3-cadunico'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'xcally', FILTROS_VAZIOS).some((c) => c.id === 'd2-sistemas'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'BPC', FILTROS_VAZIOS).length >= 3)
  assert.ok(filtrarConteudos(CONTEUDOS, 'gas do povo', FILTROS_VAZIOS).some((c) => c.id === 'd4-gas-do-povo'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'sibec', FILTROS_VAZIOS).some((c) => c.id === 'd5-sibec'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'ouvidoria', FILTROS_VAZIOS).some((c) => c.id === 'd1-ouvidoria'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'interseccionalidade', FILTROS_VAZIOS).some((c) => c.id === 'd1-eixos'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'contrato de convivencia', FILTROS_VAZIOS).some((c) => c.id === 'd1-contrato'))
  assert.ok(filtrarConteudos(CONTEUDOS, 'condicionalidades', FILTROS_VAZIOS).some((c) => c.id === 'd5-condicionalidades'))
})
ok('nenhum CPF, NIS ou código familiar com cara de real no conteúdo interno', () => {
  const txt = JSON.stringify(INTERNO.conteudos) + JSON.stringify(INTERNO.atividades) + JSON.stringify(INTERNO.faqs)
  assert.ok(!/\d{3}\.\d{3}\.\d{3}-\d{2}/.test(txt), 'CPF formatado')
  assert.ok(!/(?<![\d%])\d{11}(?!\d)/.test(txt.replace(/https?:[^"\s]+/g, '')), 'sequência de 11 dígitos')
})
console.log(`\n${n} verificações internas passaram.`)

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { CONFIG, CONTEUDOS, DESTAQUES, MURAL, PROGRESSO_INICIAL, TRILHAS } from './dados.js'
import { CHAVES, FILTROS_VAZIOS, aplicarEdicoes, apagar, estadoTrilha, gravar, gravarOk, gravarSessao, isoLocal, ler, lerSessao, perfilDoEmail } from './logica.js'
import { CONTEUDO_MODELO, conteudoDaApresentacao } from './apresentacoes.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const PREFS_PADRAO = { legendas: true, velocidade: 1, acenoPausado: false }

export function ProvedorApp({ children }) {
  const [sessao, setSessao] = useState(lerSessao)
  const [progresso, setProgresso] = useState(() => ({ ...PROGRESSO_INICIAL, ...ler(CHAVES.progresso, {}) }))
  const [edicoes, setEdicoes] = useState(() => ler(CHAVES.catalogo, { conteudos: {}, novidade: null }))
  const [prefs, setPrefs] = useState(() => ({ ...PREFS_PADRAO, ...ler(CHAVES.prefs, {}) }))
  const [mural, setMural] = useState(MURAL.postIts)
  const [apresentacoes, setApresentacoes] = useState(() => ler(CHAVES.apresentacoes, []))
  // Estado de navegação: só na memória da sessão.
  const [biblioteca, setBiblioteca] = useState({ consulta: '', filtros: FILTROS_VAZIOS })
  const [buscaFaq, setBuscaFaq] = useState('')
  const [filtroVideos, setFiltroVideos] = useState('todos')
  const [origem, setOrigem] = useState(null)
  const [etapaSelecionada, setEtapaSelecionada] = useState({})
  const [aviso, setAviso] = useState('')
  const contadorAviso = useRef(0)

  const anunciar = useCallback((msg) => {
    contadorAviso.current += 1
    // Alterna um caractere invisível para que leitores de tela repitam mensagens iguais.
    setAviso(msg + (contadorAviso.current % 2 ? '' : '​'))
  }, [])

  const atualizarProgresso = (fn) => setProgresso((p) => { const n = fn(p); gravar(CHAVES.progresso, n); return n })
  const atualizarEdicoes = (fn) => setEdicoes((e) => { const n = fn(e); gravar(CHAVES.catalogo, n); return n })

  // O modelo de apresentação e as apresentações criadas entram na Biblioteca como materiais.
  const conteudos = useMemo(() => [
    ...aplicarEdicoes(CONTEUDOS, edicoes), CONTEUDO_MODELO, ...apresentacoes.map(conteudoDaApresentacao),
  ], [edicoes, apresentacoes])
  const porId = useMemo(() => Object.fromEntries(conteudos.map((c) => [c.id, c])), [conteudos])
  const trilhas = useMemo(() => TRILHAS.map((t) => estadoTrilha(t, progresso.concluidas)), [progresso.concluidas])
  const destaques = useMemo(() => ({ ...DESTAQUES, novidade: edicoes.novidade ?? DESTAQUES.novidade }), [edicoes.novidade])

  const usuario = useMemo(() => {
    if (!sessao) return null
    // A sessão da antiga conta de demonstração continua válida com o novo nome.
    const email = sessao.email === 'lia.moraes@centralit.com.br' ? CONFIG.perfilDemo.email : sessao.email
    return perfilDoEmail(email, CONFIG.perfilDemo)
  }, [sessao])

  const valor = {
    sessao, usuario,
    entrar: (email, manter) => { const n = { email: email.trim().toLowerCase() }; gravarSessao(n, manter); setSessao(n) },
    sair: () => { gravarSessao(null); setSessao(null); setMural(MURAL.postIts); setOrigem(null); window.history.replaceState(null, '', '#inicio') },
    conteudos, porId, trilhas, destaques, progresso, prefs, edicoes,
    mural,
    publicarNoMural: (campos) => setMural((posts) => [
      { ...campos, id: `post-${posts.length + 1}`, autor: usuario.nome, comentarios: [] }, ...posts,
    ]),
    comentarNoMural: (id, texto) => setMural((posts) => posts.map((post) => post.id === id ? {
      ...post, comentarios: [...post.comentarios, { id: post.comentarios.length + 1, autor: usuario.nome, texto }],
    } : post)),
    biblioteca, setBiblioteca, buscaFaq, setBuscaFaq, filtroVideos, setFiltroVideos, origem, setOrigem, aviso, anunciar,
    trilhaDoConteudo: (id) => {
      for (const t of trilhas) {
        const e = t.etapas.find((x) => x.conteudoId === id || x.complementos?.includes(id))
        if (e) return { trilha: t, etapa: e }
      }
      return null
    },
    selecaoDaTrilha: (t) => etapaSelecionada[t.id] ?? (t.atual ?? t.etapas[t.etapas.length - 1]).id,
    selecionarEtapa: (trilhaId, etapaId) => setEtapaSelecionada((s) => ({ ...s, [trilhaId]: etapaId })),
    concluirEtapa: (trilhaId, etapaId) => {
      atualizarProgresso((p) => ({ ...p, concluidas: [...new Set([...p.concluidas, etapaId])] }))
      const t = TRILHAS.find((x) => x.id === trilhaId)
      const est = estadoTrilha(t, [...progresso.concluidas, etapaId])
      anunciar(`Etapa concluída. ${est.feitas} de ${est.total} etapas concluídas.` +
        (est.atual ? ` Etapa atual: ${est.atual.titulo}.` : ' Trilha concluída.'))
    },
    marcarVisto: (id, visto) => atualizarProgresso((p) => ({
      ...p, vistos: visto ? [...new Set([...p.vistos, id])] : p.vistos.filter((x) => x !== id),
    })),
    definirPref: (k, v) => setPrefs((p) => { const n = { ...p, [k]: v }; gravar(CHAVES.prefs, n); return n }),
    editarConteudo: (id, campos) => atualizarEdicoes((e) => ({
      ...e, conteudos: { ...e.conteudos, [id]: { ...(e.conteudos[id] ?? {}), ...campos, atualizadoEm: campos.atualizadoEm ?? isoLocal() } },
    })),
    desfazerConteudo: (id) => atualizarEdicoes((e) => {
      const { [id]: _removido, ...resto } = e.conteudos
      return { ...e, conteudos: resto }
    }),
    apresentacoes,
    // Devolve false quando o navegador não tem espaço (o estado não muda nesse caso).
    salvarApresentacao: (a) => {
      const salva = { ...a, autor: a.autor ?? usuario?.nome, atualizadoEm: isoLocal() }
      const lista = apresentacoes.some((x) => x.id === a.id)
        ? apresentacoes.map((x) => (x.id === a.id ? salva : x))
        : [salva, ...apresentacoes]
      if (!gravarOk(CHAVES.apresentacoes, lista)) return false
      setApresentacoes(lista)
      return true
    },
    excluirApresentacao: (id) => {
      const lista = apresentacoes.filter((x) => x.id !== id)
      gravar(CHAVES.apresentacoes, lista)
      setApresentacoes(lista)
    },
    definirNovidade: (novidade) => atualizarEdicoes((e) => ({ ...e, novidade })),
    reiniciar: () => {
      // As apresentações criadas ficam: são trabalho da pessoa, não estado da demonstração.
      [CHAVES.progresso, CHAVES.catalogo, CHAVES.prefs].forEach(apagar)
      setProgresso({ ...PROGRESSO_INICIAL })
      setEdicoes({ conteudos: {}, novidade: null })
      setPrefs(PREFS_PADRAO)
      setMural(MURAL.postIts)
      setBiblioteca({ consulta: '', filtros: FILTROS_VAZIOS })
      setBuscaFaq('')
      setFiltroVideos('todos')
      setEtapaSelecionada({})
      setOrigem(null)
      anunciar('Demonstração reiniciada. As trilhas voltaram para o início.')
    },
  }
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

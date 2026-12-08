import { useEffect, useRef, useState } from 'react'
import Icone from './componentes/Icone.jsx'
import { Assinatura } from './componentes/Marca.jsx'
import { Dialogo, IconeFormato, ir } from './componentes/Comuns.jsx'
import { CONFIG } from './dados.js'
import { useApp } from './estado.jsx'
import { TOPICOS, topicoDaRota } from './topicos.js'
import { FILTROS_VAZIOS, filtrarConteudos } from './logica.js'
import Inicio from './telas/Inicio.jsx'
import { MinhasTrilhas, NaoEncontrada, Trilha } from './telas/Trilhas.jsx'
import Biblioteca from './telas/Biblioteca.jsx'
import Conteudo from './telas/Conteudo.jsx'
import Videos from './telas/Videos.jsx'
import Pratica from './telas/Pratica.jsx'
import Interacao from './telas/Interacao.jsx'
import Pausa from './telas/Pausa.jsx'
import Catalogo from './telas/Catalogo.jsx'

const TELAS_SIMPLES = ['inicio', 'trilhas', 'biblioteca', 'videos', 'pratica', 'provas', 'interacao', 'pausa', 'catalogo']
const SECOES_INTERACAO = ['faq', 'calendario', 'aniversariantes', 'reacao', 'sugestoes']

function analisar(hash) {
  const h = decodeURIComponent(hash.replace(/^#/, '')) || 'inicio'
  if (TELAS_SIMPLES.includes(h)) return { tela: h, hash: h }
  if (SECOES_INTERACAO.includes(h)) return { tela: 'interacao', secao: h, hash: h }
  if (h.startsWith('trilha-')) return { tela: 'trilha', id: h.slice(7), hash: h }
  if (h.startsWith('conteudo-')) return { tela: 'conteudo', id: h.slice(9), hash: h }
  return { tela: '404', hash: h }
}

function caminho(rota, ctx) {
  const itens = [['Início', 'inicio']]
  const topico = TOPICOS.find((t) => t.id === topicoDaRota(rota, ctx.origem))
  if (topico) itens.push([topico.nome, topico.hash])
  if (rota.tela === 'catalogo') itens.push(['Catálogo e destaques'])
  if (rota.tela === 'trilha') { const t = ctx.trilhas.find((x) => x.id === rota.id); if (t) itens.push([t.nome]) }
  if (rota.tela === 'conteudo') {
    if (ctx.origem?.tela === 'trilha') { const t = ctx.trilhas.find((x) => `trilha-${x.id}` === ctx.origem.hash); if (t) itens.push([t.nome, ctx.origem.hash]) }
    if (ctx.porId[rota.id]) itens.push([ctx.porId[rota.id].titulo])
  }
  if (rota.tela === '404') itens.push(['Página não encontrada'])
  return itens
}

// Fecha um menu suspenso com Esc (devolvendo o foco ao botão) ou com clique fora dele.
function useMenu() {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef(null)
  const botao = useRef(null)
  useEffect(() => {
    if (!aberto) return undefined
    const fora = (e) => { if (!caixa.current?.contains(e.target)) setAberto(false) }
    const tecla = (e) => { if (e.key === 'Escape') { setAberto(false); botao.current?.focus() } }
    document.addEventListener('mousedown', fora)
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('mousedown', fora); document.removeEventListener('keydown', tecla) }
  }, [aberto])
  return { aberto, setAberto, caixa, botao }
}

function MenuTopicos({ atual }) {
  const { aberto, setAberto, caixa, botao } = useMenu()
  return (
    <div className="topicos-menu" ref={caixa}>
      <button type="button" className="btn-cab" ref={botao} aria-expanded={aberto} aria-controls="painel-topicos" onClick={() => setAberto(!aberto)}>
        <Icone nome="mais" tamanho={20} /><span className="btn-cab-txt">Tópicos</span>
      </button>
      {aberto && (
        <nav className="painel-topicos" id="painel-topicos" aria-label="Tópicos">
          <a className="painel-topicos-inicio" href="#inicio" onClick={() => setAberto(false)}><Icone nome="inicio" tamanho={18} /> Voltar ao Início</a>
          <ul>
            {TOPICOS.map((t) => (
              <li key={t.id}>
                <a href={`#${t.hash}`} aria-current={atual === t.id ? 'page' : undefined} onClick={() => setAberto(false)}>
                  <span className="tp-icone" aria-hidden="true"><Icone nome={t.icone} tamanho={20} /></span>
                  <span><strong>{t.nome}</strong><small>{t.desc}</small></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

const ehMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

function BuscaGlobal({ aoFechar }) {
  const { conteudos, setBiblioteca, setOrigem } = useApp()
  const [q, setQ] = useState('')
  const lista = useRef(null)
  const res = q.trim() ? filtrarConteudos(conteudos, q, FILTROS_VAZIOS) : []
  const verTodos = () => { setBiblioteca({ consulta: q, filtros: FILTROS_VAZIOS }); aoFechar(false); ir('biblioteca') }
  const abrir = (c) => { setBiblioteca({ consulta: q, filtros: FILTROS_VAZIOS }); setOrigem({ tela: 'biblioteca', hash: 'biblioteca' }); aoFechar(false); ir(`conteudo-${c.id}`) }
  const mover = (e) => {
    const links = [...(lista.current?.querySelectorAll('a') ?? [])]
    const i = links.indexOf(document.activeElement)
    if (e.key === 'ArrowDown') { e.preventDefault(); links[Math.min(links.length - 1, i + 1)]?.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); if (i <= 0) document.getElementById('busca-global')?.focus(); else links[i - 1].focus() }
  }
  return (
    <Dialogo titulo="Buscar no ConectaTreina" aoFechar={() => aoFechar(true)}
      acoes={<>
        <span className="leve">Esc fecha · ↑↓ percorre os resultados</span>
        <button type="button" className="btn btn-sec" onClick={() => aoFechar(true)}>Fechar</button>
      </>}>
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) verTodos() }} onKeyDown={mover}>
        <label htmlFor="busca-global" className="sr-only">Buscar materiais, temas ou palavras</label>
        <div className="campo-busca">
          <Icone nome="busca" />
          <input id="busca-global" data-foco-inicial type="search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar materiais, temas ou palavras…" autoComplete="off" aria-describedby="busca-global-status" />
        </div>
        <p id="busca-global-status" className="leve busca-status" aria-live="polite">
          {q.trim() ? `${res.length} ${res.length === 1 ? 'resultado' : 'resultados'}` : 'Experimente:'}
        </p>
        {!q.trim() && (
          <div className="sugestoes-busca">
            {['chamado', 'versão vigente', 'turno', 'encerramento'].map((s) => <button key={s} type="button" className="chip" onClick={() => setQ(s)}>{s}</button>)}
          </div>
        )}
        {q.trim() && (res.length ? (
          <ul className="busca-res" ref={lista}>
            {res.slice(0, 6).map((c) => (
              <li key={c.id}>
                <a href={`#conteudo-${c.id}`} onClick={(e) => { e.preventDefault(); abrir(c) }}>
                  <IconeFormato formato={c.formato} categoria={c.categoria} />
                  <span><strong>{c.titulo}</strong><small>{c.formato} · {c.tema} · v{c.versao}</small></span>
                </a>
              </li>
            ))}
            <li><a href="#biblioteca" className="busca-todos" onClick={(e) => { e.preventDefault(); verTodos() }}>
              Ver {res.length > 6 ? `todos os ${res.length} resultados` : 'na Biblioteca, com filtros'} <Icone nome="direita" /></a></li>
          </ul>
        ) : (
          <div className="vazio vazio-mini">
            <p>Nenhum material para “{q}”.</p>
            <button type="button" className="btn btn-sec" onClick={() => setQ('')}>Limpar busca</button>
          </div>
        ))}
      </form>
    </Dialogo>
  )
}

function MenuPerfil({ aoReiniciar }) {
  const { aberto, setAberto, caixa, botao } = useMenu()
  const p = CONFIG.perfilDemo
  return (
    <div className="perfil" ref={caixa}>
      <button type="button" className="perfil-botao" ref={botao} aria-expanded={aberto} aria-controls="menu-perfil" onClick={() => setAberto(!aberto)}>
        <span className="avatar" aria-hidden="true">{p.iniciais}</span>
        <span className="perfil-txt"><strong>{p.nome}</strong><small>Perfil de demonstração</small></span>
        <Icone nome="baixo" tamanho={16} />
      </button>
      {aberto && (
        <div className="perfil-menu" id="menu-perfil">
          <p className="perfil-menu-cab"><strong>{p.nome}</strong><span>{p.papel} · {p.celula}</span></p>
          <a href="#trilhas" onClick={() => setAberto(false)}><Icone nome="trilhas" /> Minhas trilhas</a>
          <a href="#pausa" onClick={() => setAberto(false)}><Icone nome="pausa" /> Pausa para Cuidar</a>
          <a href="#catalogo" onClick={() => setAberto(false)}><Icone nome="equipe" /> Catálogo e destaques <small>Equipe de Treinamento</small></a>
          <button type="button" onClick={() => { setAberto(false); aoReiniciar() }}><Icone nome="reiniciar" /> Reiniciar demonstração</button>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const ctx = useApp()
  const { origem, setOrigem, aviso, reiniciar } = ctx
  const [rota, setRota] = useState(() => analisar(window.location.hash))
  const [busca, setBusca] = useState(false)
  const [confirmarReinicio, setConfirmarReinicio] = useState(false)
  const [toast, setToast] = useState('')
  const primeira = useRef(true)
  const botaoBusca = useRef(null)

  useEffect(() => {
    const aoMudar = () => {
      const r = analisar(window.location.hash)
      setRota(r)
      if (r.tela !== 'conteudo' && r.tela !== '404') setOrigem({ tela: r.tela, hash: r.hash })
    }
    aoMudar()
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [setOrigem])

  // Foco e rolagem a cada troca de tela.
  useEffect(() => {
    if (primeira.current) { primeira.current = false; if (!rota.secao) return }
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (rota.secao) {
      const el = document.getElementById(rota.secao)
      if (el) {
        el.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' })
        const h = el.querySelector('h2')
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }) }
      }
      return
    }
    window.scrollTo(0, 0)
    document.getElementById('titulo-pagina')?.focus({ preventScroll: true })
  }, [rota.hash])

  // Ctrl+K / ⌘K abre a busca de qualquer tela.
  useEffect(() => {
    const tecla = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setBusca(true) }
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [])

  useEffect(() => {
    if (!aviso) return undefined
    setToast(aviso)
    const id = setTimeout(() => setToast(''), 4200)
    return () => clearTimeout(id)
  }, [aviso])

  const atual = topicoDaRota(rota, origem)
  const itensCaminho = caminho(rota, ctx)
  const abrirReinicio = () => setConfirmarReinicio(true)

  let tela
  switch (rota.tela) {
    case 'inicio': tela = <Inicio />; break
    case 'trilhas': tela = <MinhasTrilhas />; break
    case 'trilha': tela = <Trilha id={rota.id} />; break
    case 'biblioteca': tela = <Biblioteca />; break
    case 'conteudo': tela = <Conteudo key={rota.id} id={rota.id} />; break
    case 'videos': tela = <Videos />; break
    case 'pratica': case 'provas': tela = <Pratica aba={rota.tela} />; break
    case 'interacao': tela = <Interacao />; break
    case 'pausa': tela = <Pausa />; break
    case 'catalogo': tela = <Catalogo aoReiniciar={abrirReinicio} />; break
    default: tela = <NaoEncontrada />
  }

  return (
    <div className="app">
      <a className="pular" href="#conteudo-principal" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo-principal').focus() }}>Ir para o conteúdo</a>
      <header className="cabecalho">
        <div className="cabecalho-int">
          <a className="cab-marca" href="#inicio" aria-label={`${CONFIG.produto}, ${CONFIG.subtitulo}: ir para o Início`}>
            <Assinatura tamanho={34} />
          </a>
          <div className="cab-acoes">
            <button type="button" className="topo-busca" ref={botaoBusca} onClick={() => setBusca(true)} aria-keyshortcuts="Control+K Meta+K" aria-label="Buscar materiais, temas ou palavras">
              <Icone nome="busca" /><span className="topo-busca-txt">Buscar materiais, temas ou palavras…</span>
              <kbd>{ehMac ? '⌘K' : 'Ctrl K'}</kbd>
            </button>
            <MenuTopicos atual={atual} />
            <MenuPerfil aoReiniciar={abrirReinicio} />
          </div>
        </div>
      </header>

      <main id="conteudo-principal" tabIndex={-1} className={`principal tela-${rota.tela}`}>
        {rota.tela !== 'inicio' && (
          <nav className="caminho" aria-label="Caminho da página">
            <ol>
              {itensCaminho.map(([t, h], i) => (
                <li key={t + i}>
                  {h && i < itensCaminho.length - 1 ? <a href={`#${h}`}>{t}</a> : <span aria-current={i === itensCaminho.length - 1 ? 'page' : undefined}>{t}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {tela}
      </main>

      <div className="sr-only" aria-live="polite" role="status">{aviso}</div>
      {toast && <div className="toast" aria-hidden="true"><Icone nome="check" /> {toast}</div>}

      {busca && <BuscaGlobal aoFechar={() => setBusca(false)} />}
      {confirmarReinicio && (
        <Dialogo titulo="Reiniciar demonstração?" aoFechar={() => setConfirmarReinicio(false)}
          acoes={<>
            <button type="button" className="btn btn-sec" onClick={() => setConfirmarReinicio(false)}>Cancelar</button>
            <button type="button" className="btn btn-pri" data-foco-inicial onClick={() => { reiniciar(); setConfirmarReinicio(false); ir('inicio') }}>Reiniciar</button>
          </>}>
          <p>O progresso fictício volta ao início da demonstração (nenhuma etapa concluída), as alterações do catálogo são desfeitas e as preferências voltam ao padrão.</p>
        </Dialogo>
      )}
    </div>
  )
}

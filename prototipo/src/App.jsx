import { useEffect, useRef, useState } from 'react'
import Icone, { IconeTopico } from './componentes/Icone.jsx'
import { Assinatura } from './componentes/Marca.jsx'
import { Dialogo, IconeFormato, ir } from './componentes/Comuns.jsx'
import { GuiaLia } from './componentes/Lia.jsx'
import { TopicosRelacionados } from './componentes/Topicos.jsx'
import { CONFIG, FAQS } from './dados.js'
import { useApp } from './estado.jsx'
import { TOPICOS, TOPICOS_POR_ID, topicoDaRota } from './topicos.js'
import { FILTROS_VAZIOS, filtrarConteudos, formatarData } from './logica.js'
import Inicio from './telas/Inicio.jsx'
import { MinhasTrilhas, NaoEncontrada, Trilha } from './telas/Trilhas.jsx'
import Biblioteca from './telas/Biblioteca.jsx'
import Conteudo from './telas/Conteudo.jsx'
import Videos from './telas/Videos.jsx'
import Pratica from './telas/Pratica.jsx'
import Interacao from './telas/Interacao.jsx'
import Faq from './telas/Faq.jsx'
import Pausa from './telas/Pausa.jsx'
import Catalogo from './telas/Catalogo.jsx'
import { EditorApresentacao, ListaApresentacoes } from './telas/Apresentacoes.jsx'
import Login from './telas/Login.jsx'

const TELAS_SIMPLES = ['inicio', ...TOPICOS.map((topico) => topico.id), 'catalogo', 'apresentacoes']
const SECOES_INTERACAO = ['mural', 'calendario', 'aniversariantes', 'reacao', 'sugestoes']

function analisar(hash) {
  const h = decodeURIComponent(hash.replace(/^#/, '')) || 'inicio'
  if (TELAS_SIMPLES.includes(h)) return { tela: h, hash: h }
  if (SECOES_INTERACAO.includes(h)) return { tela: 'interacao', secao: h, hash: h }
  if (h.startsWith('trilha-')) return { tela: 'trilha', id: h.slice(7), hash: h }
  if (h.startsWith('conteudo-')) return { tela: 'conteudo', id: h.slice(9), hash: h }
  if (h.startsWith('apresentacao-')) return { tela: 'apresentacao', id: h.slice(13), hash: h }
  return { tela: '404', hash: h }
}

function caminho(rota, ctx) {
  const itens = [['Início', 'inicio']]
  const topico = TOPICOS.find((t) => t.id === topicoDaRota(rota, ctx.origem))
  if (topico) itens.push([topico.nome, topico.hash])
  if (rota.tela === 'catalogo') itens.push(['Catálogo e destaques'])
  if (rota.tela === 'apresentacoes') itens.push(['Apresentações'])
  if (rota.tela === 'apresentacao') itens.push(['Apresentações', 'apresentacoes'], [rota.id === 'nova' ? 'Nova apresentação' : 'Editar apresentação'])
  if (rota.tela === 'trilha') { const t = ctx.trilhas.find((x) => x.id === rota.id); if (t) itens.push([t.nome]) }
  if (rota.tela === 'conteudo') {
    if (['apresentacoes', 'apresentacao'].includes(ctx.origem?.tela)) itens.push(['Apresentações', 'apresentacoes'])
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
  // Setas, Home e End percorrem os itens do painel aberto.
  const navegar = (e) => {
    const itens = [...(caixa.current?.querySelectorAll('[data-item]') ?? [])]
    if (!itens.length) return
    const i = itens.indexOf(document.activeElement)
    const alvo = { ArrowDown: i + 1, ArrowUp: i < 0 ? itens.length - 1 : i - 1, Home: 0, End: itens.length - 1 }[e.key]
    if (alvo === undefined) return
    e.preventDefault()
    itens[(alvo + itens.length) % itens.length].focus()
  }
  const alternar = (e) => {
    const abrir = !aberto
    setAberto(abrir)
    // Pelo teclado, o foco já entra no primeiro item.
    if (abrir && e.detail === 0) requestAnimationFrame(() => caixa.current?.querySelector('[data-item]')?.focus())
  }
  return { aberto, setAberto, caixa, botao, navegar, alternar }
}

function MenuTopicos({ atual }) {
  const { aberto, setAberto, caixa, botao, navegar, alternar } = useMenu()
  return (
    <div className="topicos-menu" ref={caixa} onKeyDown={aberto ? navegar : undefined}>
      <button type="button" className="btn-cab" ref={botao} aria-label="Tópicos" aria-expanded={aberto} aria-controls="painel-topicos" onClick={alternar}>
        <Icone nome="mais" tamanho={20} /><span className="btn-cab-txt">Tópicos</span>
        <Icone nome="baixo" tamanho={16} className="btn-cab-seta" />
      </button>
      {aberto && (
        <nav className="painel-topicos" id="painel-topicos" aria-label="Tópicos">
          <div className="painel-topicos-cab">
            <p><strong>Tópicos</strong><span>Tudo o que o ConectaTreina oferece</span></p>
            <a data-item className="painel-topicos-inicio" href="#inicio" onClick={() => setAberto(false)}><Icone nome="inicio" tamanho={16} /> Início</a>
          </div>
          <ul>
            {TOPICOS.map((t) => (
              <li key={t.id}>
                <a data-item data-tom={t.tom} href={`#${t.hash}`} aria-current={atual === t.id ? 'page' : undefined} onClick={() => setAberto(false)}>
                  <IconeTopico topico={t} tamanho={20} />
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

function MenuNovidades() {
  const { aberto, setAberto, caixa, botao, navegar, alternar } = useMenu()
  const { destaques, porId } = useApp()
  const [lidas, setLidas] = useState(false)
  const nov = destaques.novidade
  const itens = [
    { c: porId[nov.conteudoId], rotulo: nov.rotulo, texto: nov.texto },
    ...destaques.filaEditorial.map((id) => ({ c: porId[id] })),
  ]
  const faq = FAQS.find((f) => f.id === destaques.duvida.faqId)
  const cInt = porId[destaques.interativo.conteudoId]
  const fechar = () => setAberto(false)
  return (
    <div className="novidades-menu" ref={caixa} onKeyDown={aberto ? navegar : undefined}>
      <button type="button" className="btn-cab btn-cab-icone" ref={botao} aria-expanded={aberto} aria-controls="painel-novidades"
        aria-label={lidas ? 'Novidades' : `Novidades: ${itens.length} itens novos`} onClick={(e) => { alternar(e); setLidas(true) }}>
        <Icone nome="sino" tamanho={20} />
        {!lidas && <span className="ponto-novo" aria-hidden="true">{itens.length}</span>}
      </button>
      {aberto && (
        <div className="painel-novidades" id="painel-novidades" role="region" aria-label="Novidades e destaques">
          <p className="painel-cab"><strong>Novidades e destaques</strong><span>Atualizado pela Equipe de Treinamento</span></p>
          <ul>
            {itens.map(({ c, rotulo, texto }) => (
              <li key={c.id}>
                <a data-item href={`#conteudo-${c.id}`} onClick={fechar}>
                  <IconeFormato formato={c.formato} categoria={c.categoria} />
                  <span>
                    {rotulo && <span className="selo selo-destaque">{rotulo}</span>}
                    <strong>{c.titulo}</strong>
                    <small>{texto ?? `${c.formato} · versão ${c.versao} · ${formatarData(c.atualizadoEm)}`}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="painel-novidades-pe">
            <a data-item href="#faq" onClick={fechar}><Icone nome="faq" tamanho={18} /><span><small>Dúvida em destaque</small>{faq.pergunta}</span></a>
            <a data-item href="#reacao" onClick={fechar}><Icone nome="estrela" tamanho={18} /><span><small>Sua opinião</small>Avaliar “{cInt.titulo}”</span></a>
          </div>
        </div>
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

function MenuPerfil({ aoReiniciar, aoAbrirGuia }) {
  const { aberto, setAberto, caixa, botao, navegar, alternar } = useMenu()
  const { usuario: p, sair } = useApp()
  return (
    <div className="perfil" ref={caixa} onKeyDown={aberto ? navegar : undefined}>
      <button type="button" className="perfil-botao" ref={botao} aria-label={`Menu do perfil de ${p.nome}`} aria-expanded={aberto} aria-controls="menu-perfil" onClick={alternar}>
        <span className="avatar" aria-hidden="true">{p.iniciais}</span>
        <span className="perfil-txt"><strong>{p.nome}</strong><small>{p.celula}</small></span>
        <Icone nome="baixo" tamanho={16} className="btn-cab-seta" />
      </button>
      {aberto && (
        <div className="perfil-menu" id="menu-perfil">
          <div className="perfil-menu-cab">
            <span className="avatar avatar-g" aria-hidden="true">{p.iniciais}</span>
            <p><strong>{p.nome}</strong><span>{p.email}</span><span>{p.papel} · {p.celula}</span></p>
          </div>
          <a data-item href="#trilhas" onClick={() => setAberto(false)}><Icone nome="trilhas" /> Minhas trilhas</a>
          <a data-item href="#pausa" onClick={() => setAberto(false)}><Icone nome="pausa" /> Pausa para Cuidar</a>
          <button data-item type="button" aria-haspopup="dialog" onClick={() => {
            setAberto(false)
            botao.current?.focus()
            aoAbrirGuia()
          }}><Icone nome="faq" /> Guia da Lia</button>
          <a data-item href="#catalogo" onClick={() => setAberto(false)}><Icone nome="equipe" /> Catálogo e destaques <small>Equipe de Treinamento</small></a>
          <a data-item href="#apresentacoes" onClick={() => setAberto(false)}><Icone nome="apresentacao" /> Apresentações <small>Modelo padrão</small></a>
          <button data-item type="button" onClick={() => { setAberto(false); aoReiniciar() }}><Icone nome="reiniciar" /> Reiniciar demonstração</button>
          <hr />
          <button data-item type="button" className="perfil-sair" onClick={() => { setAberto(false); sair() }}><Icone nome="sair" /> Sair</button>
        </div>
      )}
    </div>
  )
}

function Portal() {
  const ctx = useApp()
  const { origem, setOrigem, aviso, reiniciar } = ctx
  const [rota, setRota] = useState(() => analisar(window.location.hash))
  const [painel, setPainel] = useState(null)
  const [topicoExplorado, setTopicoExplorado] = useState('trilhas')
  const [toast, setToast] = useState('')
  const primeira = useRef(true)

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

  // Ao chegar do login, o foco vai para o título da página.
  useEffect(() => {
    if (document.activeElement === document.body) document.getElementById('titulo-pagina')?.focus({ preventScroll: true })
  }, [])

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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPainel('busca') }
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
  const abrirReinicio = () => setPainel('reinicio')
  const abrirGuia = () => setPainel('guia')
  const fecharPainel = () => setPainel(null)

  let tela
  switch (rota.tela) {
    case 'inicio': tela = <Inicio aoAbrirGuia={abrirGuia} topicoSelecionado={topicoExplorado} aoSelecionarTopico={setTopicoExplorado} />; break
    case 'trilhas': tela = <MinhasTrilhas />; break
    case 'trilha': tela = <Trilha id={rota.id} />; break
    case 'biblioteca': tela = <Biblioteca />; break
    case 'conteudo': tela = <Conteudo key={rota.id} id={rota.id} />; break
    case 'videos': tela = <Videos />; break
    case 'pratica': case 'provas': tela = <Pratica aba={rota.tela} />; break
    case 'faq': tela = <Faq />; break
    case 'interacao': tela = <Interacao secao={rota.secao} />; break
    case 'pausa': tela = <Pausa />; break
    case 'catalogo': tela = <Catalogo aoReiniciar={abrirReinicio} />; break
    case 'apresentacoes': tela = <ListaApresentacoes />; break
    case 'apresentacao': tela = <EditorApresentacao key={rota.id} id={rota.id} />; break
    default: tela = <NaoEncontrada />
  }

  return (
    <div className="app" data-topico={atual ?? undefined}>
      <a className="pular" href="#conteudo-principal" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo-principal').focus() }}>Ir para o conteúdo</a>
      <header className="cabecalho">
        <div className="cabecalho-int">
          <a className="cab-marca" href="#inicio" aria-label={`${CONFIG.produto}, ${CONFIG.subtitulo}: ir para o Início`}>
            <Assinatura tamanho={34} />
          </a>
          <div className="cab-acoes">
            <button type="button" className="topo-busca" onClick={() => setPainel('busca')} aria-keyshortcuts="Control+K Meta+K" aria-label="Buscar materiais, temas ou palavras">
              <Icone nome="busca" /><span className="topo-busca-txt">Buscar materiais, temas ou palavras…</span>
              <kbd>{ehMac ? '⌘K' : 'Ctrl K'}</kbd>
            </button>
            <MenuTopicos atual={atual} />
            <MenuNovidades />
            <MenuPerfil aoReiniciar={abrirReinicio} aoAbrirGuia={abrirGuia} />
          </div>
        </div>
      </header>

      <main id="conteudo-principal" tabIndex={-1} className={`principal tela-${rota.tela}`} data-tom={TOPICOS_POR_ID[atual]?.tom}>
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
        <TopicosRelacionados atual={atual} />
      </main>

      <div className="sr-only" aria-live="polite" role="status">{aviso}</div>
      {toast && <div className="toast" aria-hidden="true"><Icone nome="check" /> {toast}</div>}

      {painel === 'busca' && <BuscaGlobal aoFechar={fecharPainel} />}
      {painel === 'guia' && <GuiaLia aoFechar={fecharPainel} aoBuscar={() => setPainel('busca')} />}
      {painel === 'reinicio' && (
        <Dialogo titulo="Reiniciar demonstração?" aoFechar={fecharPainel}
          acoes={<>
            <button type="button" className="btn btn-sec" onClick={fecharPainel}>Cancelar</button>
            <button type="button" className="btn btn-pri" data-foco-inicial onClick={() => { reiniciar(); setTopicoExplorado('trilhas'); fecharPainel(); ir('inicio') }}>Reiniciar</button>
          </>}>
          <p>O progresso fictício volta ao início, as alterações do catálogo são desfeitas, o mural volta aos post-its de exemplo e as preferências voltam ao padrão.</p>
        </Dialogo>
      )}
    </div>
  )
}

// Sem sessão, a primeira tela é o login; depois dele, o portal.
export default function App() {
  const { sessao } = useApp()
  return sessao ? <Portal /> : <Login />
}

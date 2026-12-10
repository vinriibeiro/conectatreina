import { useEffect, useRef, useState } from 'react'
import Icone from './Icone.jsx'
import { Embutido } from './Original.jsx'
import { useApp } from '../estado.jsx'
import { formatarTempo } from '../logica.js'

// Miniaula local: cenas ilustradas com legenda e transcrição sincronizadas.
const C = { v: '#B1232D', g: '#1C7E49', b: '#2A74B4', a: '#F4C442', k: '#232323', c: '#646C74', f: '#F6F7F9', l: '#DCE0E4' }

function Janela({ titulo, children }) {
  return (
    <g>
      <rect x="40" y="34" width="560" height="270" rx="6" fill="#fff" stroke={C.l} />
      <rect x="40" y="34" width="560" height="34" rx="6" fill={C.k} />
      <rect x="40" y="58" width="560" height="10" fill={C.k} />
      <circle cx="60" cy="51" r="4" fill={C.v} /><circle cx="74" cy="51" r="4" fill={C.a} /><circle cx="88" cy="51" r="4" fill={C.g} />
      <text x="108" y="56" fill="#fff" fontSize="14">{titulo}</text>
      {children}
    </g>
  )
}

function Resultado({ y, titulo, destaque, etiqueta }) {
  return (
    <g>
      <rect x="70" y={y} width="500" height="40" rx="4" fill={destaque ? '#EBF3FA' : '#fff'} stroke={destaque ? C.b : C.l} />
      <text x="86" y={y + 25} fontSize="15" fill={C.k}>{titulo}</text>
      {etiqueta && <g><rect x="470" y={y + 10} width="86" height="20" rx="3" fill={etiqueta === 'Vigente' ? C.g : C.c} />
        <text x="513" y={y + 24} fontSize="12" fill="#fff" textAnchor="middle">{etiqueta}</text></g>}
    </g>
  )
}

function Cena({ visual, p }) {
  if (visual === 'busca') {
    const frase = 'não recebo o código'
    const n = Math.min(frase.length, Math.floor(p * 1.6 * frase.length))
    return (
      <Janela titulo="Base de conhecimento">
        <rect x="70" y="90" width="500" height="44" rx="4" fill="#fff" stroke={C.b} strokeWidth="2" />
        <text x="88" y="118" fontSize="17" fill={C.k}>{frase.slice(0, n)}<tspan fill={C.b}>{p < 0.65 ? '|' : ''}</tspan></text>
        {p > 0.6 && <>
          <Resultado y={150} titulo="Acesso ao portal: código por SMS" />
          <Resultado y={198} titulo="Cadastro de telefone do solicitante" />
          <Resultado y={246} titulo="Senha expirada no portal" />
        </>}
      </Janela>
    )
  }
  if (visual === 'filtro') {
    const chips = ['Todas', 'Acesso', 'Cadastro', 'Senha']
    return (
      <Janela titulo="Base de conhecimento › Filtrar">
        {chips.map((t, i) => {
          const sel = t === 'Acesso' && p > 0.3
          return <g key={t}><rect x={70 + i * 112} y="90" width="100" height="32" rx="16" fill={sel ? C.b : '#fff'} stroke={sel ? C.b : C.l} />
            <text x={120 + i * 112} y="111" fontSize="14" textAnchor="middle" fill={sel ? '#fff' : C.k}>{t}</text></g>
        })}
        <Resultado y={146} titulo="Acesso ao portal: código por SMS" destaque={p > 0.5} />
        <Resultado y={194} titulo={p > 0.3 ? 'Acesso: desbloqueio de conta' : 'Cadastro de telefone do solicitante'} />
        <text x="70" y="270" fontSize="14" fill={C.c}>{p > 0.3 ? '2 resultados em Acesso' : '14 resultados'}</text>
      </Janela>
    )
  }
  if (visual === 'artigo') {
    return (
      <Janela titulo="Artigo">
        <g opacity="0.5"><rect x="330" y="92" width="240" height="180" rx="4" fill={C.f} stroke={C.l} />
          <rect x="346" y="106" width="92" height="20" rx="3" fill={C.c} /><text x="392" y="120" fontSize="12" fill="#fff" textAnchor="middle">Substituído</text>
          <text x="346" y="148" fontSize="13" fill={C.k}>Versão 2023</text></g>
        <rect x="70" y="84" width="300" height="200" rx="4" fill="#fff" stroke={p > 0.4 ? C.g : C.l} strokeWidth={p > 0.4 ? 2 : 1} />
        <rect x="88" y="100" width="74" height="22" rx="3" fill={C.g} /><text x="125" y="115" fontSize="12" fill="#fff" textAnchor="middle">Vigente</text>
        <text x="88" y="150" fontSize="16" fill={C.k} fontWeight="600">Acesso ao portal:</text>
        <text x="88" y="172" fontSize="16" fill={C.k} fontWeight="600">código por SMS</text>
        <text x="88" y="200" fontSize="13" fill={C.c}>Revisado em 01/12/2026</text>
        {[220, 238, 256].map((y, i) => <rect key={y} x="88" y={y} width={[250, 220, 180][i]} height="7" rx="3" fill={C.l} />)}
      </Janela>
    )
  }
  if (visual === 'registro') {
    const txt = 'Acesso ao portal (vigente)'
    const n = Math.min(txt.length, Math.floor(p * 1.5 * txt.length))
    return (
      <Janela titulo="Chamado 2026-118204">
        {[['Relato', 'Não recebe o código por SMS'], ['Testes', 'Reenvio pelo portal, sem sucesso']].map(([k, v], i) => (
          <g key={k}><text x="70" y={104 + i * 58} fontSize="13" fill={C.c}>{k}</text>
            <rect x="70" y={112 + i * 58} width="500" height="32" rx="4" fill={C.f} stroke={C.l} />
            <text x="84" y={133 + i * 58} fontSize="15" fill={C.k}>{v}</text></g>
        ))}
        <text x="70" y="220" fontSize="13" fill={C.c}>Artigo consultado</text>
        <rect x="70" y="228" width="500" height="34" rx="4" fill="#fff" stroke={C.b} strokeWidth="2" />
        <text x="84" y="250" fontSize="15" fill={C.k}>{txt.slice(0, n)}</text>
      </Janela>
    )
  }
  return (
    <g>
      <rect x="0" y="0" width="640" height="360" fill={C.f} />
      <g transform="translate(276 84) scale(2.2)">
        <rect width="40" height="40" rx="10" fill={C.v} />
        <path d="M26.4 13.6A9 9 0 1 0 26.4 26.4" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="28.2" cy="20" r="2.7" fill="#fff" />
      </g>
      <text x="320" y="212" fontSize="22" textAnchor="middle" fill={C.k} fontWeight="600">Registre e peça apoio</text>
      <text x="320" y="240" fontSize="15" textAnchor="middle" fill={C.c}>Não improvise procedimentos</text>
    </g>
  )
}

// Vídeo original hospedado fora do protótipo (arquivo grande demais para embutir).
// Com o identificador do SharePoint, toca aqui mesmo no player do SharePoint;
// sem ele, mostra onde assistir. Sempre traz o roteiro de apoio e a marcação de visto.
function VideoExterno({ c }) {
  const { progresso, marcarVisto, anunciar } = useApp()
  const x = c.recurso.externo
  const visto = progresso.vistos.includes(c.id)
  return (
    <div className="player-bloco">
      {x.embed ? <Embutido fonte={{ embed: x.embed, link: x.url, arquivo: x.arquivo }} titulo={`Vídeo: ${c.titulo}`} /> : (
      <div className="video-externo">
        <span className="video-externo-icone" aria-hidden="true"><Icone nome="play" tamanho={34} /></span>
        <div>
          <p className="video-externo-arquivo">{x.arquivo}{x.tamanho && <span className="leve"> · {x.tamanho}</span>}</p>
          <p>{x.aviso}</p>
          <a className="btn btn-pri" href={x.url} target="_blank" rel="noopener noreferrer">
            <Icone nome="play" /> {x.rotulo ?? 'Assistir ao vídeo'} <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
      </div>
      )}
      <div className="player-rodape">
        <button type="button" className={`btn ${visto ? 'btn-ok' : 'btn-sec'}`} aria-pressed={visto}
          onClick={() => { marcarVisto(c.id, !visto); anunciar(visto ? 'Marcação de visto removida.' : 'Vídeo marcado como visto.') }}>
          <Icone nome="check" /> {visto ? 'Visto' : 'Marcar como visto'}
        </button>
      </div>
      {c.recurso.apoio?.length > 0 && (
        <section className="transcricao" aria-labelledby={`ap-${c.id}`}>
          <h2 id={`ap-${c.id}`}>Para a conversa depois do vídeo</h2>
          <ul className="video-apoio">{c.recurso.apoio.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      )}
    </div>
  )
}

export default function Player({ c }) {
  if (c.recurso.externo) return <VideoExterno c={c} />
  return <PlayerLocal c={c} />
}

function PlayerLocal({ c }) {
  const { prefs, definirPref, progresso, marcarVisto, anunciar } = useApp()
  const cenas = c.recurso.cenas
  const duracao = cenas[cenas.length - 1].ate
  const [t, setT] = useState(0)
  const [tocando, setTocando] = useState(false)
  const ultimo = useRef(0)
  const visto = progresso.vistos.includes(c.id)

  useEffect(() => {
    if (!tocando) return undefined
    ultimo.current = performance.now()
    const id = setInterval(() => {
      const agora = performance.now()
      const dt = ((agora - ultimo.current) / 1000) * prefs.velocidade
      ultimo.current = agora
      setT((x) => Math.min(duracao, x + dt))
    }, 100)
    return () => clearInterval(id)
  }, [tocando, prefs.velocidade, duracao])
  useEffect(() => { if (t >= duracao && tocando) setTocando(false) }, [t, duracao, tocando])

  const idx = Math.max(0, cenas.findIndex((x) => t < x.ate))
  const cenaIdx = t >= duracao ? cenas.length - 1 : idx
  const cena = cenas[cenaIdx]
  const inicio = cenaIdx === 0 ? 0 : cenas[cenaIdx - 1].ate
  const p = (t - inicio) / (cena.ate - inicio)
  const fim = t >= duracao

  const alternar = () => {
    if (fim) { setT(0); setTocando(true); return }
    setTocando(!tocando)
  }
  const ir = (s) => setT(Math.max(0, Math.min(duracao, s)))

  return (
    <div className="player-bloco">
      <div className="player">
        <div className="palco" onClick={alternar}>
          <svg viewBox="0 0 640 360" role="img" aria-label={`Cena ${cenaIdx + 1} de ${cenas.length}: ${cena.titulo}`}>
            <rect width="640" height="360" fill={C.f} />
            <Cena visual={cena.visual} p={p} />
            <rect x="0" y="0" width="640" height="4" fill={C.b} />
          </svg>
          <span className="palco-cena">{cenaIdx + 1}. {cena.titulo}</span>
          {prefs.legendas && !fim && <p className="palco-legenda">{cena.texto}</p>}
          {!tocando && !fim && t === 0 && <span className="palco-play" aria-hidden="true"><Icone nome="play" tamanho={34} /></span>}
          {fim && (
            <div className="palco-fim" onClick={(e) => e.stopPropagation()}>
              <p><strong>Fim da miniaula.</strong></p>
              <div className="linha-botoes">
                <button type="button" className="btn btn-sec" onClick={() => { setT(0); setTocando(true) }}><Icone nome="reiniciar" /> Assistir de novo</button>
                {!visto && <button type="button" className="btn btn-pri" onClick={() => { marcarVisto(c.id, true); anunciar('Vídeo marcado como visto.') }}><Icone nome="check" /> Marcar como visto</button>}
              </div>
            </div>
          )}
        </div>
        <div className="ctrl">
          <button type="button" className="btn-icone ctrl-play" onClick={alternar} aria-label={tocando ? 'Pausar' : fim ? 'Assistir de novo' : 'Reproduzir'}>
            <Icone nome={tocando ? 'pause' : 'play'} tamanho={22} />
          </button>
          <button type="button" className="btn-icone" onClick={() => ir(t - 10)} aria-label="Voltar 10 segundos"><Icone nome="voltar10" /></button>
          <button type="button" className="btn-icone" onClick={() => ir(t + 10)} aria-label="Avançar 10 segundos"><Icone nome="avancar10" /></button>
          <input type="range" className="ctrl-tempo" min="0" max={duracao} step="1" value={Math.floor(t)} onChange={(e) => ir(Number(e.target.value))}
            aria-label="Posição na miniaula" aria-valuetext={`${formatarTempo(t)} de ${formatarTempo(duracao)}`}
            style={{ '--pos': `${(t / duracao) * 100}%` }} />
          <span className="ctrl-rel">{formatarTempo(t)} / {formatarTempo(duracao)}</span>
          <label className="sr-only" htmlFor={`vel-${c.id}`}>Velocidade</label>
          <select id={`vel-${c.id}`} className="ctrl-vel" value={prefs.velocidade} onChange={(e) => definirPref('velocidade', Number(e.target.value))}>
            {[1, 1.25, 1.5, 2].map((v) => <option key={v} value={v}>{String(v).replace('.', ',')}×</option>)}
          </select>
          <button type="button" className="btn-icone" aria-pressed={prefs.legendas} onClick={() => definirPref('legendas', !prefs.legendas)}
            aria-label="Legendas" title={prefs.legendas ? 'Ocultar legendas' : 'Mostrar legendas'}>
            <Icone nome="legenda" />
          </button>
        </div>
      </div>
      <div className="player-rodape">
        <button type="button" className={`btn ${visto ? 'btn-ok' : 'btn-sec'}`} aria-pressed={visto}
          onClick={() => { marcarVisto(c.id, !visto); anunciar(visto ? 'Marcação de visto removida.' : 'Vídeo marcado como visto.') }}>
          <Icone nome="check" /> {visto ? 'Visto' : 'Marcar como visto'}
        </button>
        <span className="leve">Miniaula local de demonstração. Legendas e velocidade ficam salvas como preferência.</span>
      </div>
      <section className="transcricao" aria-labelledby={`tr-${c.id}`}>
        <h2 id={`tr-${c.id}`}>Transcrição</h2>
        <ol>
          {cenas.map((x, i) => {
            const ini = i === 0 ? 0 : cenas[i - 1].ate
            return (
              <li key={x.titulo} className={i === cenaIdx ? 'atual' : undefined} aria-current={i === cenaIdx ? 'true' : undefined}>
                <button type="button" onClick={() => ir(ini)} aria-label={`Ir para ${formatarTempo(ini)}: ${x.titulo}`}>{formatarTempo(ini)}</button>
                <p><strong>{x.titulo}.</strong> {x.texto}</p>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

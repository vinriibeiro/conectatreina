import { useState } from 'react'
import Icone from './Icone.jsx'
import { FAQS } from '../dados.js'
import { useApp } from '../estado.jsx'
import Player from './Player.jsx'
import Atividade from './Atividades.jsx'
import { OriginalOuTexto } from './Original.jsx'
import { formatarData } from '../logica.js'
import logoApresentacao from '../midia/apresentacao-logo.png'
import liaApresentacao from '../midia/lia.webp'

function Blocos({ blocos }) {
  return blocos.map((b, i) => {
    if (b.t === 'h') return <h3 key={i}>{b.x}</h3>
    if (b.t === 'p') return <p key={i}>{b.x}</p>
    if (b.t === 'lista') return <ul key={i}>{b.x.map((l) => <li key={l}>{l}</li>)}</ul>
    if (b.t === 'passos') return <ol key={i} className="passos">{b.x.map((l) => <li key={l}>{l}</li>)}</ol>
    if (b.t === 'nota') return <p key={i} className="nota"><Icone nome="info" tamanho={18} /><span>{b.x}</span></p>
    if (b.t === 'citacao') return <blockquote key={i}>{b.x}</blockquote>
    if (b.t === 'checklist') return <ChecklistLeitura key={i} itens={b.x} />
    if (b.t === 'definicoes') return <dl key={i} className="definicoes">{b.x.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    if (b.t === 'links') return (
      <dl key={i} className="definicoes links-doc">{b.x.map(([k, url, v]) => (
        <div key={k}><dt><a className="link" href={url} target="_blank" rel="noopener noreferrer">{k}<span className="sr-only"> (abre em nova aba)</span></a></dt><dd>{v}</dd></div>
      ))}</dl>
    )
    return null
  })
}

// Conferência local: as marcações não são guardadas.
function ChecklistLeitura({ itens }) {
  const [marcados, setMarcados] = useState([])
  return (
    <fieldset className="checklist">
      <legend>Conferência rápida <span className="leve">({marcados.length} de {itens.length})</span></legend>
      {itens.map((t, i) => (
        <label key={t} className="opcao-check">
          <input type="checkbox" checked={marcados.includes(i)}
            onChange={(e) => setMarcados((m) => (e.target.checked ? [...m, i] : m.filter((x) => x !== i)))} />
          <span>{t}</span>
        </label>
      ))}
    </fieldset>
  )
}

function Documento({ recurso }) {
  return (
    <div className="doc">
      {recurso.paginas.map((p) => (
        <section key={p.titulo} className="doc-secao">
          <h2>{p.titulo}</h2>
          <Blocos blocos={p.blocos} />
        </section>
      ))}
    </div>
  )
}

function VisualizadorPdf({ recurso, c }) {
  const [pagina, setPagina] = useState(0)
  const [zoom, setZoom] = useState(100)
  const total = recurso.paginas.length
  const p = recurso.paginas[pagina]
  return (
    <div className="pdf" role="region" aria-label={`Visualização do arquivo ${recurso.arquivo}`}>
      <div className="pdf-barra">
        <span className="pdf-arquivo"><Icone nome="pdf" tamanho={18} /> {recurso.arquivo}</span>
        <div className="pdf-ctrl">
          <button type="button" className="btn-icone" onClick={() => setPagina((n) => n - 1)} disabled={pagina === 0} aria-label="Página anterior"><Icone nome="esquerda" /></button>
          <span aria-live="polite">Página {pagina + 1} de {total}</span>
          <button type="button" className="btn-icone" onClick={() => setPagina((n) => n + 1)} disabled={pagina === total - 1} aria-label="Próxima página"><Icone nome="direita" /></button>
          <span className="pdf-sep" />
          <button type="button" className="btn-icone" onClick={() => setZoom((z) => Math.max(80, z - 10))} disabled={zoom <= 80} aria-label="Diminuir zoom">−</button>
          <span>{zoom}%</span>
          <button type="button" className="btn-icone" onClick={() => setZoom((z) => Math.min(140, z + 10))} disabled={zoom >= 140} aria-label="Aumentar zoom">+</button>
        </div>
      </div>
      <div className="pdf-area">
        <article className="pdf-folha" style={{ fontSize: `${zoom}%` }}>
          <header className="pdf-cab">
            <span>{c.titulo}</span><span>Versão {c.versao}</span>
          </header>
          <h2>{p.titulo}</h2>
          <Blocos blocos={p.blocos} />
          <footer className="pdf-rodape">Uso interno · {recurso.rodape ?? 'Material fictício de demonstração'} · {pagina + 1}/{total}</footer>
        </article>
      </div>
      <nav className="pdf-sumario" aria-label="Seções do PDF">
        {recurso.paginas.map((x, i) => (
          <button key={x.titulo} type="button" aria-current={i === pagina ? 'page' : undefined} onClick={() => setPagina(i)}>{x.titulo}</button>
        ))}
      </nav>
    </div>
  )
}

// Slides no layout do modelo padrão de apresentação do ConectaTreina (capa + slides de conteúdo).
export function SlideModelo({ s, numero, capa }) {
  if (capa) return (
    <div className="sm sm-capa">
      <span className="sm-faixa" aria-hidden="true" />
      <div className="sm-capa-cartao">
        <div className="sm-capa-txt">
          <p className="sm-capa-marca"><img src={logoApresentacao} alt="" /> <span>Conecta<b>Treina</b></span></p>
          <h2>{capa.titulo}</h2>
          {capa.linhas.map((l) => <p key={l} className="sm-capa-linha">{l}</p>)}
        </div>
        <img className="sm-capa-lia" src={liaApresentacao} alt="" />
      </div>
      <p className="sm-capa-pe">Trilha de Aprendizagem  •  Conect Treina</p>
    </div>
  )
  const longo = s.pontos.join('').length > 420 || s.pontos.length > 7
  return (
    <div className={`sm sm-conteudo${longo ? ' sm-longo' : ''}`}>
      <span className="sm-faixa" aria-hidden="true" />
      <span className="sm-lateral" aria-hidden="true" />
      <div className="sm-cab"><span className="sm-selo">Conect Treina</span><img className="sm-logo" src={logoApresentacao} alt="" /></div>
      <h2 className="sm-titulo">{s.titulo}</h2>
      <div className="sm-corpo">
        <div className="sm-cartao">{s.pontos.length > 0 ? <ul>{s.pontos.map((p) => <li key={p}>{p}</li>)}</ul> : <p className="sm-vazio">Slide sem tópicos.</p>}</div>
        <div className="sm-midia">
          {s.imagem?.url ? <img src={s.imagem.url} alt={s.imagem.descricao ?? ''} />
            : typeof s.imagem === 'string' ? <p className="sm-midia-nota"><Icone nome="info" tamanho={16} /><span><strong>No slide original:</strong> {s.imagem}</span></p>
              : <img className="sm-midia-lia" src={liaApresentacao} alt="" />}
        </div>
      </div>
      <span className="sm-num">{numero}</span>
    </div>
  )
}

export function capaDoConteudo(c) {
  const r = c.recurso
  if (r.capa) return { titulo: c.titulo, linhas: [`Instrutor: ${r.capa.instrutor || '______'}  |  Data: ${r.capa.data ? formatarData(r.capa.data) : '______'}`, 'Biblioteca Digital de Aprendizagem'] }
  return { titulo: c.titulo, linhas: [`${c.responsavel} · Versão ${c.versao}`, 'Biblioteca Digital de Aprendizagem'] }
}

export function Apresentacao({ recurso, c }) {
  const [i, setI] = useState(0)
  const total = recurso.slides.length + 1
  const titulos = ['Capa', ...recurso.slides.map((x) => x.titulo)]
  const tecla = (e) => {
    if (e.key === 'ArrowRight' && i < total - 1) { e.preventDefault(); setI(i + 1) }
    if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); setI(i - 1) }
  }
  return (
    <div className="slides" role="region" aria-roledescription="apresentação" aria-label={c.titulo} tabIndex={0} onKeyDown={tecla}>
      <div aria-live="polite">
        {i === 0 ? <SlideModelo capa={capaDoConteudo(c)} /> : <SlideModelo s={recurso.slides[i - 1]} numero={i + 1} />}
      </div>
      <div className="slides-ctrl">
        <button type="button" className="btn btn-sec" onClick={() => setI(i - 1)} disabled={i === 0}><Icone nome="esquerda" /> Anterior</button>
        <span>Slide {i + 1} de {total} <span className="leve">· setas do teclado também funcionam</span></span>
        <button type="button" className="btn btn-sec" onClick={() => setI(i + 1)} disabled={i === total - 1}>Próximo <Icone nome="direita" /></button>
      </div>
      <ol className="slides-mini" aria-label="Ir para o slide">
        {titulos.map((t, n) => (
          <li key={`${n}-${t}`}><button type="button" aria-current={n === i ? 'true' : undefined} onClick={() => setI(n)}>
            <span className="sr-only">Slide {n + 1}: </span>{t}</button></li>
        ))}
      </ol>
      {recurso.rodape && <p className="nota slides-nota"><Icone nome="info" tamanho={18} /><span>{recurso.rodape}</span></p>}
    </div>
  )
}

export function ListaFaq({ ids, abertaInicial }) {
  const { porId } = useApp()
  const [aberta, setAberta] = useState(abertaInicial ?? null)
  const itens = ids ? ids.map((id) => FAQS.find((f) => f.id === id)).filter(Boolean) : FAQS
  return (
    <div className="faq">
      {itens.map((f) => {
        const ab = aberta === f.id
        return (
          <div key={f.id} className={`faq-item${ab ? ' aberta' : ''}`}>
            <h3>
              <button type="button" aria-expanded={ab} aria-controls={`r-${f.id}`} onClick={() => setAberta(ab ? null : f.id)}>
                <span>{f.pergunta}</span><Icone nome="baixo" className="faq-seta" />
              </button>
            </h3>
            <div id={`r-${f.id}`} className="faq-resp" hidden={!ab}>
              <p>{f.resposta}</p>
              {f.conteudoId && porId[f.conteudoId] && (
                <a className="link" href={`#conteudo-${f.conteudoId}`}>Abrir “{porId[f.conteudoId].titulo}”</a>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Indisponivel({ recurso, c }) {
  const { conteudos } = useApp()
  const relacionados = conteudos.filter((x) => x.tema === c.tema && x.id !== c.id && x.recurso.tipo !== 'indisponivel').slice(0, 3)
  return (
    <div className="indisp" role="status">
      <Icone nome="cadeado" tamanho={28} />
      <div>
        <h2>Material ainda indisponível</h2>
        <p>{recurso.motivo}</p>
        <p className="leve">{recurso.previsao}</p>
        {relacionados.length > 0 && (
          <>
            <p><strong>Enquanto isso, consulte:</strong></p>
            <ul className="links-lista">{relacionados.map((r) => <li key={r.id}><a className="link" href={`#conteudo-${r.id}`}>{r.titulo}</a></li>)}</ul>
          </>
        )}
        <a className="btn btn-sec" href="#sugestoes">Sugerir prioridade para este material</a>
      </div>
    </div>
  )
}

export default function Visualizador({ c }) {
  const r = c.recurso
  if (r.tipo === 'documento') return <OriginalOuTexto c={c}><Documento recurso={r} /></OriginalOuTexto>
  if (r.tipo === 'pdf') return <OriginalOuTexto c={c}><VisualizadorPdf recurso={r} c={c} /></OriginalOuTexto>
  if (r.tipo === 'apresentacao') return <OriginalOuTexto c={c}><Apresentacao recurso={r} c={c} /></OriginalOuTexto>
  if (r.tipo === 'faq') return <ListaFaq ids={r.faqIds} />
  if (r.tipo === 'video') return <Player c={c} />
  if (r.tipo === 'atividade') return <Atividade id={r.atividadeId} />
  return <Indisponivel recurso={r} c={c} />
}

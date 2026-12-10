import { useState } from 'react'
import Icone from './Icone.jsx'

// Arquivos originais (vídeos, PDFs, apresentações e documentos) abertos dentro da página
// com o player e o visualizador do próprio SharePoint. Pedem o login da Central IT.
const extensao = (arquivo) => (arquivo.match(/\.(\w+)$/)?.[1] ?? '').toLowerCase()
export const tipoOriginal = (f) => {
  const e = extensao(f.arquivo)
  if (e === 'mp4') return 'video'
  if (e === 'pptx' || e === 'ppt') return 'slides'
  if (['jpeg', 'jpg', 'png'].includes(e)) return 'imagem'
  return 'pagina'
}
// Atalhos .url (Canva) não abrem no visualizador do SharePoint.
export const embutivel = (f) => !!f?.embed && extensao(f.arquivo) !== 'url'

export function Embutido({ fonte, titulo }) {
  return (
    <figure className={`embutido embutido-${tipoOriginal(fonte)}`}>
      <iframe src={fonte.embed} title={titulo ?? fonte.arquivo} loading="lazy"
        allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
      <figcaption>
        <span className="embutido-nome">{fonte.arquivo}</span>
        <a className="link" href={fonte.link} target="_blank" rel="noopener noreferrer">
          Abrir no SharePoint <Icone nome="externo" tamanho={14} /><span className="sr-only"> (abre em nova aba)</span>
        </a>
      </figcaption>
    </figure>
  )
}

// Apresentações e documentos: o arquivo original fica em primeiro plano; a versão em texto
// (mais leve, pesquisável e sem login) continua a um clique.
export function OriginalOuTexto({ c, children }) {
  const originais = (c.fontes ?? []).filter((f) => embutivel(f) && tipoOriginal(f) !== 'video')
  const [modo, setModo] = useState('original')
  const [escolhido, setEscolhido] = useState(0)
  if (!originais.length) return children
  const f = originais[Math.min(escolhido, originais.length - 1)]
  return (
    <div className="original">
      <div className="original-modos" role="group" aria-label="Como ver este material">
        <button type="button" aria-pressed={modo === 'original'} onClick={() => setModo('original')}>
          <Icone nome={tipoOriginal(f) === 'slides' ? 'apresentacao' : 'pdf'} tamanho={16} /> Arquivo original
        </button>
        <button type="button" aria-pressed={modo === 'texto'} onClick={() => setModo('texto')}>
          <Icone nome="documento" tamanho={16} /> Versão em texto
        </button>
      </div>
      {modo === 'original' ? (
        <div className="original-painel">
          {originais.length > 1 && (
            <div className="campo original-escolha">
              <label htmlFor={`orig-${c.id}`}>Arquivo</label>
              <select id={`orig-${c.id}`} value={escolhido} onChange={(e) => setEscolhido(Number(e.target.value))}>
                {originais.map((o, i) => <option key={o.uid} value={i}>{o.arquivo}{o.papel ? ` · ${o.papel}` : ''}</option>)}
              </select>
            </div>
          )}
          <Embutido key={f.uid} fonte={f} titulo={`${c.titulo}: arquivo original`} />
          <p className="original-aviso"><Icone nome="info" tamanho={16} />
            <span>Abre com o login da Central IT. Se o arquivo não aparecer, use “Abrir no SharePoint” ou a versão em texto.</span></p>
        </div>
      ) : children}
    </div>
  )
}

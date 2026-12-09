// Marca ConectaTreina: um "C" aberto que se liga a um ponto, sobre um quadrado vermelho.
// Uma cor só, traço único e escrita em grafite: o peso diferencia "Conecta" e "Treina".
import { CONFIG } from '../dados.js'

export const SIMBOLO_C = 'M26.4 13.6A9 9 0 1 0 26.4 26.4'

export function SimboloSvg({ tamanho = 40, titulo }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 40" role={titulo ? 'img' : undefined} aria-label={titulo}
      aria-hidden={titulo ? undefined : true} focusable="false">
      <rect width="40" height="40" rx="10" fill="#B1232D" />
      <path d={SIMBOLO_C} fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="28.2" cy="20" r="2.7" fill="#fff" />
    </svg>
  )
}

export function Simbolo({ tamanho = 40, decorativo = false }) {
  return <span className="marca-simbolo"><SimboloSvg tamanho={tamanho} titulo={decorativo ? undefined : CONFIG.produto} /></span>
}

const partes = (CONFIG.produto.match(/^(.+?)([A-ZÀ-Ý].*)$/) ?? [null, CONFIG.produto, '']).slice(1)

export function Assinatura({ tamanho = 36, sub = true, claro = false }) {
  return (
    <span className={`assinatura${claro ? ' assinatura-claro' : ''}`}>
      <SimboloSvg tamanho={tamanho} />
      <span className="assinatura-txt">
        <span className="assinatura-nome">{partes[0]}<span>{partes[1]}</span></span>
        {sub && <span className="assinatura-sub">{CONFIG.subtitulo}</span>}
      </span>
    </span>
  )
}

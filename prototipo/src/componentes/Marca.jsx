import logo from '../midia/conect-treina.png'

export function Simbolo({ tamanho = 40 }) {
  return (
    <span className="marca-recorte marca-simbolo" style={{ '--altura-marca': `${tamanho}px` }} aria-hidden="true">
      <img src={logo} alt="" />
    </span>
  )
}

export function Assinatura({ tamanho = 36 }) {
  return (
    <span className="marca-recorte marca-logo" style={{ '--altura-marca': `${tamanho}px` }}>
      <img src={logo} alt="Conect Treina" />
    </span>
  )
}

import Icone from './Icone.jsx'
import { ROTULO_SITUACAO } from '../logica.js'

// Sequência de etapas: marcadores ligados por uma linha (em CSS), na horizontal ou na vertical
// conforme a largura disponível. O trecho entre duas etapas fica verde quando a anterior foi concluída.
// Com `max`, trilhas longas mostram só max - 1 etapas a partir da atual e um marcador com as demais.
export default function Rota({ trilha, selecionada, onSelecionar, tamanho = 'grande', duracao = true, max }) {
  const todas = trilha.etapas
  const corta = max && todas.length > max
  const atualIdx = Math.max(0, todas.findIndex((e) => e.situacao === 'atual'))
  const desde = corta ? Math.max(0, Math.min(atualIdx, todas.length - (max - 1))) : 0
  const visiveis = corta ? todas.slice(desde, desde + max - 1) : todas
  const depois = todas.length - desde - visiveis.length
  return (
    <div className={`rota rota-${tamanho}`}>
      <ol className="rota-paradas" style={{ '--n': visiveis.length + (depois > 0 ? 1 : 0) }} aria-label={`Etapas da ${trilha.rotulo}`}>
        {visiveis.map((e, j) => {
          const i = desde + j
          const sel = selecionada === e.id
          const miolo = (
            <>
              <span className={`parada-marco m-${e.situacao}`} aria-hidden="true">
                {e.concluida ? <Icone nome="check" tamanho={tamanho === 'pequeno' ? 14 : 16} /> : i + 1}
              </span>
              <span className="parada-txt">
                <span className="parada-titulo">{e.titulo}</span>
                <span className="parada-sit"><span className="sr-only">Etapa {i + 1}: </span>{ROTULO_SITUACAO[e.situacao]}{duracao && <span className="nowrap"> · {e.duracao}</span>}</span>
              </span>
            </>
          )
          return (
            <li key={e.id} className={`parada p-${e.situacao}${sel ? ' sel' : ''}`}>
              {onSelecionar
                ? <button type="button" className="parada-botao" aria-pressed={sel} aria-current={e.situacao === 'atual' ? 'step' : undefined}
                    onClick={() => onSelecionar(e.id)}>{miolo}</button>
                : <span className="parada-botao" aria-current={e.situacao === 'atual' ? 'step' : undefined}>{miolo}</span>}
            </li>
          )
        })}
        {depois > 0 && (
          <li className="parada parada-mais">
            <span className="parada-botao">
              <span className="parada-marco" aria-hidden="true">+{depois}</span>
              <span className="parada-txt"><span className="parada-titulo">{depois === 1 ? 'Mais 1 etapa' : `Mais ${depois} etapas`}</span></span>
            </span>
          </li>
        )}
      </ol>
    </div>
  )
}

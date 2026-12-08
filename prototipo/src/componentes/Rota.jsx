import Icone from './Icone.jsx'
import { ROTULO_SITUACAO } from '../logica.js'

// Sequência de etapas: marcadores ligados por uma linha (em CSS), na horizontal ou na vertical
// conforme a largura disponível. O trecho entre duas etapas fica verde quando a anterior foi concluída.
export default function Rota({ trilha, selecionada, onSelecionar, tamanho = 'grande', duracao = true }) {
  return (
    <div className={`rota rota-${tamanho}`}>
      <ol className="rota-paradas" style={{ '--n': trilha.etapas.length }} aria-label={`Etapas da ${trilha.rotulo}`}>
        {trilha.etapas.map((e, i) => {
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
      </ol>
    </div>
  )
}

import { useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { CabecalhoTopico } from '../componentes/Topicos.jsx'
import { CUIDADOS, DICAS_SEMANAIS, HUMORES, PAUTA_BEM_ESTAR } from '../dados.js'
import { dicaVigente, formatarData } from '../logica.js'

// Escolha de humor: só no estado deste componente.
// Não vai para armazenamento, endereço, rede, telemetria nem relatórios, e some ao sair da tela.
function Humor() {
  const [escolha, setEscolha] = useState(null)
  const h = HUMORES.find((x) => x.id === escolha)
  return (
    <section className="pausa-secao humor" aria-labelledby="humor-titulo">
      <h2 id="humor-titulo">Como você está se sentindo hoje?</h2>
      <p>Pare um instante, observe como está se sentindo e, se quiser, escolha uma opção.</p>
      <div className="humor-opcoes" role="group" aria-label="Escolha opcional de humor">
        {HUMORES.map((x) => (
          <button key={x.id} type="button" className={`humor-op${escolha === x.id ? ' sel' : ''}`} aria-pressed={escolha === x.id}
            onClick={() => setEscolha(escolha === x.id ? null : x.id)}>
            <span className="humor-emoji" aria-hidden="true">{x.emoji}</span>
            <span className="humor-rot">{x.rotulo}</span>
            {escolha === x.id && <span className="humor-marca">Escolhido</span>}
          </button>
        ))}
      </div>
      <div className="humor-eco" aria-live="polite">
        {h && (
          <>
            <p><strong>{h.rotulo}.</strong> {h.eco}</p>
            <button type="button" className="link" onClick={() => setEscolha(null)}>Limpar escolha</button>
          </>
        )}
      </div>
      <p className="privado"><Icone nome="cadeado" tamanho={16} /> Interação privada. Sua escolha fica apenas nesta tela e é descartada ao sair.</p>
    </section>
  )
}

export default function Pausa() {
  const { atual, proximas } = dicaVigente(DICAS_SEMANAIS)
  return (
    <div className="pagina pausa">
      <CabecalhoTopico topico="pausa" descricao="Dicas de bem-estar para a rotina e um momento para perceber como você está." />

      <div className="pausa-principal">
        <section className="pausa-secao dica-semanal" aria-labelledby="dica-titulo">
          <h2 id="dica-titulo"><Icone nome="folha" tamanho={20} /> Dica da semana</h2>
          <p className="leve">{atual.tema} · {formatarData(atual.semanaInicio)}</p>
          <p className="dica-tit">{atual.titulo}</p>
          <p>{atual.texto}</p>
          <p className="dica-fecho">{atual.fecho}</p>
          <details className="dica-pauta">
            <summary>Próximas dicas e temas</summary>
            {proximas.length ? (
              <ul className="dica-prox">{proximas.map((d) => <li key={d.id}><span>{formatarData(d.semanaInicio)}</span> {d.titulo}</li>)}</ul>
            ) : <p className="leve">Nenhuma dica agendada.</p>}
            <ul className="pauta">{PAUTA_BEM_ESTAR.map((t) => <li key={t}>{t}</li>)}</ul>
          </details>
        </section>
        <Humor />
      </div>

      <section className="pausa-secao" aria-labelledby="cuide-titulo">
        <h2 id="cuide-titulo">Cuide da sua saúde!</h2>
        <ul className="cuidados">
          {CUIDADOS.map((c) => (
            <li key={c.titulo}>
              <span className="cuidado-icone" aria-hidden="true"><Icone nome={c.icone} tamanho={24} /></span>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="leve pausa-nota">Conteúdo informativo. Não substitui orientação de profissionais de saúde. As respostas deste espaço nunca são usadas em avaliação de desempenho.</p>
    </div>
  )
}

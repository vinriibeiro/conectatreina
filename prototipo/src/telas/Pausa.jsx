import { useState } from 'react'
import Icone from '../componentes/Icone.jsx'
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
      <header className="pausa-cab">
        <div>
          <p className="cab-rotulo">Saúde, Humor e Bem-Estar</p>
          <h1 id="titulo-pagina" tabIndex={-1}>Pausa para Cuidar</h1>
          <p className="cab-desc">Seu bem-estar faz parte de uma boa jornada. Um espaço com dicas rápidas, atualizado toda semana.</p>
        </div>
        <svg className="pausa-arte" viewBox="0 0 200 120" aria-hidden="true">
          <path d="M20 100 C60 100 70 40 110 40 S170 70 190 20" fill="none" stroke="#1C7E49" strokeWidth="4" strokeLinecap="round" />
          <circle cx="110" cy="40" r="9" fill="#1C7E49" /><circle cx="20" cy="100" r="6" fill="#fff" stroke="#1C7E49" strokeWidth="3" />
          <path d="M184 14h12l-10 10h-12z" fill="#CBD0D5" />
        </svg>
      </header>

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

      <Humor />

      <section className="pausa-secao dica" aria-labelledby="dica-titulo">
        <div className="dica-atual">
          <h2 id="dica-titulo">Dica da semana</h2>
          <p className="leve">Publicada em {formatarData(atual.semanaInicio)} · {atual.tema}</p>
          <p className="dica-tit">{atual.titulo}</p>
          <p>{atual.texto}</p>
          <p className="dica-fecho">{atual.fecho}</p>
        </div>
        <div className="dica-pauta">
          <h3>Próximas publicações</h3>
          {proximas.length ? (
            <ul className="dica-prox">{proximas.map((d) => <li key={d.id}><span>{formatarData(d.semanaInicio)}</span> {d.tema}: {d.titulo}</li>)}</ul>
          ) : <p className="leve">Nenhuma dica agendada. A Equipe de Treinamento publica uma por semana.</p>}
          <h3>Temas do espaço</h3>
          <ul className="pauta">{PAUTA_BEM_ESTAR.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
      <p className="leve pausa-nota">Conteúdo informativo. Não substitui orientação de profissionais de saúde. As respostas deste espaço nunca são usadas em avaliação de desempenho.</p>
    </div>
  )
}

import { useRef } from 'react'
import Icone from '../componentes/Icone.jsx'
import { AvisoSimulacao, CabecalhoPagina, IconeFormato, ir } from '../componentes/Comuns.jsx'
import { ATIVIDADES } from '../dados.js'
import { useApp } from '../estado.jsx'

const ABAS = [
  { id: 'pratica', nome: 'Quizzes e jogos', tipos: ['quiz', 'jogo', 'pratica'] },
  { id: 'provas', nome: 'Provas e avaliações', tipos: ['prova'] },
]

const DETALHE = {
  quiz: (a) => `${a.perguntas.length} perguntas · pontuação e explicação de cada resposta`,
  jogo: (a) => `${a.pares.length} pares · mouse, toque ou teclado`,
  pratica: (a) => `${a.itens.length} itens de conferência e escolha da mensagem`,
  prova: (a) => `${a.questoes.length} questões · instruções, envio e resultado da tentativa`,
}

export default function Pratica({ aba }) {
  const { porId } = useApp()
  const refs = useRef({})
  const atual = ABAS.find((a) => a.id === aba) ?? ABAS[0]
  const atividades = Object.entries(ATIVIDADES).filter(([, a]) => atual.tipos.includes(a.tipo))

  const tecla = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = ABAS[(i + d + ABAS.length) % ABAS.length]
    ir(n.id)
    setTimeout(() => refs.current[n.id]?.focus(), 0)
  }

  return (
    <div className="pagina">
      <CabecalhoPagina titulo="Prática e avaliações" descricao="Pratique com quizzes e jogos curtos e faça a verificação de aprendizagem em modo de simulação." />
      <div className="abas" role="tablist" aria-label="Tipo de atividade">
        {ABAS.map((a, i) => (
          <button key={a.id} type="button" role="tab" id={`aba-${a.id}`} aria-selected={a.id === atual.id} aria-controls="painel-aba"
            tabIndex={a.id === atual.id ? 0 : -1} ref={(el) => { refs.current[a.id] = el }}
            onClick={() => ir(a.id)} onKeyDown={(e) => tecla(e, i)}>
            <Icone nome={a.id === 'provas' ? 'prova' : 'jogo'} /> {a.nome}
          </button>
        ))}
      </div>
      <div id="painel-aba" role="tabpanel" aria-labelledby={`aba-${atual.id}`} className="aba-painel">
        {atual.id === 'provas' && <AvisoSimulacao>As provas desta demonstração são simulações. Pontuação e regras de aprovação de produção serão definidas pela Equipe de Treinamento com a TI.</AvisoSimulacao>}
        <ul className="ativ-lista">
          {atividades.map(([id, a]) => {
            const c = porId[a.conteudoId]
            return (
              <li key={id} className="ativ-card">
                <IconeFormato formato={c.formato} categoria={c.categoria} tamanho={24} />
                <div>
                  <p className="leve">{c.formato} · {c.duracao}</p>
                  <h2>{c.titulo}</h2>
                  <p>{c.descricao}</p>
                  <p className="leve">{DETALHE[a.tipo](a)}</p>
                </div>
                <a className="btn btn-pri" href={`#conteudo-${c.id}`}>{a.tipo === 'prova' ? 'Abrir simulação' : 'Começar'} <Icone nome="direita" /></a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

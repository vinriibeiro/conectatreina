import Icone from '../componentes/Icone.jsx'
import { ControleMovimentoLia, Lia } from '../componentes/Lia.jsx'
import { ExplorarTopicos } from '../componentes/Topicos.jsx'
import { ir } from '../componentes/Comuns.jsx'
import { useApp } from '../estado.jsx'

function Abertura({ aoAbrirGuia, aoExplorar }) {
  const { usuario, trilhas, selecionarEtapa } = useApp()
  const trilha = trilhas.find((t) => !t.completa) ?? trilhas[0]
  const inicio = trilha === trilhas[0] && trilha.feitas === 0
  const abrir = (etapa) => {
    selecionarEtapa(trilha.id, etapa.id)
    ir(`trilha-${trilha.id}`)
  }
  // A faixa mostra até 5 etapas a partir da atual; o resto fica no link para a trilha.
  const MAX_ETAPAS = 5
  const atualIdx = Math.max(0, trilha.etapas.findIndex((e) => e.situacao === 'atual'))
  const desde = Math.max(0, Math.min(atualIdx, trilha.etapas.length - MAX_ETAPAS))
  const visiveis = trilha.etapas.slice(desde, desde + MAX_ETAPAS)
  const depois = trilha.etapas.length - desde - visiveis.length
  const rotulo = trilha.completa ? 'Rever Ambientação'
    : inicio ? 'Começar Ambientação'
      : trilha.feitas === 0 ? 'Iniciar Capacitação' : 'Continuar trilha'

  return (
    <div className="inicio-chegada">
      <section className="abertura" aria-labelledby="titulo-pagina">
        <div className="abertura-texto">
          <h1 id="titulo-pagina" tabIndex={-1}>{inicio ? 'Boas-vindas' : 'Olá'}, <span>{usuario.nome.split(' ')[0]}!</span></h1>
          <p className="abertura-sub">{inicio
            ? 'Comece pela Ambientação e conheça os materiais para o seu dia a dia na operação.'
            : trilha.completa ? 'Você concluiu suas trilhas. Reveja uma etapa ou escolha o que quer praticar.'
              : 'Retome de onde parou ou encontre um material para a sua rotina.'}</p>
          <div className="abertura-acoes">
            <button type="button" className="btn btn-pri btn-grande btn-comece" onClick={() => abrir(trilha.atual ?? trilha.etapas[0])}>
              {rotulo} <Icone nome="seta" tamanho={18} />
            </button>
            <button type="button" className="abertura-explorar" onClick={aoExplorar}>
              Explorar tópicos <Icone nome="baixo" tamanho={17} />
            </button>
          </div>
        </div>
        <div className="abertura-mascote-area">
          <span className="abertura-palco" aria-hidden="true" />
          <button type="button" className="abertura-mascote" aria-label="Abrir guia da Lia" aria-haspopup="dialog" onClick={aoAbrirGuia}>
            <Lia cenario={false} movimento="aceno" />
            <span className="abertura-mascote-acao"><Icone nome="interacao" tamanho={17} /> Guia da Lia <Icone nome="direita" tamanho={15} /></span>
          </button>
          <ControleMovimentoLia descricao="aceno" />
        </div>
      </section>

      <section className="abertura-trilha" aria-labelledby="abertura-trilha-titulo">
        <div className="abertura-trilha-resumo">
          <header className="abertura-trilha-cab">
            <p>{trilha.rotulo}</p>
            <h2 id="abertura-trilha-titulo">{trilha.nome}</h2>
          </header>
          <div className="abertura-trilha-pe">
            <div className="barra-prog" role="progressbar" aria-label={`Progresso em ${trilha.nome}`} aria-valuemin={0}
              aria-valuemax={trilha.total} aria-valuenow={trilha.feitas} aria-valuetext={`${trilha.feitas} de ${trilha.total} etapas concluídas`}>
              <span style={{ width: `${100 * trilha.feitas / trilha.total}%` }} />
            </div>
            <span>{trilha.feitas}/{trilha.total} etapas</span>
            <span><Icone nome={trilha.completa ? 'check' : 'relogio'} tamanho={14} />
              {trilha.completa ? 'Concluída' : `Cerca de ${trilha.duracaoRestante} min`}
            </span>
          </div>
        </div>
        <ol className="abertura-etapas">
          {visiveis.map((e, j) => {
            const i = desde + j
            return (
            <li key={e.id} className={`ae-${e.situacao}`}>
              <button type="button" className="ae-botao" aria-current={e.situacao === 'atual' ? 'step' : undefined}
                onClick={() => abrir(e)}>
                <span className="ae-marco" aria-hidden="true">{e.concluida ? <Icone nome="check" tamanho={13} /> : i + 1}</span>
                <span className="ae-titulo">{e.titulo}</span>
                <span className="ae-sit">{e.concluida ? 'Concluída' : e.situacao === 'atual' ? 'Próxima etapa' : e.duracao}</span>
              </button>
            </li>
            )
          })}
          {depois > 0 && (
            <li className="ae-mais">
              <a className="ae-botao" href={`#trilha-${trilha.id}`}>
                <span className="ae-marco" aria-hidden="true">+{depois}</span>
                <span className="ae-titulo">{depois === 1 ? 'Mais 1 etapa' : `Mais ${depois} etapas`}</span>
                <span className="ae-sit">Ver a trilha</span>
              </a>
            </li>
          )}
        </ol>
      </section>
    </div>
  )
}

export default function Inicio({ aoAbrirGuia, topicoSelecionado, aoSelecionarTopico }) {
  const explorar = () => {
    const titulo = document.getElementById('explorador-titulo')
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    titulo?.focus({ preventScroll: true })
    titulo?.scrollIntoView({ block: 'start', behavior: reduzir ? 'auto' : 'smooth' })
  }

  return (
    <div className="inicio">
      <Abertura aoAbrirGuia={aoAbrirGuia} aoExplorar={explorar} />
      <ExplorarTopicos selecionado={topicoSelecionado} aoSelecionar={aoSelecionarTopico} />
    </div>
  )
}

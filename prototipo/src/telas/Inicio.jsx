import Icone from '../componentes/Icone.jsx'
import { Lia } from '../componentes/Lia.jsx'
import { ExplorarTopicos } from '../componentes/Topicos.jsx'
import { ir } from '../componentes/Comuns.jsx'
import { useApp } from '../estado.jsx'

function Abertura({ aoAbrirGuia }) {
  const { usuario, trilhas, destaques, selecionarEtapa, prefs, definirPref } = useApp()
  const trilha = trilhas.find((t) => !t.completa) ?? trilhas[0]
  const inicio = trilha === trilhas[0] && trilha.feitas === 0
  const novidade = destaques.novidade
  const rotuloAceno = prefs.acenoPausado ? 'Retomar aceno da Lia' : 'Pausar aceno da Lia'
  const abrir = (etapa) => {
    selecionarEtapa(trilha.id, etapa.id)
    ir(`trilha-${trilha.id}`)
  }
  const rotulo = trilha.completa ? 'Rever Ambientação'
    : inicio ? 'Começar Ambientação'
      : trilha.feitas === 0 ? 'Iniciar Capacitação' : 'Continuar trilha'

  return (
    <div className="inicio-chegada">
      <section className="abertura" aria-labelledby="titulo-pagina">
        <div className="abertura-texto">
          <h1 id="titulo-pagina" tabIndex={-1}>{inicio ? 'Boas-vindas' : 'Olá'}, {usuario.nome.split(' ')[0]}!</h1>
          <p className="abertura-sub">{inicio
            ? 'Conheça a operação e os materiais que vão acompanhar seu dia a dia. Seu primeiro passo está na trilha de Ambientação.'
            : trilha.completa ? 'Suas trilhas estão concluídas. Você pode rever uma etapa, consultar materiais ou praticar quando quiser.'
              : 'Sua jornada continua de onde você parou. Abra a próxima etapa para seguir no seu ritmo.'}</p>
          <button type="button" className="btn btn-pri btn-grande btn-comece" onClick={() => abrir(trilha.atual ?? trilha.etapas[0])}>
            {rotulo} <Icone nome="seta" tamanho={18} />
          </button>
          <a className="abertura-novidade" href={`#conteudo-${novidade.conteudoId}`}>
            <Icone nome="sino" tamanho={15} />
            <span><strong>Novidade</strong> · {novidade.rotulo}</span>
            <Icone nome="direita" tamanho={14} />
          </a>
        </div>
        <div className="abertura-mascote-area">
          <button type="button" className="abertura-mascote" aria-label="Abrir guia da Lia" aria-haspopup="dialog" onClick={aoAbrirGuia}>
            <Lia acenar pausado={prefs.acenoPausado} />
            <span className="abertura-mascote-acao"><span>Guia da <strong>Lia</strong></span><Icone nome="direita" tamanho={15} /></span>
          </button>
          <button type="button" className="abertura-mascote-pausa" aria-label={rotuloAceno} title={rotuloAceno}
            onClick={() => definirPref('acenoPausado', !prefs.acenoPausado)}>
            <Icone nome={prefs.acenoPausado ? 'play' : 'pause'} tamanho={16} />
          </button>
        </div>
      </section>

      <section className="abertura-trilha" aria-labelledby="abertura-trilha-titulo">
        <header className="abertura-trilha-cab">
          <div>
            <p>{trilha.rotulo}</p>
            <h2 id="abertura-trilha-titulo">{trilha.nome}</h2>
          </div>
          <span className="abertura-cont" aria-hidden="true">{trilha.feitas}/{trilha.total}</span>
        </header>
        <ol className="abertura-etapas">
          {trilha.etapas.map((e, i) => (
            <li key={e.id} className={`ae-${e.situacao}`}>
              <button type="button" className="ae-botao" aria-current={e.situacao === 'atual' ? 'step' : undefined}
                onClick={() => abrir(e)}>
                <span className="ae-marco" aria-hidden="true">{e.concluida ? <Icone nome="check" tamanho={13} /> : i + 1}</span>
                <span className="ae-titulo">{e.titulo}</span>
                <span className="ae-sit">{e.concluida ? 'Concluída' : e.situacao === 'atual' ? 'Próxima' : e.duracao}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="abertura-trilha-pe">
          <div className="barra-prog" role="progressbar" aria-label={`Progresso em ${trilha.nome}`} aria-valuemin={0}
            aria-valuemax={trilha.total} aria-valuenow={trilha.feitas} aria-valuetext={`${trilha.feitas} de ${trilha.total} etapas concluídas`}>
            <span style={{ width: `${100 * trilha.feitas / trilha.total}%` }} />
          </div>
          <span><Icone nome={trilha.completa ? 'check' : 'relogio'} tamanho={14} />
            {trilha.completa ? 'Concluída' : `Cerca de ${trilha.duracaoRestante} min`}
          </span>
        </div>
      </section>
    </div>
  )
}

export default function Inicio({ aoAbrirGuia, topicoSelecionado, aoSelecionarTopico }) {
  return (
    <div className="inicio">
      <Abertura aoAbrirGuia={aoAbrirGuia} />
      <ExplorarTopicos selecionado={topicoSelecionado} aoSelecionar={aoSelecionarTopico} />
    </div>
  )
}

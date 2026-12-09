import Icone from '../componentes/Icone.jsx'
import { ir } from '../componentes/Comuns.jsx'
import { ATIVIDADES, EVENTOS, FAQS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { TOPICOS } from '../topicos.js'

const SIT = { concluida: 'Concluída', atual: 'A seguir', futura: '' }

// Painel de abertura: saudação, a ação "Comece por aqui" e a prévia das etapas da Ambientação.
function Abertura() {
  const { usuario, trilhas, porId, destaques, selecionarEtapa } = useApp()
  const t = trilhas[0]
  const nov = destaques.novidade
  const cNov = porId[nov.conteudoId]
  const minutos = t.etapas.reduce((s, e) => s + (parseInt(e.duracao, 10) || 0), 0)
  const comecar = () => {
    if (t.completa) { ir('trilha-capacitacao'); return }
    selecionarEtapa(t.id, t.atual.id); ir(`trilha-${t.id}`)
  }
  const rotuloBotao = t.completa ? 'Ir para Capacitação Continuada' : t.feitas === 0 ? 'Comece por aqui' : 'Continuar de onde parou'

  return (
    <section className="abertura" aria-labelledby="titulo-pagina">
      <div className="abertura-texto">
        <a className="abertura-novidade" href={`#conteudo-${cNov.id}`}>
          <span className="abertura-novidade-selo">Novidade</span>
          <span className="abertura-novidade-txt">{nov.rotulo}</span>
          <Icone nome="direita" tamanho={14} />
        </a>
        <h1 id="titulo-pagina" tabIndex={-1}>Olá, {usuario.nome.split(' ')[0]}</h1>
        <p className="abertura-sub">Tudo o que você precisa para aprender, consultar e evoluir na operação, organizado por tópicos.</p>
        <div className="abertura-acoes">
          <button type="button" className="btn btn-pri btn-grande btn-comece" onClick={comecar}>
            {rotuloBotao} <Icone nome="seta" tamanho={18} />
          </button>
          <span className="abertura-info"><Icone nome="relogio" tamanho={16} /> {t.rotulo} · {t.total} etapas · cerca de {minutos} min</span>
        </div>
      </div>

      <div className="abertura-trilha">
        <div className="abertura-trilha-cab">
          <span><small>Sua primeira trilha</small><strong>{t.nome}</strong></span>
          <span className="abertura-cont">{t.feitas}/{t.total}</span>
        </div>
        <div className="barra-prog barra-clara" role="progressbar" aria-label={`Progresso em ${t.nome}`} aria-valuemin={0} aria-valuemax={t.total} aria-valuenow={t.feitas}
          aria-valuetext={`${t.feitas} de ${t.total} etapas concluídas`}><span style={{ width: `${(t.feitas / t.total) * 100}%` }} /></div>
        <ol className="abertura-etapas">
          {t.etapas.map((e, i) => (
            <li key={e.id} className={`ae-${e.situacao}`}>
              <span className="ae-marco" aria-hidden="true">{e.situacao === 'concluida' ? <Icone nome="check" tamanho={13} /> : i + 1}</span>
              <span className="ae-titulo">{e.titulo}</span>
              <span className="ae-sit">{SIT[e.situacao] || e.duracao}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Blocos de tópicos: a forma principal de navegar a partir do Início.
function Blocos() {
  const { trilhas, conteudos } = useApp()
  const feitas = trilhas.reduce((s, t) => s + t.feitas, 0)
  const total = trilhas.reduce((s, t) => s + t.total, 0)
  const ativ = Object.values(ATIVIDADES)
  const meta = {
    trilhas: `${feitas} de ${total} etapas`,
    biblioteca: `${conteudos.length} materiais`,
    videos: `${conteudos.filter((c) => c.recurso.tipo === 'video').length} vídeos`,
    pratica: `${ativ.filter((a) => a.tipo !== 'prova').length} atividades`,
    provas: `${ativ.filter((a) => a.tipo === 'prova').length} prova simulada`,
    faq: `${FAQS.length} perguntas`,
    interacao: `${EVENTOS.length} eventos`,
    pausa: 'Dica da semana',
  }
  return (
    <nav className="blocos" aria-labelledby="blocos-titulo">
      <div className="blocos-cab">
        <h2 id="blocos-titulo">Tópicos</h2>
        <p>Escolha por onde quer seguir. O menu <strong>Tópicos</strong>, no alto, leva a eles de qualquer página.</p>
      </div>
      <ul>
        {TOPICOS.map((t) => (
          <li key={t.id}>
            <a className="bloco" href={`#${t.hash}`}>
              <span className="bloco-icone" aria-hidden="true"><Icone nome={t.icone} tamanho={22} /></span>
              <span className="bloco-corpo">
                <span className="bloco-nome">{t.nome}</span>
                <span className="bloco-desc">{t.desc}</span>
              </span>
              <span className="bloco-meta">{meta[t.id]}<Icone nome="seta" tamanho={16} /></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Inicio() {
  return (
    <div className="inicio">
      <Abertura />
      <Blocos />
    </div>
  )
}

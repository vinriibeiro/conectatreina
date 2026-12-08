import { useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { Assinatura } from '../componentes/Marca.jsx'
import { IconeFormato, ir } from '../componentes/Comuns.jsx'
import Rota from '../componentes/Rota.jsx'
import { ATIVIDADES, CONFIG, EVENTOS, FAQS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { ROTULO_SITUACAO, formatarData } from '../logica.js'
import { TOPICOS } from '../topicos.js'

// Trilha em andamento: uma ação principal, a sequência de etapas e o resumo da etapa escolhida.
function Retomada() {
  const { trilhas, porId, selecaoDaTrilha, selecionarEtapa } = useApp()
  const t = trilhas[0]
  const selId = selecaoDaTrilha(t)
  const sel = t.etapas.find((e) => e.id === selId)
  const c = porId[sel.conteudoId]
  const abrir = (etapaId) => { selecionarEtapa(t.id, etapaId); ir(`trilha-${t.id}`) }
  const acaoSel = sel.situacao === 'concluida' ? 'Rever etapa' : sel.situacao === 'atual' ? 'Abrir etapa' : 'Ver na trilha'

  return (
    <section className="retomada" aria-labelledby="retomada-titulo">
      <div className="retomada-cab">
        <div className="retomada-id">
          <p className="rotulo">{t.completa ? 'Trilha concluída' : t.feitas === 0 ? 'Comece por aqui' : 'Continue de onde parou'}</p>
          <h2 id="retomada-titulo">{t.nome}</h2>
          <p className="retomada-sub">{t.rotulo}</p>
        </div>
        <div className="retomada-prog">
          <p><strong>{t.feitas} de {t.total}</strong> etapas concluídas</p>
          <div className="barra-prog" role="progressbar" aria-valuemin={0} aria-valuemax={t.total} aria-valuenow={t.feitas}
            aria-valuetext={`${t.feitas} de ${t.total} etapas concluídas`}><span style={{ width: `${(t.feitas / t.total) * 100}%` }} /></div>
        </div>
        {t.completa
          ? <button type="button" className="btn btn-pri" onClick={() => ir('trilha-capacitacao')}>Ir para Capacitação Continuada <Icone nome="direita" /></button>
          : <button type="button" className="btn btn-pri" onClick={() => abrir(t.atual.id)}>{t.feitas === 0 ? 'Começar trilha' : 'Continuar trilha'} <Icone nome="direita" /></button>}
      </div>

      <Rota trilha={t} selecionada={selId} onSelecionar={(id) => selecionarEtapa(t.id, id)} />

      <div className="retomada-resumo" aria-live="polite">
        <IconeFormato formato={c.formato} categoria={c.categoria} />
        <div>
          <p className="leve">Etapa {sel.indice + 1} · {ROTULO_SITUACAO[sel.situacao]} · {sel.duracao}</p>
          <p className="retomada-resumo-tit">{c.titulo}</p>
          <p className="retomada-resumo-desc">{c.descricao}</p>
        </div>
        <button type="button" className="btn btn-sec" onClick={() => abrir(sel.id)}>{acaoSel}</button>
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
    trilhas: `${feitas} de ${total} etapas concluídas`,
    biblioteca: `${conteudos.length} materiais`,
    videos: `${conteudos.filter((c) => c.recurso.tipo === 'video').length} vídeos`,
    pratica: `${ativ.filter((a) => a.tipo !== 'prova').length} atividades`,
    provas: `${ativ.filter((a) => a.tipo === 'prova').length} prova simulada`,
    faq: `${FAQS.length} perguntas`,
    interacao: `${EVENTOS.length} eventos no calendário`,
    pausa: 'Nova dica toda semana',
  }
  return (
    <nav className="blocos" aria-labelledby="blocos-titulo">
      <h2 id="blocos-titulo" className="titulo-secao">Tópicos</h2>
      <ul>
        {TOPICOS.map((t) => (
          <li key={t.id}>
            <a className="bloco" href={`#${t.hash}`}>
              <span className="bloco-icone" aria-hidden="true"><Icone nome={t.icone} tamanho={22} /></span>
              <span className="bloco-nome">{t.nome}</span>
              <span className="bloco-desc">{t.desc}</span>
              <span className="bloco-meta">{meta[t.id]}<Icone nome="direita" tamanho={16} /></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Novidades() {
  const { destaques, porId } = useApp()
  const nov = destaques.novidade
  const itens = [
    { c: porId[nov.conteudoId], rotulo: nov.rotulo, texto: nov.texto },
    ...destaques.filaEditorial.map((id) => ({ c: porId[id] })),
  ]
  return (
    <section className="novidades" aria-labelledby="novidades-titulo">
      <div className="secao-cab">
        <h2 id="novidades-titulo" className="titulo-secao">Novidades e destaques</h2>
        <a className="link-seta" href="#biblioteca">Ver biblioteca <Icone nome="direita" tamanho={16} /></a>
      </div>
      <ul className="lista-simples">
        {itens.map(({ c, rotulo, texto }) => (
          <li key={c.id}>
            <a href={`#conteudo-${c.id}`}>
              <IconeFormato formato={c.formato} categoria={c.categoria} />
              <span className="ls-corpo">
                {rotulo && <span className="selo selo-destaque">{rotulo}</span>}
                <strong>{c.titulo}</strong>
                <small>{texto ?? c.descricao}</small>
              </span>
              <span className="ls-meta">{c.formato}<br />Versão {c.versao} · {formatarData(c.atualizadoEm)}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Apoio() {
  const { destaques, porId } = useApp()
  const [aberta, setAberta] = useState(false)
  const faq = FAQS.find((f) => f.id === destaques.duvida.faqId)
  const cInt = porId[destaques.interativo.conteudoId]
  return (
    <aside className="apoio" aria-label="Apoio rápido">
      <section className="apoio-bloco">
        <h2>Dúvida em destaque</h2>
        <div className={`faq-item faq-mini${aberta ? ' aberta' : ''}`}>
          <h3>
            <button type="button" aria-expanded={aberta} aria-controls="apoio-faq-resp" onClick={() => setAberta(!aberta)}>
              <span>{faq.pergunta}</span><Icone nome="baixo" className="faq-seta" />
            </button>
          </h3>
          <div id="apoio-faq-resp" className="faq-resp" hidden={!aberta}><p>{faq.resposta}</p></div>
        </div>
        <a className="link-seta" href="#faq">Todas as dúvidas <Icone nome="direita" tamanho={16} /></a>
      </section>
      <section className="apoio-bloco">
        <h2>Sua opinião</h2>
        <p>Já fez o treinamento <strong>{cInt.titulo}</strong>? Conte como foi em menos de um minuto.</p>
        <div className="linha-botoes">
          <a className="btn btn-sec btn-p" href="#reacao">Avaliar treinamento</a>
          <a className="link-seta" href="#conteudo-jogo-etapas">Jogo rápido <Icone nome="direita" tamanho={16} /></a>
        </div>
      </section>
    </aside>
  )
}

export default function Inicio() {
  const nome = CONFIG.perfilDemo.nome.split(' ')[0]
  return (
    <div className="inicio">
      <header className="saudacao">
        <h1 id="titulo-pagina" tabIndex={-1}>Olá, {nome}</h1>
        <p>Encontre aqui os conteúdos para aprender, consultar e evoluir.</p>
      </header>
      <Retomada />
      <Blocos />
      <div className="inicio-baixo">
        <Novidades />
        <Apoio />
      </div>
      <footer className="rodape">
        <Assinatura tamanho={28} sub={false} />
        <p>{CONFIG.rodape} · Protótipo de demonstração: nomes, materiais, datas e avaliações são fictícios.</p>
      </footer>
    </div>
  )
}

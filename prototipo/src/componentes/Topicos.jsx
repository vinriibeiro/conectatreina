import { useRef } from 'react'
import Icone, { IconeTopico } from './Icone.jsx'
import { ATIVIDADES, DICAS_SEMANAIS, FAQS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { dicaVigente } from '../logica.js'
import { TOPICOS, TOPICOS_POR_ID } from '../topicos.js'

export function CabecalhoTopico({ topico, titulo, descricao, children }) {
  const t = TOPICOS_POR_ID[topico]
  return (
    <header className="topico-cabecalho" data-tom={t.tom}>
      <div className="topico-intro">
        <IconeTopico topico={t} tamanho={26} />
        <div>
          <h1 id="titulo-pagina" tabIndex={-1}>{titulo ?? t.nome}</h1>
          <p>{descricao ?? t.desc}</p>
        </div>
      </div>
      {children && <div className="topico-cab-lateral">{children}</div>}
    </header>
  )
}

export function TopicosRelacionados({ atual }) {
  const topico = TOPICOS_POR_ID[atual]
  if (!topico) return null
  return (
    <nav className="topicos-relacionados" aria-label="Tópicos relacionados">
      <h2>Continue explorando</h2>
      <ul>
        {topico.relacionados.map((id) => {
          const t = TOPICOS_POR_ID[id]
          return <li key={id}><a href={`#${t.hash}`} data-tom={t.tom}><IconeTopico topico={t} tamanho={17} /> {t.nome} <Icone nome="direita" tamanho={15} /></a></li>
        })}
      </ul>
    </nav>
  )
}

function previsualizar({ conteudos, trilhas, porId, destaques }) {
  const material = (c) => [`conteudo-${c.id}`, c.titulo, `${c.formato} · ${c.duracao}`]
  const materiais = (ids) => ids.map((id) => porId[id]).filter(Boolean).slice(0, 2).map(material)
  const atividades = conteudos.filter((c) => c.recurso.tipo === 'atividade')
  const faq = FAQS.find((f) => f.id === destaques.duvida.faqId)
  const dica = dicaVigente(DICAS_SEMANAIS).atual
  const referencias = [...new Set([destaques.novidade.conteudoId, ...destaques.filaEditorial])]

  return {
    // Só as próximas três trilhas ainda abertas, para a prévia não esticar a grade de tópicos.
    trilhas: [...trilhas.filter((t) => t.feitas < t.total), ...trilhas.filter((t) => t.feitas >= t.total)].slice(0, 3)
      .map((t) => [`trilha-${t.id}`, t.nome, `${t.feitas} de ${t.total} etapas concluídas`]),
    biblioteca: materiais(referencias),
    videos: conteudos.filter((c) => c.recurso.tipo === 'video').slice(0, 2).map(material),
    pratica: atividades.filter((c) => ['quiz', 'jogo'].includes(ATIVIDADES[c.recurso.atividadeId]?.tipo)).slice(0, 2).map(material),
    provas: atividades.filter((c) => ATIVIDADES[c.recurso.atividadeId]?.tipo === 'prova').slice(0, 2).map(material),
    faq: [['faq', faq.pergunta, 'Pergunta em destaque'], ...materiais([faq.conteudoId])],
    interacao: [
      ['mural', 'Mural da turma', 'Responda ao desafio com post-its'],
      ['calendario', 'Calendário de treinamento', 'Eventos e publicações'],
      ['sugestoes', 'Sugira um tema', 'Espaço de sugestões'],
    ],
    pausa: [['pausa', dica.titulo, 'Dica da semana']],
  }
}

export function ExplorarTopicos({ selecionado, aoSelecionar }) {
  const app = useApp()
  const abaRef = useRef([])
  const previaRef = useRef(null)
  const previsoes = previsualizar(app)
  const ativo = TOPICOS_POR_ID[selecionado]
  const novidade = app.destaques.novidade

  const navegar = (e, indice) => {
    const colunas = getComputedStyle(e.currentTarget.parentElement).gridTemplateColumns.split(' ').length
    const alvos = { ArrowLeft: indice - 1, ArrowRight: indice + 1, ArrowUp: indice - colunas, ArrowDown: indice + colunas, Home: 0, End: TOPICOS.length - 1 }
    if (alvos[e.key] === undefined) return
    e.preventDefault()
    const proximo = (alvos[e.key] + TOPICOS.length) % TOPICOS.length
    aoSelecionar(TOPICOS[proximo].id)
    abaRef.current[proximo]?.focus()
  }

  const abrirPrevia = (t, hash) => {
    if (!hash.startsWith('conteudo-')) return
    app.setOrigem({ tela: t.id, hash: t.hash })
  }

  const selecionar = (e, id) => {
    aoSelecionar(id)
    if (!e.detail || !window.matchMedia('(max-width: 720px)').matches) return
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => previaRef.current?.scrollIntoView({ block: 'nearest', behavior: reduzir ? 'auto' : 'smooth' }))
  }

  return (
    <section className="explorador" aria-labelledby="explorador-titulo">
      <div className="explorador-cab">
        <h2 id="explorador-titulo" tabIndex={-1}>Explore por tópico</h2>
        <a className="abertura-novidade" href={`#conteudo-${novidade.conteudoId}`}>
          <Icone nome="sino" tamanho={17} />
          <span><strong>Novidade</strong> {novidade.rotulo}</span>
          <Icone nome="direita" tamanho={16} />
        </a>
      </div>
      <div className="explorador-grade">
        <div className="explorador-abas" role="tablist" aria-labelledby="explorador-titulo">
          {TOPICOS.map((t, indice) => (
            <button key={t.id} ref={(el) => { abaRef.current[indice] = el }} type="button" role="tab"
              id={`topico-aba-${t.id}`} aria-controls={`topico-painel-${t.id}`} aria-selected={t === ativo}
              tabIndex={t === ativo ? 0 : -1} className="topico-aba" data-tom={t.tom}
              onClick={(e) => selecionar(e, t.id)} onKeyDown={(e) => navegar(e, indice)}>
              <IconeTopico topico={t} />
              <span>{t.nome}</span>
              <Icone nome="direita" tamanho={16} className="topico-aba-seta" />
            </button>
          ))}
        </div>
        <div className="explorador-previas" ref={previaRef} data-tom={ativo.tom}>
          {TOPICOS.map((t) => (
            <div key={t.id} className="topico-previa" role="tabpanel" hidden={t !== ativo}
              id={`topico-painel-${t.id}`} aria-labelledby={`topico-aba-${t.id}`} data-tom={t.tom}>
              <div className="topico-previa-cab">
                <IconeTopico topico={t} tamanho={19} />
                <div><h3>{t.nome}</h3><p>{t.desc}</p></div>
              </div>
              <ul className="topico-previa-links">
                {previsoes[t.id].map(([hash, nome, detalhe]) => (
                  <li key={hash}>
                    <a href={`#${hash}`} onClick={() => abrirPrevia(t, hash)}>
                      <span><small>{detalhe}</small><strong>{nome}</strong></span>
                      <Icone nome="direita" tamanho={16} />
                    </a>
                  </li>
                ))}
              </ul>
              <a className="topico-abrir" href={`#${t.hash}`}>{t.acao}{t.id === 'trilhas' && app.trilhas.length > 3 ? ` (${app.trilhas.length})` : ''} <Icone nome="seta" tamanho={17} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

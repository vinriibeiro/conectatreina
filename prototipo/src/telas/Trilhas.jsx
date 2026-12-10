import { useRef } from 'react'
import Icone from '../componentes/Icone.jsx'
import Rota from '../componentes/Rota.jsx'
import { CabecalhoPagina, IconeFormato, Metadados, Progresso, Selo, ir } from '../componentes/Comuns.jsx'
import { CabecalhoTopico } from '../componentes/Topicos.jsx'
import Visualizador from '../componentes/Visualizador.jsx'
import { useApp } from '../estado.jsx'
import { ROTULO_SITUACAO } from '../logica.js'

const rotuloBotao = (t) => (t.completa ? 'Rever trilha' : t.feitas === 0 ? 'Iniciar trilha' : 'Retomar trilha')

export function MinhasTrilhas() {
  const { trilhas, porId, selecionarEtapa } = useApp()
  const feitas = trilhas.reduce((total, t) => total + t.feitas, 0)
  const etapas = trilhas.reduce((total, t) => total + t.total, 0)
  return (
    <div className="pagina">
      <CabecalhoTopico topico="trilhas" descricao="Siga a Ambientação ou retome sua Capacitação Continuada de onde parou.">
        <p className="topico-contador"><strong>{feitas}/{etapas}</strong><span>etapas concluídas</span></p>
      </CabecalhoTopico>
      <div className="trilhas-lista">
        {trilhas.map((t) => {
          const formatos = [...new Set(t.etapas.map((e) => porId[e.conteudoId].formato))]
          return (
            <article key={t.id} className={`trilha-card tc-${t.categoria}`} data-tom={t.categoria === 'ambientacao' ? 'vermelho' : 'verde'}>
              <div className="trilha-card-cab">
                <Selo categoria={t.categoria}>{t.rotulo}</Selo>
                <h2><a href={`#trilha-${t.id}`}>{t.nome}</a></h2>
                <p>{t.descricao}</p>
              </div>
              <dl className="trilha-fatos">
                <div><dt>Duração estimada</dt><dd>{t.duracaoTotal} min</dd></div>
                <div><dt>Etapas</dt><dd>{t.total}</dd></div>
                <div><dt>Tipos de conteúdo</dt><dd>{formatos.join(', ')}</dd></div>
              </dl>
              <p className="trilha-proximo">
                <Icone nome={t.completa ? 'check' : 'trilhas'} tamanho={18} />
                <span>{t.atual ? <><strong>Próxima etapa</strong> · {t.atual.titulo}</> : <strong>Trilha concluída</strong>}</span>
              </p>
              <Rota trilha={t} tamanho="pequeno" duracao={false} max={5} />
              <div className="trilha-card-pe">
                <Progresso feitas={t.feitas} total={t.total} />
                <button type="button" className="btn btn-pri" onClick={() => { selecionarEtapa(t.id, (t.atual ?? t.etapas[0]).id); ir(`trilha-${t.id}`) }}>
                  {rotuloBotao(t)} <Icone nome="direita" />
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function Trilha({ id }) {
  const { trilhas, porId, selecaoDaTrilha, selecionarEtapa, concluirEtapa } = useApp()
  const t = trilhas.find((x) => x.id === id)
  const areaRef = useRef(null)
  const selId = t ? selecaoDaTrilha(t) : null
  if (!t) return <NaoEncontrada />
  const sel = t.etapas.find((e) => e.id === selId)
  const c = porId[sel.conteudoId]
  const proxima = t.atual
  const selecionar = (eid) => {
    selecionarEtapa(t.id, eid)
    setTimeout(() => areaRef.current?.focus({ preventScroll: false }), 0)
  }

  return (
    <div className="pagina pagina-trilha">
      <header className="trilha-capa" data-tom={t.categoria === 'ambientacao' ? 'vermelho' : 'verde'}>
        <div className="trilha-capa-txt">
          <Selo categoria={t.categoria}>{t.rotulo}</Selo>
          <h1 id="titulo-pagina" tabIndex={-1}>{t.nome}</h1>
          <p className="cab-desc">{t.descricao}</p>
        </div>
        <div className="trilha-capa-prog">
          <Progresso feitas={t.feitas} total={t.total} />
          <p className="leve">{t.completa ? 'Trilha concluída' : `Faltam cerca de ${t.duracaoRestante} min`}</p>
        </div>
      </header>

      <div className="trilha-corpo">
        <nav className="trilha-seq" aria-label="Sequência da trilha">
          <h2 className="trilha-seq-tit">Etapas</h2>
          <Rota trilha={t} selecionada={selId} onSelecionar={selecionar} tamanho="medio" />
        </nav>

        <section className="trilha-material" aria-labelledby="etapa-titulo" ref={areaRef} tabIndex={-1}>
          <div className="etapa-cab">
            <p className="etapa-sit">
              <span className={`pilula p-${sel.situacao}`}>{sel.concluida && <Icone nome="check" tamanho={14} />}{ROTULO_SITUACAO[sel.situacao]}</span>
              Etapa {sel.indice + 1} de {t.total} · {sel.duracao}
            </p>
            <h2 id="etapa-titulo">{sel.titulo}</h2>
            <p className="etapa-desc">{c.descricao}</p>
            <details className="ficha">
              <summary>
                <IconeFormato formato={c.formato} categoria={c.categoria} />
                <span><strong>{c.titulo}</strong><small>{c.formato} · Versão {c.versao} · Ficha do material</small></span>
                <Icone nome="baixo" className="ficha-seta" />
              </summary>
              <Metadados c={c} />
              <a className="link-seta" href={`#conteudo-${c.id}`}>Abrir o material em página própria <Icone nome="direita" tamanho={16} /></a>
            </details>
          </div>

          <div className="etapa-conteudo"><Visualizador c={c} /></div>

          {sel.complementos?.length > 0 && (
            <div className="complementos">
              <h3>Para aprofundar</h3>
              <ul>{sel.complementos.map((cid) => {
                const x = porId[cid]
                return <li key={cid}><IconeFormato formato={x.formato} categoria={x.categoria} /><a href={`#conteudo-${cid}`}>{x.titulo}</a><span className="leve">{x.formato} · {x.duracao}</span></li>
              })}</ul>
            </div>
          )}

          <div className="etapa-acoes" aria-live="polite">
            {sel.situacao === 'atual' && (
              <>
                <button type="button" className="btn btn-ok-forte btn-grande" onClick={() => { concluirEtapa(t.id, sel.id); setTimeout(() => document.querySelector('.etapa-acoes .btn')?.focus(), 0) }}>
                  <Icone nome="check" /> Concluir etapa
                </button>
                <span className="leve">Marca esta etapa como concluída e libera a próxima.</span>
              </>
            )}
            {sel.situacao === 'concluida' && (
              <>
                <p className="etapa-feita"><Icone nome="check" /> Etapa concluída</p>
                {proxima
                  ? <button type="button" className="btn btn-pri btn-grande" onClick={() => selecionar(proxima.id)}>
                      Abrir próxima etapa: {proxima.titulo} <Icone nome="direita" />
                    </button>
                  : <a className="btn btn-pri" href="#inicio">Trilha concluída · voltar ao Início</a>}
              </>
            )}
            {sel.situacao === 'futura' && (
              <>
                <p className="leve">Disponível para leitura. Para concluir, siga a ordem da trilha.</p>
                <button type="button" className="btn btn-sec" onClick={() => selecionar(proxima.id)}>Ir para a etapa atual: {proxima.titulo}</button>
              </>
            )}
          </div>
        </section>

      </div>
    </div>
  )
}

export function NaoEncontrada() {
  return (
    <div className="pagina">
      <CabecalhoPagina titulo="Página não encontrada" descricao="O endereço não corresponde a nenhuma tela desta demonstração." />
      <a className="btn btn-pri" href="#inicio">Voltar ao Início</a>
    </div>
  )
}

import Icone from '../componentes/Icone.jsx'
import { CabecalhoTopico } from '../componentes/Topicos.jsx'
import { useApp } from '../estado.jsx'
import { formatarData } from '../logica.js'

const FILTROS_VIDEO = [['todos', 'Todos'], ['pendentes', 'Para assistir'], ['vistos', 'Assistidos']]

export default function Videos() {
  const { conteudos, progresso, filtroVideos: filtro, setFiltroVideos: setFiltro } = useApp()
  const videos = conteudos.filter((c) => c.recurso.tipo === 'video').map((c) => ({ ...c, visto: progresso.vistos.includes(c.id) }))
  const vistos = videos.filter((c) => c.visto).length
  const exibidos = filtro === 'todos' ? videos : videos.filter((c) => c.visto === (filtro === 'vistos'))

  return (
    <div className="pagina">
      <CabecalhoTopico topico="videos" descricao="Assista às miniaulas com legenda ou consulte a transcrição completa.">
        <p className="topico-contador"><strong>{vistos}/{videos.length}</strong><span>vídeos assistidos</span></p>
      </CabecalhoTopico>
      <div className="filtros-rapidos filtro-videos" role="group" aria-label="Status dos vídeos">
        {FILTROS_VIDEO.map(([id, nome]) => (
          <button type="button" className="chip" key={id} onClick={() => setFiltro(id)} aria-pressed={filtro === id}>{nome}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{exibidos.length} vídeos na lista</p>
      {exibidos.length ? (
        <ul className="videos">
          {exibidos.map((c) => (
            <li key={c.id} className="video-card">
              <a href={`#conteudo-${c.id}`} className="video-link" aria-labelledby={`titulo-${c.id}`}>
                <span className="video-capa" aria-hidden="true">
                  <span className="video-capa-tema">{c.tema}</span>
                  <span className="video-capa-play"><Icone nome="play" tamanho={24} /></span>
                  <span className="video-capa-dur">{c.duracao}</span>
                </span>
                <div className="video-info">
                  <div className="video-info-status">
                    <span className="leve">{c.recurso.externo
                      ? <><Icone nome="video" tamanho={16} /> Vídeo original</>
                      : <><Icone nome="legenda" tamanho={16} /> Com transcrição</>}</span>
                    <span className={c.visto ? 'ok' : 'leve'}>{c.visto && <Icone nome="check" tamanho={14} />}{c.visto ? 'Visto' : 'Para assistir'}</span>
                  </div>
                  <h2 id={`titulo-${c.id}`}>{c.titulo}</h2>
                  <p>{c.descricao}</p>
                  <p className="item-meta">
                    <span>{c.recurso.externo ? c.recurso.externo.onde : `${c.recurso.cenas.length} partes`}</span><span>Atualizado em {formatarData(c.atualizadoEm)}</span>
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="vazio">
          <Icone nome="video" tamanho={28} />
          <strong>{filtro === 'vistos' ? 'Nenhum vídeo marcado como visto' : 'Você está em dia com os vídeos'}</strong>
          <button type="button" className="btn btn-sec" onClick={() => setFiltro('todos')}>Ver todos os vídeos</button>
        </div>
      )}
    </div>
  )
}

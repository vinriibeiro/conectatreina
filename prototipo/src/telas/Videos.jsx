import Icone from '../componentes/Icone.jsx'
import { CabecalhoPagina } from '../componentes/Comuns.jsx'
import { useApp } from '../estado.jsx'
import { formatarData } from '../logica.js'

export default function Videos() {
  const { conteudos, progresso } = useApp()
  const videos = conteudos.filter((c) => c.recurso.tipo === 'video')
  return (
    <div className="pagina">
      <CabecalhoPagina titulo="Vídeos e tutoriais" descricao="Miniaulas curtas com controles de reprodução, legendas e transcrição completa." />
      <ul className="videos">
        {videos.map((c) => {
          const visto = progresso.vistos.includes(c.id)
          const cenas = c.recurso.cenas
          return (
            <li key={c.id} className="video-card">
              <a href={`#conteudo-${c.id}`} className="video-capa" aria-hidden="true" tabIndex={-1}>
                <span className="video-capa-play"><Icone nome="play" tamanho={26} /></span>
                <span className="video-capa-dur">{c.duracao}</span>
              </a>
              <div className="video-info">
                <h2><a href={`#conteudo-${c.id}`}>{c.titulo}</a></h2>
                <p>{c.descricao}</p>
                <p className="item-meta">
                  <span><Icone nome="relogio" tamanho={14} /> {c.duracao}</span><span>{c.tema}</span>
                  <span>{cenas.length} partes com transcrição</span><span>Atualizado em {formatarData(c.atualizadoEm)}</span>
                  {visto && <span className="ok"><Icone nome="check" tamanho={14} /> Visto</span>}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

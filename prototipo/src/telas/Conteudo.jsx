import Icone from '../componentes/Icone.jsx'
import { Metadados, Selo, ir } from '../componentes/Comuns.jsx'
import Visualizador from '../componentes/Visualizador.jsx'
import { useApp } from '../estado.jsx'
import { NaoEncontrada } from './Trilhas.jsx'
import { AcoesApresentacao } from './Apresentacoes.jsx'

const VOLTAR = {
  inicio: ['inicio', 'Voltar ao Início'],
  biblioteca: ['biblioteca', 'Voltar à busca'],
  trilhas: ['trilhas', 'Voltar a Minhas trilhas'],
  videos: ['videos', 'Voltar aos vídeos'],
  pratica: ['pratica', 'Voltar aos quizzes e jogos'],
  provas: ['provas', 'Voltar a Provas e avaliações'],
  faq: ['faq', 'Voltar às dúvidas frequentes'],
  interacao: ['interacao', 'Voltar ao Espaço de interação'],
  catalogo: ['catalogo', 'Voltar ao catálogo'],
  pausa: ['pausa', 'Voltar ao Pausa para Cuidar'],
  apresentacoes: ['apresentacoes', 'Voltar às apresentações'],
  apresentacao: ['apresentacoes', 'Voltar às apresentações'],
}

export default function Conteudo({ id }) {
  const { porId, origem, trilhaDoConteudo, biblioteca, selecionarEtapa } = useApp()
  const c = porId[id]
  if (!c) return <NaoEncontrada />
  const naTrilha = trilhaDoConteudo(id)
  let voltar = VOLTAR[origem?.tela] ?? ['biblioteca', 'Ir para a Biblioteca']
  if (origem?.tela === 'trilha') voltar = [origem.hash, 'Voltar à trilha']
  const consulta = origem?.tela === 'biblioteca' && biblioteca.consulta

  return (
    <div className="pagina pagina-conteudo">
      <a className="voltar" href={`#${voltar[0]}`}><Icone nome="esquerda" /> {voltar[1]}{consulta ? ` “${consulta}”` : ''}</a>
      <header className="cont-cab">
        <p className="cont-selos"><Selo categoria={c.categoria} /><span className="selo selo-neutro">{c.formato}</span><span className="selo selo-neutro">Versão {c.versao}</span></p>
        <h1 id="titulo-pagina" tabIndex={-1}>{c.titulo}</h1>
        <p className="cab-desc">{c.descricao}</p>
        {naTrilha && (
          <p className="cont-trilha">
            <Icone nome="trilhas" tamanho={18} />
            Faz parte da {naTrilha.trilha.rotulo}, etapa {naTrilha.etapa.indice + 1}: {naTrilha.etapa.titulo}.
            <button type="button" className="link" onClick={() => { selecionarEtapa(naTrilha.trilha.id, naTrilha.etapa.id); ir(`trilha-${naTrilha.trilha.id}`) }}>
              Abrir na trilha
            </button>
          </p>
        )}
        <AcoesApresentacao c={c} />
      </header>
      <div className="cont-corpo">
        <section className="cont-material" aria-label="Material">
          <Visualizador c={c} />
        </section>
        <aside className="cont-meta" aria-labelledby="meta-titulo">
          <h2 id="meta-titulo">Informações do material</h2>
          <Metadados c={c} />
          <p className="leve">ID no catálogo: <code>{c.id}</code></p>
        </aside>
      </div>
    </div>
  )
}

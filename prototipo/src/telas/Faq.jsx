import Icone from '../componentes/Icone.jsx'
import { CabecalhoTopico } from '../componentes/Topicos.jsx'
import { ListaFaq } from '../componentes/Visualizador.jsx'
import { FAQS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { normalizar } from '../logica.js'

export default function Faq() {
  const { destaques, porId, buscaFaq: consulta, setBuscaFaq: setConsulta } = useApp()
  const termos = normalizar(consulta).split(/\s+/).filter(Boolean)
  const perguntas = FAQS.filter((faq) => {
    const texto = normalizar(`${faq.pergunta} ${faq.resposta} ${porId[faq.conteudoId]?.titulo ?? ''}`)
    return termos.every((termo) => texto.includes(termo))
  })

  return (
    <div className="pagina">
      <CabecalhoTopico topico="faq" descricao="Consulte dúvidas da operação e abra o material relacionado à resposta." />
      <div className="faq-area">
        <section className="secao faq-pesquisa" aria-labelledby="faq-resultados">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="busca-faq" className="sr-only">Buscar nas perguntas frequentes</label>
            <div className="campo-busca">
              <Icone nome="busca" />
              <input id="busca-faq" type="search" value={consulta} placeholder="Buscar por assunto ou palavra"
                onChange={(e) => setConsulta(e.target.value)} autoComplete="off" />
              {consulta && <button type="button" className="btn-icone" onClick={() => setConsulta('')} aria-label="Limpar termo de busca"><Icone nome="x" /></button>}
            </div>
          </form>
          <h2 id="faq-resultados" className="faq-resultados" aria-live="polite">
            {perguntas.length} {perguntas.length === 1 ? 'pergunta' : 'perguntas'}
          </h2>
          {perguntas.length ? (
            <ListaFaq ids={perguntas.map((f) => f.id)} abertaInicial={destaques.duvida.faqId} />
          ) : (
            <div className="vazio">
              <strong>Nenhuma pergunta encontrada</strong>
              <p>Tente buscar por outra palavra.</p>
              <button type="button" className="btn btn-sec" onClick={() => setConsulta('')}>Limpar busca</button>
            </div>
          )}
        </section>
        <aside className="secao faq-apoio" aria-labelledby="faq-apoio">
          <Icone nome="sugestao" tamanho={25} />
          <h2 id="faq-apoio">Tem outra dúvida?</h2>
          <p>Consulte os guias da Biblioteca ou sugira um assunto para os próximos treinamentos.</p>
          <a className="link-seta" href="#biblioteca">Consultar materiais <Icone nome="direita" tamanho={16} /></a>
          <a className="link-seta" href="#sugestoes">Sugerir um tema <Icone nome="direita" tamanho={16} /></a>
        </aside>
      </div>
    </div>
  )
}

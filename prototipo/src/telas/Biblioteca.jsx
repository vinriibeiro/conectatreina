import { useEffect, useRef, useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { CabecalhoPagina, ItemConteudo } from '../componentes/Comuns.jsx'
import { useApp } from '../estado.jsx'
import { FACETAS, FILTROS_VAZIOS, filtrarConteudos, opcoesFaceta, totalFiltros } from '../logica.js'

// Um filtro por menu suspenso: fecha com Escape ou clique fora e devolve o foco ao botão.
function MenuFiltro({ faceta, opcoes, marcados, alternar }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useRef(null)
  const botao = useRef(null)
  useEffect(() => {
    if (!aberto) return undefined
    const fora = (e) => { if (!caixa.current?.contains(e.target)) setAberto(false) }
    const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setAberto(false); botao.current?.focus() } }
    document.addEventListener('mousedown', fora)
    caixa.current.addEventListener('keydown', tecla)
    const el = caixa.current
    return () => { document.removeEventListener('mousedown', fora); el?.removeEventListener('keydown', tecla) }
  }, [aberto])
  const id = `filtro-${faceta.id}`
  return (
    <div className={`filtro${marcados.length ? ' ativo' : ''}`} ref={caixa}>
      <button type="button" className="filtro-botao" ref={botao} aria-expanded={aberto} aria-controls={id} onClick={() => setAberto(!aberto)}>
        {faceta.nome}{marcados.length > 0 && <span className="filtro-n">{marcados.length}</span>}
        <Icone nome="baixo" tamanho={16} className="filtro-seta" />
      </button>
      {aberto && (
        <fieldset className="filtro-menu" id={id}>
          <legend className="sr-only">Filtrar por {faceta.nome.toLowerCase()}</legend>
          {opcoes.map((o) => {
            const m = marcados.includes(o.valor)
            return (
              <label key={o.valor} className={`faceta-op${o.total === 0 && !m ? ' vazia' : ''}`}>
                <input type="checkbox" checked={m} onChange={() => alternar(faceta.id, o.valor)} />
                <span>{o.valor}</span><span className="faceta-n" aria-label={`${o.total} materiais`}>{o.total}</span>
              </label>
            )
          })}
        </fieldset>
      )}
    </div>
  )
}

export default function Biblioteca() {
  const { conteudos, biblioteca, setBiblioteca, progresso } = useApp()
  const { consulta, filtros } = biblioteca
  const resultados = filtrarConteudos(conteudos, consulta, filtros)
  const nFiltros = totalFiltros(filtros)

  const setConsulta = (v) => setBiblioteca((b) => ({ ...b, consulta: v }))
  const alternar = (faceta, valor) => setBiblioteca((b) => {
    const atual = b.filtros[faceta]
    return { ...b, filtros: { ...b.filtros, [faceta]: atual.includes(valor) ? atual.filter((v) => v !== valor) : [...atual, valor] } }
  })
  const limparTudo = () => setBiblioteca({ consulta: '', filtros: FILTROS_VAZIOS })
  const ativos = FACETAS.flatMap((f) => filtros[f.id].map((v) => ({ f, v })))

  return (
    <div className="pagina">
      <CabecalhoPagina titulo="Biblioteca de materiais"
        descricao="Guias, PDFs, apresentações, roteiros, FAQs, vídeos e documentos de consulta em um só lugar." />

      <div className="bib-controles">
        <form className="busca-bib" role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="busca-biblioteca" className="sr-only">Buscar por título, tema, palavra-chave ou descrição</label>
          <div className="campo-busca">
            <Icone nome="busca" />
            <input id="busca-biblioteca" type="search" value={consulta} placeholder="Buscar por título, tema ou palavra-chave"
              onChange={(e) => setConsulta(e.target.value)} autoComplete="off" />
            {consulta && <button type="button" className="btn-icone" onClick={() => setConsulta('')} aria-label="Limpar busca"><Icone nome="x" /></button>}
          </div>
        </form>
        <div className="filtros" role="group" aria-label="Filtros">
          <span className="filtros-rot"><Icone nome="filtro" tamanho={18} /> Filtrar</span>
          {FACETAS.map((f) => (
            <MenuFiltro key={f.id} faceta={f} opcoes={opcoesFaceta(conteudos, consulta, filtros, f.id)} marcados={filtros[f.id]} alternar={alternar} />
          ))}
        </div>
      </div>

      <section className="bib-resultados" aria-labelledby="contagem">
        <div className="bib-barra">
          <h2 id="contagem" aria-live="polite">{resultados.length} {resultados.length === 1 ? 'material' : 'materiais'}
            {consulta && <span className="leve"> para “{consulta}”</span>}</h2>
          {ativos.length > 0 && (
            <ul className="chips" aria-label="Filtros aplicados">
              {ativos.map(({ f, v }) => (
                <li key={f.id + v}>
                  <button type="button" className="chip" onClick={() => alternar(f.id, v)} aria-label={`Remover filtro ${f.nome}: ${v}`}>
                    {v} <Icone nome="x" tamanho={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {(nFiltros > 0 || consulta) && <button type="button" className="link" onClick={limparTudo}>Limpar tudo</button>}
        </div>
        {resultados.length ? (
          <div className="lista-itens">
            {resultados.map((c) => <ItemConteudo key={c.id} c={c} visto={progresso.vistos.includes(c.id)} />)}
          </div>
        ) : (
          <div className="vazio">
            <Icone nome="busca" tamanho={32} />
            <h3>Nenhum material encontrado</h3>
            <p>{consulta ? `Não há materiais para “${consulta}”` : 'Não há materiais'}{nFiltros ? ' com os filtros aplicados' : ''}. Tente outro termo, como “chamado” ou “turno”.</p>
            <div className="linha-botoes">
              <button type="button" className="btn btn-pri" onClick={limparTudo}>Limpar busca e filtros</button>
              <a className="btn btn-sec" href="#sugestoes">Sugerir este tema</a>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

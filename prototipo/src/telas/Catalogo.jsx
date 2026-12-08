import { useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { AvisoSimulacao, CabecalhoPagina } from '../componentes/Comuns.jsx'
import { CONTEUDOS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { formatarData } from '../logica.js'

function Novidade() {
  const { destaques, conteudos, definirNovidade, anunciar } = useApp()
  const [v, setV] = useState(destaques.novidade)
  const mudou = JSON.stringify(v) !== JSON.stringify(destaques.novidade)
  return (
    <form className="form cat-novidade" onSubmit={(e) => { e.preventDefault(); definirNovidade(v); anunciar('Novidade do mês atualizada no Início.') }}>
      <div className="campo">
        <label htmlFor="nov-conteudo">Material em destaque</label>
        <select id="nov-conteudo" value={v.conteudoId} onChange={(e) => setV({ ...v, conteudoId: e.target.value })}>
          {conteudos.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
        </select>
      </div>
      <div className="campo">
        <label htmlFor="nov-rotulo">Rótulo</label>
        <input id="nov-rotulo" type="text" value={v.rotulo} onChange={(e) => setV({ ...v, rotulo: e.target.value })} />
      </div>
      <div className="campo">
        <label htmlFor="nov-texto">Texto</label>
        <textarea id="nov-texto" rows="2" value={v.texto} onChange={(e) => setV({ ...v, texto: e.target.value })} />
      </div>
      <div className="linha-botoes">
        <button type="submit" className="btn btn-pri" disabled={!mudou}>Publicar no Início</button>
        <a className="link" href="#inicio">Ver o Início</a>
      </div>
    </form>
  )
}

function LinhaConteudo({ c }) {
  const { editarConteudo, desfazerConteudo, edicoes, anunciar } = useApp()
  const [editando, setEditando] = useState(false)
  const [v, setV] = useState({ titulo: c.titulo, versao: c.versao })
  const alterado = !!edicoes.conteudos[c.id]
  const original = CONTEUDOS.find((x) => x.id === c.id)
  if (editando) {
    return (
      <tr className="editando">
        <td data-l="ID"><code>{c.id}</code></td>
        <td colSpan={4} data-l="Edição">
          <form className="cat-edicao" onSubmit={(e) => {
            e.preventDefault()
            if (!v.titulo.trim() || !v.versao.trim()) return
            editarConteudo(c.id, { titulo: v.titulo.trim(), versao: v.versao.trim() })
            setEditando(false); anunciar(`“${v.titulo.trim()}” atualizado em todo o protótipo.`)
          }}>
            <label htmlFor={`t-${c.id}`}>Título</label>
            <input id={`t-${c.id}`} type="text" value={v.titulo} required onChange={(e) => setV({ ...v, titulo: e.target.value })} />
            <label htmlFor={`v-${c.id}`}>Versão</label>
            <input id={`v-${c.id}`} type="text" value={v.versao} required className="curto" onChange={(e) => setV({ ...v, versao: e.target.value })} />
            <button type="submit" className="btn btn-pri">Salvar</button>
            <button type="button" className="btn btn-sec" onClick={() => { setV({ titulo: c.titulo, versao: c.versao }); setEditando(false) }}>Cancelar</button>
          </form>
        </td>
      </tr>
    )
  }
  return (
    <tr>
      <td data-l="ID"><code>{c.id}</code></td>
      <td data-l="Título"><a href={`#conteudo-${c.id}`}>{c.titulo}</a>{alterado && <span className="selo selo-amarelo">Alterado</span>}</td>
      <td data-l="Versão" className="nowrap">{c.versao}</td>
      <td data-l="Atualização" className="nowrap">{formatarData(c.atualizadoEm)}</td>
      <td data-l="Ações" className="cat-acoes">
        <button type="button" className="btn-icone" onClick={() => { setV({ titulo: c.titulo, versao: c.versao }); setEditando(true) }} aria-label={`Editar ${c.titulo}`}><Icone nome="editar" /></button>
        {alterado && <button type="button" className="btn-icone" onClick={() => { desfazerConteudo(c.id); anunciar(`Restaurado: ${original.titulo}.`) }} aria-label={`Desfazer alterações de ${c.titulo}`}><Icone nome="reiniciar" /></button>}
      </td>
    </tr>
  )
}

export default function Catalogo({ aoReiniciar }) {
  const { conteudos } = useApp()
  return (
    <div className="pagina">
      <CabecalhoPagina titulo="Catálogo e destaques" rotulo="Equipe de Treinamento"
        descricao="Cada material tem um ID estável. Trilhas, busca, detalhe e destaques leem o mesmo item: alterar o título ou a versão aqui muda todos os lugares de uma vez.">
        <button type="button" className="btn btn-sec" onClick={aoReiniciar}><Icone nome="reiniciar" /> Reiniciar demonstração</button>
      </CabecalhoPagina>
      <AvisoSimulacao>Nesta demonstração, as alterações ficam só neste navegador. No piloto, seguem o fluxo produção → conferência técnica → aprovação → publicação → revisão.</AvisoSimulacao>
      <section className="secao" aria-labelledby="cat-nov">
        <h2 id="cat-nov">Novidades do mês</h2>
        <p className="leve">Substitui o texto entre colchetes do protótipo do PowerPoint.</p>
        <Novidade />
      </section>
      <section className="secao" aria-labelledby="cat-lista">
        <h2 id="cat-lista">Materiais ({conteudos.length})</h2>
        <div className="scroll">
          <table className="tabela stack">
            <thead><tr><th>ID</th><th>Título</th><th>Versão</th><th>Atualização</th><th><span className="sr-only">Ações</span></th></tr></thead>
            <tbody>{conteudos.map((c) => <LinhaConteudo key={c.id} c={c} />)}</tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

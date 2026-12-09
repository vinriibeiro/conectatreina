import { useRef, useState } from 'react'
import { Dialogo } from '../componentes/Comuns.jsx'
import Icone from '../componentes/Icone.jsx'
import { Simbolo } from '../componentes/Marca.jsx'
import { MURAL } from '../dados.js'
import { useApp } from '../estado.jsx'
import '../mural.css'

function validarTexto({ currentTarget: campo }) {
  campo.setCustomValidity(campo.value && !campo.value.trim() ? 'Digite um texto antes de continuar.' : '')
}

function NovoPostIt({ categoria, aoFechar }) {
  const { publicarNoMural, anunciar } = useApp()

  function publicar(evento) {
    evento.preventDefault()
    const dados = new FormData(evento.currentTarget)
    publicarNoMural({ categoria: dados.get('categoria'), titulo: dados.get('titulo').trim(), texto: dados.get('texto').trim() })
    anunciar('Post-it publicado no mural.')
    aoFechar()
  }

  return (
    <Dialogo titulo="Novo post-it" aoFechar={aoFechar} acoes={<>
      <button type="button" className="btn btn-sec" onClick={aoFechar}>Cancelar</button>
      <button type="submit" form="form-post-it" className="btn btn-pri">Publicar post-it</button>
    </>}>
      <form className="form" id="form-post-it" onSubmit={publicar}>
        <div className="campo">
          <label htmlFor="post-it-categoria">Categoria</label>
          <select id="post-it-categoria" name="categoria" defaultValue={categoria} required>
            {MURAL.categorias.map((item) => <option key={item.id} value={item.id}>{item.nome}</option>)}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="post-it-titulo">Título</label>
          <input id="post-it-titulo" name="titulo" type="text" maxLength={80} onInput={validarTexto} required data-foco-inicial />
        </div>
        <div className="campo">
          <label htmlFor="post-it-texto">Mensagem</label>
          <textarea id="post-it-texto" name="texto" rows={4} maxLength={600} onInput={validarTexto} required />
        </div>
      </form>
    </Dialogo>
  )
}

function Conversa({ post, aoFechar }) {
  const { comentarNoMural } = useApp()

  function comentar(evento) {
    evento.preventDefault()
    const campo = evento.currentTarget.elements.comentario
    comentarNoMural(post.id, campo.value.trim())
    evento.currentTarget.reset()
    campo.focus()
  }

  return (
    <Dialogo titulo={post.titulo} aoFechar={aoFechar} acoes={<>
      <button type="button" className="btn btn-sec" onClick={aoFechar}>Fechar</button>
      <button type="submit" form="form-comentario" className="btn btn-pri">Publicar comentário</button>
    </>}>
      <p className="mural-texto">{post.texto}</p>
      <p className="leve">{post.autor}</p>
      <div className="mural-conversa" aria-live="polite">
        <h3>Comentários</h3>
        {post.comentarios.length ? (
          <ul aria-label="Comentários">
            {post.comentarios.map(({ id, autor, texto }) => (
              <li key={id}><strong>{autor}</strong><p className="mural-texto">{texto}</p></li>
            ))}
          </ul>
        ) : <p className="leve">Ainda não há comentários.</p>}
      </div>
      <form className="form" id="form-comentario" onSubmit={comentar}>
        <div className="campo">
          <label htmlFor="mural-comentario">Seu comentário</label>
          <textarea id="mural-comentario" name="comentario" rows={3} maxLength={400} onInput={validarTexto} required />
        </div>
      </form>
    </Dialogo>
  )
}

function CompartilharMural({ aoFechar }) {
  const url = new URL(window.location.href)
  url.hash = 'mural'
  const campo = useRef(null)
  const [aviso, setAviso] = useState('')

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url.href)
      setAviso('Link copiado.')
    } catch {
      campo.current?.focus()
      campo.current?.select()
      setAviso('O link está selecionado. Copie pelo menu do navegador ou pelo atalho do teclado.')
    }
  }

  return (
    <Dialogo titulo="Compartilhar mural" aoFechar={aoFechar} acoes={<>
      <button type="button" className="btn btn-sec" onClick={aoFechar}>Fechar</button>
      <button type="button" className="btn btn-pri" onClick={copiar}><Icone nome="link" tamanho={18} /> Copiar link</button>
    </>}>
      <p className="leve">{url.protocol === 'file:' ? 'Este link abre a cópia local neste computador.' : 'Este link abre o mural. Cada pessoa terá sua própria sessão de demonstração.'}</p>
      <div className="campo">
        <label htmlFor="mural-link">Link do mural</label>
        <input id="mural-link" type="text" ref={campo} value={url.href} onFocus={(evento) => evento.currentTarget.select()} readOnly data-foco-inicial />
      </div>
      <div className="mural-aviso-copia" role="status">{aviso}</div>
    </Dialogo>
  )
}

function PostIt({ post, aoComentar }) {
  const total = post.comentarios.length
  const acao = total ? `${total} ${total === 1 ? 'comentário' : 'comentários'}` : 'Comentar'
  return (
    <article className="post-it">
      <h4>{post.titulo}</h4>
      <p className="post-it-texto mural-texto">{post.texto}</p>
      <p className="post-it-autor">{post.autor}</p>
      <button type="button" className="post-it-comentar" aria-haspopup="dialog" aria-label={`${acao} em ${post.titulo}`}
        onClick={() => aoComentar(post.id)}>
        <Icone nome="interacao" tamanho={16} /> {acao}
      </button>
    </article>
  )
}

export default function Mural() {
  const { mural } = useApp()
  const [dialogo, setDialogo] = useState(null)
  const fechar = () => setDialogo(null)
  const abrirPost = (categoria) => setDialogo({ tipo: 'post', categoria })
  const abrirConversa = (id) => setDialogo({ tipo: 'comentarios', id })
  const postAtivo = mural.find((post) => post.id === dialogo?.id)

  return (
    <section className="mural" id="mural" aria-labelledby="mural-titulo">
      <header className="mural-cab">
        <div className="mural-identidade">
          <span className="mural-marca"><Simbolo tamanho={42} /></span>
          <div>
            <h2 id="mural-titulo">Mural da turma</h2>
            <p>Compartilhe respostas, ideias e aprendizados com a turma.</p>
          </div>
        </div>
        <div className="mural-acoes">
          <button type="button" className="btn btn-sec" aria-haspopup="dialog" onClick={() => setDialogo({ tipo: 'link' })}>
            <Icone nome="link" tamanho={18} /> Compartilhar
          </button>
          <button type="button" className="btn mural-publicar" aria-haspopup="dialog" onClick={() => abrirPost(MURAL.categorias[0].id)}>
            <Icone nome="adicionar" tamanho={18} /> Novo post-it
          </button>
        </div>
      </header>

      <div className="mural-desafio">
        <span className="mural-desafio-icone"><Icone nome="jogo" tamanho={23} /></span>
        <div>
          <p>Desafio da turma</p>
          <h3>{MURAL.desafio}</h3>
          <p>{MURAL.pergunta}</p>
        </div>
      </div>

      <div className="mural-grade">
        {MURAL.categorias.map((categoria) => {
          const posts = mural.filter((post) => post.categoria === categoria.id)
          return (
            <section key={categoria.id} className="mural-coluna" data-cor={categoria.cor} aria-labelledby={`mural-${categoria.id}`}>
              <div className="mural-coluna-cab">
                <span className="mural-coluna-icone"><Icone nome={categoria.icone} tamanho={17} /></span>
                <h3 id={`mural-${categoria.id}`}>{categoria.nome}</h3>
                <span className="mural-contagem">
                  {posts.length}<span className="sr-only"> {posts.length === 1 ? 'post-it' : 'post-its'}</span>
                </span>
              </div>
              {posts.map((post) => <PostIt key={post.id} post={post} aoComentar={abrirConversa} />)}
              <button type="button" className="mural-adicionar" aria-label={`Adicionar post-it em ${categoria.nome}`} aria-haspopup="dialog"
                onClick={() => abrirPost(categoria.id)}><Icone nome="adicionar" tamanho={17} /> Adicionar post-it</button>
            </section>
          )
        })}
      </div>
      <p className="mural-rodape"><Icone nome="info" tamanho={16} /> Demonstração. Post-its e comentários ficam disponíveis durante esta sessão.</p>

      {dialogo?.tipo === 'post' && <NovoPostIt categoria={dialogo.categoria} aoFechar={fechar} />}
      {postAtivo && <Conversa post={postAtivo} aoFechar={fechar} />}
      {dialogo?.tipo === 'link' && <CompartilharMural aoFechar={fechar} />}
    </section>
  )
}

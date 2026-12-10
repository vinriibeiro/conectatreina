import { useRef, useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { CabecalhoPagina, Dialogo, ir } from '../componentes/Comuns.jsx'
import { SlideModelo, capaDoConteudo } from '../componentes/Visualizador.jsx'
import { CATEGORIAS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { formatarData } from '../logica.js'
import { gerarPptx } from '../pptx.js'
import {
  ARQUIVO_MODELO, CONTEUDO_MODELO, TIPOS_SLIDE, conteudoDaApresentacao, nomeArquivo, novaApresentacao, pontosDoTexto, prepararImagem,
} from '../apresentacoes.js'
import modeloPptx from '../midia/modelo-apresentacao.pptx'

// Gera o .pptx no navegador, a partir do arquivo do modelo embutido no sistema.
async function baixarPptx(a) {
  const modelo = await (await fetch(modeloPptx)).arrayBuffer()
  const blob = await gerarPptx(modelo, a)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = nomeArquivo(a.titulo)
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

function BotaoBaixar({ apresentacao, rotulo = 'Baixar .pptx', classe = 'btn btn-sec' }) {
  const { anunciar } = useApp()
  const [gerando, setGerando] = useState(false)
  return (
    <button type="button" className={classe} disabled={gerando} onClick={async () => {
      setGerando(true)
      try { await baixarPptx(apresentacao); anunciar('Arquivo .pptx gerado no modelo padrão.') }
      catch { anunciar('Não foi possível gerar o arquivo .pptx neste navegador.') }
      finally { setGerando(false) }
    }}>
      <Icone nome="baixo" tamanho={18} /> {gerando ? 'Gerando…' : rotulo}
    </button>
  )
}

// Na página do material: o modelo pode ser baixado; as criadas podem ser editadas e baixadas.
export function AcoesApresentacao({ c }) {
  const { apresentacoes } = useApp()
  if (c.id === CONTEUDO_MODELO.id) {
    return (
      <p className="linha-botoes cont-apr">
        <a className="btn btn-sec" href={modeloPptx} download={ARQUIVO_MODELO}><Icone nome="baixo" tamanho={18} /> Baixar modelo (.pptx)</a>
        <a className="btn btn-sec" href="#apresentacao-nova"><Icone nome="adicionar" tamanho={18} /> Criar apresentação com este modelo</a>
      </p>
    )
  }
  const a = c.criadaNoSistema && apresentacoes.find((x) => x.id === c.id)
  if (!a) return null
  return (
    <p className="linha-botoes cont-apr">
      <a className="btn btn-sec" href={`#apresentacao-${a.id}`}><Icone nome="editar" tamanho={18} /> Editar</a>
      <BotaoBaixar apresentacao={a} />
    </p>
  )
}

const Miniatura = ({ children, rotulo }) => (
  <figure className="apr-mini">
    <div className="apr-quadro" aria-hidden="true"><div className="slides">{children}</div></div>
    {rotulo && <figcaption>{rotulo}</figcaption>}
  </figure>
)

export function ListaApresentacoes() {
  const { apresentacoes, excluirApresentacao, anunciar } = useApp()
  const [excluindo, setExcluindo] = useState(null)
  const r = CONTEUDO_MODELO.recurso
  return (
    <>
      <CabecalhoPagina rotulo="Equipe de Treinamento" titulo="Apresentações"
        descricao="Todas as apresentações de treinamento seguem o modelo padrão do ConectaTreina. Crie a sua aqui, salve no sistema e baixe em .pptx quando precisar.">
        <a className="btn btn-pri" href="#apresentacao-nova"><Icone nome="adicionar" tamanho={18} /> Nova apresentação</a>
      </CabecalhoPagina>

      <section className="secao apr-modelo" aria-labelledby="apr-modelo-tit">
        <div className="apr-modelo-txt">
          <h2 id="apr-modelo-tit">Modelo padrão</h2>
          <p>Capa e {r.slides.length} slides de conteúdo: {r.slides.map((s) => s.titulo).join(', ')}.</p>
          <p className="leve">Arquivo: {ARQUIVO_MODELO}</p>
          <div className="linha-botoes">
            <a className="btn btn-sec" href={modeloPptx} download={ARQUIVO_MODELO}><Icone nome="baixo" tamanho={18} /> Baixar modelo (.pptx)</a>
            <a className="link-seta" href={`#conteudo-${CONTEUDO_MODELO.id}`}>Ver o modelo slide a slide <Icone nome="direita" tamanho={16} /></a>
          </div>
        </div>
        <div className="apr-modelo-minis">
          <Miniatura rotulo="Capa"><SlideModelo capa={{ titulo: 'Título do treinamento', linhas: ['Instrutor: ______  |  Data: ______', 'Biblioteca Digital de Aprendizagem'] }} /></Miniatura>
          <Miniatura rotulo={r.slides[0].titulo}><SlideModelo s={r.slides[0]} numero={2} /></Miniatura>
        </div>
      </section>

      <section aria-labelledby="apr-minhas-tit" className="apr-lista-secao">
        <h2 id="apr-minhas-tit">Apresentações criadas <span className="leve">({apresentacoes.length})</span></h2>
        {apresentacoes.length === 0 ? (
          <div className="vazio">
            <Icone nome="apresentacao" tamanho={28} />
            <p><strong>Nenhuma apresentação criada ainda.</strong></p>
            <p className="leve">A nova apresentação já começa com capa, agenda, objetivos e encerramento do modelo.</p>
            <a className="btn btn-pri" href="#apresentacao-nova">Criar a primeira</a>
          </div>
        ) : (
          <ul className="apr-lista">
            {apresentacoes.map((a) => {
              const c = conteudoDaApresentacao(a)
              return (
                <li key={a.id} className="cartao apr-item">
                  <Miniatura rotulo=""><SlideModelo capa={capaDoConteudo(c)} /></Miniatura>
                  <div className="apr-item-txt">
                    <h3><a href={`#conteudo-${a.id}`}>{c.titulo}</a></h3>
                    <p className="leve">{a.slides.length + 1} slides · {a.instrutor ? `${a.instrutor} · ` : ''}salva em {formatarData(a.atualizadoEm)}</p>
                    <div className="linha-botoes">
                      <a className="btn btn-sec" href={`#apresentacao-${a.id}`}><Icone nome="editar" tamanho={18} /> Editar</a>
                      <BotaoBaixar apresentacao={a} />
                      <button type="button" className="link" onClick={() => setExcluindo(a)}>Excluir</button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
        <p className="leve apr-nota"><Icone nome="info" tamanho={16} /> Neste protótipo, as apresentações ficam salvas neste navegador. No piloto, ficam no servidor do ConectaTreina para toda a equipe.</p>
      </section>

      {excluindo && (
        <Dialogo titulo="Excluir apresentação?" aoFechar={() => setExcluindo(null)} acoes={(
          <>
            <button type="button" className="btn btn-sec" data-foco-inicial onClick={() => setExcluindo(null)}>Cancelar</button>
            <button type="button" className="btn btn-pri" onClick={() => {
              excluirApresentacao(excluindo.id)
              anunciar(`Apresentação “${excluindo.titulo || 'sem título'}” excluída.`)
              setExcluindo(null)
            }}>Excluir</button>
          </>
        )}>
          <p>“{excluindo.titulo || 'Apresentação sem título'}” sai do sistema e da Biblioteca. Isso não pode ser desfeito; se quiser guardar uma cópia, baixe o .pptx antes.</p>
        </Dialogo>
      )}
    </>
  )
}

// No editor, os tópicos ficam como texto (uma linha por tópico) até salvar.
const paraEdicao = (a) => ({ ...a, slides: a.slides.map((s, i) => ({ ...s, chave: i, texto: (s.pontos ?? []).join('\n') })) })
const paraSalvar = ({ slides, ...a }) => ({
  ...a,
  titulo: a.titulo.trim(), instrutor: a.instrutor.trim(), descricao: a.descricao.trim(),
  slides: slides.map(({ chave: _c, texto, ...s }) => ({ ...s, titulo: s.titulo.trim(), pontos: pontosDoTexto(texto) })),
})

export function EditorApresentacao({ id }) {
  const { apresentacoes, salvarApresentacao, usuario, anunciar } = useApp()
  const existente = id === 'nova' ? null : apresentacoes.find((x) => x.id === id)
  const [a, setA] = useState(() => paraEdicao(existente ?? novaApresentacao(usuario?.nome)))
  const [ativo, setAtivo] = useState(-1) // -1 = capa
  const [tipo, setTipo] = useState('0')
  const [erro, setErro] = useState('')
  const [salvo, setSalvo] = useState(!!existente)
  const proxChave = useRef(a.slides.length)
  const titulo = useRef(null)

  if (id !== 'nova' && !existente && !salvo) {
    return (
      <div className="vazio">
        <p><strong>Apresentação não encontrada.</strong></p>
        <p className="leve">Ela pode ter sido excluída ou criada em outro navegador.</p>
        <a className="btn btn-sec" href="#apresentacoes">Voltar para Apresentações</a>
      </div>
    )
  }

  const mudar = (campos) => { setA((x) => ({ ...x, ...campos })); setSalvo(false) }
  const mudarSlide = (i, campos) => { setA((x) => ({ ...x, slides: x.slides.map((s, j) => (j === i ? { ...s, ...campos } : s)) })); setSalvo(false) }
  const mover = (i, d) => {
    setA((x) => { const sl = [...x.slides]; [sl[i], sl[i + d]] = [sl[i + d], sl[i]]; return { ...x, slides: sl } })
    setAtivo(i + d); setSalvo(false)
    anunciar(`Slide movido para a posição ${i + d + 2}.`)
  }
  const remover = (i) => {
    setA((x) => ({ ...x, slides: x.slides.filter((_, j) => j !== i) }))
    setAtivo(-1); setSalvo(false)
    anunciar('Slide removido.')
  }
  const adicionar = () => {
    const t = TIPOS_SLIDE[Number(tipo)]
    const novo = { chave: proxChave.current++, titulo: t?.titulo ?? '', texto: '' }
    setA((x) => ({ ...x, slides: [...x.slides, novo] }))
    setAtivo(a.slides.length); setSalvo(false)
    anunciar(`Slide “${novo.titulo || 'em branco'}” adicionado no fim.`)
    setTimeout(() => document.getElementById(`apr-s-${novo.chave}-tit`)?.focus(), 0)
  }
  const escolherImagem = async (i, arquivo) => {
    if (!arquivo) return
    try { mudarSlide(i, { imagem: await prepararImagem(arquivo) }); anunciar('Imagem adicionada ao slide.') }
    catch (e) { anunciar(e.message) }
  }

  const final = paraSalvar(a)
  const salvar = (e) => {
    e.preventDefault()
    if (!final.titulo) { setErro('Informe o título da apresentação.'); titulo.current?.focus(); return }
    if (!salvarApresentacao(final)) {
      setErro('Não há espaço no navegador para salvar. Remova algumas imagens ou exclua apresentações antigas.')
      return
    }
    setErro(''); setSalvo(true)
    anunciar(`Apresentação “${final.titulo}” salva. Ela também aparece na Biblioteca.`)
    if (id === 'nova') window.history.replaceState(null, '', `#apresentacao-${final.id}`)
  }

  const conteudo = conteudoDaApresentacao(final)
  const previa = ativo < 0 || !final.slides[ativo]
    ? <SlideModelo capa={capaDoConteudo(conteudo)} />
    : <SlideModelo s={conteudo.recurso.slides[ativo]} numero={ativo + 2} />

  return (
    <>
      <CabecalhoPagina rotulo="Apresentações · modelo padrão" titulo={existente || salvo ? 'Editar apresentação' : 'Nova apresentação'}
        descricao="Preencha a capa e os slides. A prévia mostra o slide em edição no layout do modelo; o .pptx sai igual ao modelo oficial." />

      <form className="apr-editor" noValidate onSubmit={salvar}>
        <div className="apr-campos">
          <fieldset className="secao apr-bloco" onFocus={() => setAtivo(-1)}>
            <legend>Capa (slide 1)</legend>
            {erro && <p className="erro" role="alert"><Icone nome="alerta" tamanho={16} /> {erro}</p>}
            <div className="campo">
              <label htmlFor="apr-titulo">Título do treinamento <span className="leve">(obrigatório)</span></label>
              <input ref={titulo} id="apr-titulo" type="text" value={a.titulo} aria-invalid={erro && !final.titulo ? true : undefined}
                onChange={(e) => { mudar({ titulo: e.target.value }); if (erro) setErro('') }} />
            </div>
            <div className="apr-duas">
              <div className="campo">
                <label htmlFor="apr-instrutor">Instrutor</label>
                <input id="apr-instrutor" type="text" value={a.instrutor} onChange={(e) => mudar({ instrutor: e.target.value })} />
              </div>
              <div className="campo">
                <label htmlFor="apr-data">Data</label>
                <input id="apr-data" type="date" value={a.data} onChange={(e) => mudar({ data: e.target.value })} />
              </div>
            </div>
            <div className="apr-duas">
              <div className="campo">
                <label htmlFor="apr-categoria">Categoria na Biblioteca</label>
                <select id="apr-categoria" value={a.categoria} onChange={(e) => mudar({ categoria: e.target.value })}>
                  {CATEGORIAS.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}
                </select>
              </div>
              <div className="campo">
                <label htmlFor="apr-descricao">Descrição curta</label>
                <input id="apr-descricao" type="text" value={a.descricao} onChange={(e) => mudar({ descricao: e.target.value })} />
              </div>
            </div>
          </fieldset>

          <ol className="apr-slides" aria-label="Slides de conteúdo">
            {a.slides.map((s, i) => {
              const base = `apr-s-${s.chave}`
              return (
                <li key={s.chave}>
                  <fieldset className={`secao apr-bloco${ativo === i ? ' apr-ativo' : ''}`} onFocus={() => setAtivo(i)}>
                    <legend>Slide {i + 2}{s.titulo.trim() ? ` · ${s.titulo.trim()}` : ''}</legend>
                    <div className="campo">
                      <label htmlFor={`${base}-tit`}>Título do slide</label>
                      <input id={`${base}-tit`} type="text" value={s.titulo} onChange={(e) => mudarSlide(i, { titulo: e.target.value })} />
                    </div>
                    <div className="campo">
                      <label htmlFor={`${base}-txt`}>Tópicos <span className="leve">(um por linha)</span></label>
                      <textarea id={`${base}-txt`} rows="4" value={s.texto} placeholder={TIPOS_SLIDE.find((t) => t.titulo === s.titulo)?.dica.join('\n')}
                        onChange={(e) => mudarSlide(i, { texto: e.target.value })} />
                    </div>
                    <div className="apr-imagem">
                      {s.imagem ? (
                        <>
                          <img src={s.imagem.url} alt="" />
                          <div className="campo">
                            <label htmlFor={`${base}-alt`}>Descrição da imagem <span className="leve">(para leitores de tela)</span></label>
                            <input id={`${base}-alt`} type="text" value={s.imagem.descricao ?? ''} onChange={(e) => mudarSlide(i, { imagem: { ...s.imagem, descricao: e.target.value } })} />
                          </div>
                          <button type="button" className="link" onClick={() => { mudarSlide(i, { imagem: undefined }); anunciar('Imagem removida; o slide volta a mostrar a Lia.') }}>Remover imagem</button>
                        </>
                      ) : (
                        <div className="campo">
                          <label htmlFor={`${base}-img`}>Imagem do slide <span className="leve">(opcional; sem imagem, fica a Lia do modelo)</span></label>
                          <input id={`${base}-img`} type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => { escolherImagem(i, e.target.files[0]); e.target.value = '' }} />
                        </div>
                      )}
                    </div>
                    <div className="apr-slide-acoes">
                      <button type="button" className="btn btn-sec" disabled={i === 0} onClick={() => mover(i, -1)} aria-label={`Subir o slide ${i + 2}`}><Icone nome="esquerda" tamanho={16} /> Subir</button>
                      <button type="button" className="btn btn-sec" disabled={i === a.slides.length - 1} onClick={() => mover(i, 1)} aria-label={`Descer o slide ${i + 2}`}>Descer <Icone nome="direita" tamanho={16} /></button>
                      <button type="button" className="link" onClick={() => remover(i)} aria-label={`Remover o slide ${i + 2}`}>Remover</button>
                    </div>
                  </fieldset>
                </li>
              )
            })}
          </ol>

          <div className="secao apr-bloco apr-adicionar">
            <div className="campo">
              <label htmlFor="apr-tipo">Adicionar slide do modelo</label>
              <select id="apr-tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                {TIPOS_SLIDE.map((t, i) => <option key={t.titulo} value={i}>{t.titulo}</option>)}
                <option value="-1">Em branco</option>
              </select>
            </div>
            <button type="button" className="btn btn-sec" onClick={adicionar}><Icone nome="adicionar" tamanho={18} /> Adicionar slide</button>
          </div>
        </div>

        <aside className="apr-lado" aria-label="Prévia e ações">
          <div className="apr-lado-fixo">
            <p className="apr-previa-rot">Prévia · {ativo < 0 ? 'capa' : `slide ${ativo + 2} de ${a.slides.length + 1}`}</p>
            <div className="apr-previa"><div className="slides">{previa}</div></div>
            <div className="apr-acoes">
              <button type="submit" className="btn btn-pri"><Icone nome="check" tamanho={18} /> {salvo ? 'Salva' : 'Salvar'}</button>
              <BotaoBaixar apresentacao={final} />
            </div>
            <div className="linha-botoes">
              {salvo && <a className="link-seta" href={`#conteudo-${final.id}`}>Ver na Biblioteca <Icone nome="direita" tamanho={16} /></a>}
              <button type="button" className="link" onClick={() => ir('apresentacoes')}>Voltar para Apresentações</button>
            </div>
          </div>
        </aside>
      </form>
    </>
  )
}

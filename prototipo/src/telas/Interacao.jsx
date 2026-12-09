import { useRef, useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { AvisoSimulacao } from '../componentes/Comuns.jsx'
import { CabecalhoTopico } from '../componentes/Topicos.jsx'
import { ANIVERSARIANTES, EVENTOS, TRILHAS } from '../dados.js'
import { useApp } from '../estado.jsx'
import { dataLocal, formatarDataLonga, isoLocal } from '../logica.js'
import Mural from './Mural.jsx'

const SECOES = [
  ['mural', 'Mural da turma', 'mural'],
  ['calendario', 'Calendário', 'calendario'], ['aniversariantes', 'Aniversariantes', 'aniversario'],
  ['reacao', 'Avaliar treinamento', 'estrela'], ['sugestoes', 'Sugestões de conteúdo', 'sugestao'],
  ['faq', 'Dúvidas frequentes', 'faq'],
]
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

function Calendario({ proximo }) {
  const { porId } = useApp()
  const hoje = isoLocal()
  const mesHoje = hoje.slice(0, 7)
  const inicial = (proximo ?? EVENTOS[0])?.data.slice(0, 7) ?? mesHoje
  const [mes, setMes] = useState(inicial)
  const [dia, setDia] = useState((proximo ?? EVENTOS[0])?.data ?? null)
  const [a, m] = mes.split('-').map(Number)
  const primeiro = new Date(a, m - 1, 1).getDay()
  const nDias = new Date(a, m, 0).getDate()
  const nome = new Date(a, m - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  const mostrarMes = (novo) => {
    setMes(novo)
    const eventos = EVENTOS.filter((e) => e.data.startsWith(novo))
    setDia((eventos.find((e) => e.data >= hoje) ?? eventos[0])?.data ?? null)
  }
  const mudar = (d) => mostrarMes(isoLocal(new Date(a, m - 1 + d, 1)).slice(0, 7))
  const celulas = [...Array(primeiro).fill(null), ...Array.from({ length: nDias }, (_, i) => `${mes}-${String(i + 1).padStart(2, '0')}`)]
  const doDia = EVENTOS.filter((e) => e.data === dia)
  const doMes = EVENTOS.filter((e) => e.data.startsWith(mes))

  return (
    <div className="cal">
      <div className="cal-mes">
        <div className="cal-cab">
          <button type="button" className="btn-icone" onClick={() => mudar(-1)} aria-label="Mês anterior"><Icone nome="esquerda" /></button>
          <h3 aria-live="polite">{nome}</h3>
          <button type="button" className="btn-icone" onClick={() => mudar(1)} aria-label="Próximo mês"><Icone nome="direita" /></button>
        </div>
        <div className="cal-grade" role="group" aria-label={`Dias de ${nome}`}>
          {DIAS.map((d) => <span key={d} className="cal-sem" aria-hidden="true">{d}</span>)}
          {celulas.map((d, i) => {
            if (!d) return <span key={`v${i}`} />
            const ev = EVENTOS.filter((e) => e.data === d)
            const n = Number(d.slice(8))
            if (!ev.length) return <span key={d} className={`cal-dia${d === hoje ? ' hoje' : ''}`}>{n}</span>
            return (
              <button key={d} type="button" className={`cal-dia com-ev${d === dia ? ' sel' : ''}${d === hoje ? ' hoje' : ''}`}
                aria-pressed={d === dia} aria-label={`${formatarDataLonga(d)}: ${ev.length} ${ev.length === 1 ? 'evento' : 'eventos'}`} onClick={() => setDia(d)}>
                {n}<i aria-hidden="true" />
              </button>
            )
          })}
        </div>
        <p className="leve cal-leg"><i className="cal-ponto" aria-hidden="true" /> Dias com eventos · {doMes.length} no mês</p>
      </div>
      <div className="cal-eventos" aria-live="polite">
        {dia ? (
          <>
            <h3 className="cal-dia-tit">{formatarDataLonga(dia)}</h3>
            <ul>
              {doDia.map((e) => (
                <li key={e.id} className="evento">
                  <span className="evento-hora">{e.hora}</span>
                  <div>
                    <p className="evento-tit">{e.titulo}</p>
                    <p className="leve">{e.tipo} · {e.local}</p>
                    {e.conteudoId && <a className="link" href={`#conteudo-${e.conteudoId}`}>Material de apoio: {porId[e.conteudoId].titulo}</a>}
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : <p className="leve">Nenhum evento neste mês.</p>}
        {mes !== inicial && <button type="button" className="link cal-voltar" onClick={() => mostrarMes(inicial)}>Voltar ao mês da agenda</button>}
        {doMes.length > 1 && (
          <>
            <h3 className="cal-sub">No mês</h3>
            <ul className="cal-resumo">
              {doMes.map((e) => (
                <li key={e.id}><button type="button" className="link" onClick={() => setDia(e.data)}>
                  {dataLocal(e.data).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} · {e.titulo}</button></li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}

const REACOES = ['Muito ruim', 'Ruim', 'Regular', 'Bom', 'Excelente']

function Reacao() {
  const { porId, destaques } = useApp()
  const treinos = TRILHAS.flatMap((t) => t.etapas.map((e) => porId[e.conteudoId]))
  const [treino, setTreino] = useState(destaques.interativo.conteudoId)
  const [nota, setNota] = useState(null)
  const [coment, setComent] = useState('')
  const [erro, setErro] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const conf = useRef(null)
  if (enviado) {
    return (
      <div className="confirmacao" ref={conf} tabIndex={-1} role="status">
        <Icone nome="check" tamanho={24} />
        <div>
          <p><strong>Obrigado pela avaliação.</strong> “{porId[treino].titulo}”: {REACOES[nota]}.</p>
          <AvisoSimulacao>Simulação: a avaliação ficou só nesta tela e não foi enviada.</AvisoSimulacao>
          <button type="button" className="btn btn-sec" onClick={() => { setEnviado(false); setNota(null); setComent('') }}>Avaliar outro treinamento</button>
        </div>
      </div>
    )
  }
  return (
    <form className="form" noValidate onSubmit={(e) => {
      e.preventDefault()
      if (nota === null) { setErro(true); document.getElementById('nota-0')?.focus(); return }
      setEnviado(true); setTimeout(() => conf.current?.focus(), 0)
    }}>
      <div className="campo">
        <label htmlFor="reacao-treino">Treinamento <span className="obrig">(obrigatório)</span></label>
        <select id="reacao-treino" value={treino} onChange={(e) => setTreino(e.target.value)}>
          {treinos.map((t) => <option key={t.id} value={t.id}>{t.titulo}</option>)}
        </select>
      </div>
      <fieldset className="campo" aria-describedby={erro ? 'erro-nota' : undefined}>
        <legend>Como foi? <span className="obrig">(obrigatório)</span></legend>
        <div className="notas">
          {REACOES.map((r, i) => (
            <label key={r} className={`nota-op${nota === i ? ' marcada' : ''}`}>
              <input type="radio" name="nota" id={`nota-${i}`} checked={nota === i} onChange={() => { setNota(i); setErro(false) }} />
              <span className="nota-estrelas" aria-hidden="true">{Array.from({ length: 5 }, (_, k) => <Icone key={k} nome="estrela" tamanho={14} className={k <= i ? 'cheia' : ''} />)}</span>
              <span>{r}</span>
            </label>
          ))}
        </div>
        {erro && <p id="erro-nota" className="erro" role="alert"><Icone nome="alerta" tamanho={16} /> Escolha uma opção de avaliação.</p>}
      </fieldset>
      <div className="campo">
        <label htmlFor="reacao-coment">Comentário <span className="leve">(opcional)</span></label>
        <textarea id="reacao-coment" rows="3" value={coment} onChange={(e) => setComent(e.target.value)} placeholder="O que ajudou ou o que faltou?" />
      </div>
      <button type="submit" className="btn btn-pri">Enviar avaliação</button>
    </form>
  )
}

const PUBLICOS = ['Novos colaboradores', 'Colaboradores em operação', 'Supervisão', 'Todos os colaboradores']

function Sugestao() {
  const vazio = { tema: '', publico: '', motivo: '', nome: '' }
  const [v, setV] = useState(vazio)
  const [erros, setErros] = useState({})
  const [enviado, setEnviado] = useState(null)
  const resumo = useRef(null)
  const conf = useRef(null)
  const validar = (x) => {
    const e = {}
    if (x.tema.trim().length < 3) e.tema = 'Informe o tema sugerido (pelo menos 3 caracteres).'
    if (!x.publico) e.publico = 'Escolha o público principal.'
    if (x.motivo.trim().length < 20) e.motivo = 'Conte em pelo menos 20 caracteres por que o tema é importante.'
    return e
  }
  const campo = (k) => ({
    id: `sug-${k}`, value: v[k], 'aria-invalid': erros[k] ? true : undefined, 'aria-describedby': erros[k] ? `sug-${k}-erro` : undefined,
    onChange: (e) => { setV({ ...v, [k]: e.target.value }); if (erros[k]) setErros({ ...erros, [k]: undefined }) },
  })
  const Erro = ({ k }) => (erros[k] ? <p id={`sug-${k}-erro`} className="erro"><Icone nome="alerta" tamanho={16} /> {erros[k]}</p> : null)

  if (enviado) {
    return (
      <div className="confirmacao" ref={conf} tabIndex={-1} role="status">
        <Icone nome="check" tamanho={24} />
        <div>
          <p><strong>Sugestão recebida nesta demonstração.</strong> Tema: “{enviado.tema}”, para {enviado.publico.toLowerCase()}.</p>
          <AvisoSimulacao>Simulação: nada foi enviado. No piloto, a sugestão entra na pauta da Equipe de Treinamento.</AvisoSimulacao>
          <button type="button" className="btn btn-sec" onClick={() => { setEnviado(null); setV(vazio) }}>Enviar outra sugestão</button>
        </div>
      </div>
    )
  }
  const lista = Object.entries(erros).filter(([, m]) => m)
  return (
    <form className="form" noValidate onSubmit={(e) => {
      e.preventDefault()
      const er = validar(v)
      setErros(er)
      if (Object.keys(er).length) { setTimeout(() => resumo.current?.focus(), 0); return }
      setEnviado(v); setTimeout(() => conf.current?.focus(), 0)
    }}>
      {lista.length > 0 && (
        <div className="resumo-erro" role="alert" tabIndex={-1} ref={resumo}>
          <p><strong>Corrija {lista.length === 1 ? 'o campo' : `os ${lista.length} campos`} para enviar:</strong></p>
          <ul>{lista.map(([k, m]) => <li key={k}><a href={`#sug-${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(`sug-${k}`)?.focus() }}>{m}</a></li>)}</ul>
        </div>
      )}
      <div className="campo">
        <label htmlFor="sug-tema">Tema sugerido <span className="obrig">(obrigatório)</span></label>
        <input type="text" {...campo('tema')} placeholder="Ex.: atendimento a solicitantes com deficiência auditiva" />
        <Erro k="tema" />
      </div>
      <div className="campo">
        <label htmlFor="sug-publico">Público principal <span className="obrig">(obrigatório)</span></label>
        <select {...campo('publico')}>
          <option value="">Escolha…</option>
          {PUBLICOS.map((p) => <option key={p}>{p}</option>)}
        </select>
        <Erro k="publico" />
      </div>
      <div className="campo">
        <label htmlFor="sug-motivo">Por que esse tema é importante? <span className="obrig">(obrigatório)</span></label>
        <textarea rows="3" {...campo('motivo')} />
        <Erro k="motivo" />
      </div>
      <div className="campo">
        <label htmlFor="sug-nome">Seu nome <span className="leve">(opcional)</span></label>
        <input type="text" {...campo('nome')} autoComplete="off" />
      </div>
      <button type="submit" className="btn btn-pri">Enviar sugestão</button>
      <AvisoSimulacao />
    </form>
  )
}

export default function Interacao({ secao }) {
  const proximo = EVENTOS.find((evento) => evento.data >= isoLocal())
  const [aberturasAgenda, setAberturasAgenda] = useState(0)
  return (
    <div className="pagina">
      <CabecalhoTopico topico="interacao" titulo="Espaço de interação"
        descricao="Participe do mural da turma, consulte a agenda e compartilhe sugestões de treinamento.">
        {proximo && (
          <a className="topico-evento" href="#calendario" onClick={() => setAberturasAgenda((n) => n + 1)}>
            <span>Próximo encontro · {dataLocal(proximo.data).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</span>
            <strong>{proximo.titulo}</strong>
            <Icone nome="direita" tamanho={16} />
          </a>
        )}
      </CabecalhoTopico>
      <nav className="sub-nav" aria-label="Acessos do Espaço de interação">
        {SECOES.map(([id, titulo, icone]) => (
          <a key={id} href={`#${id}`} aria-current={secao === id ? 'location' : undefined}>
            <Icone nome={icone} tamanho={18} /> {titulo}
          </a>
        ))}
      </nav>
      <Mural />
      <div className="inter-grade">
        <section id="calendario" className="secao" aria-labelledby="s-cal"><h2 id="s-cal"><Icone nome="calendario" /> Calendário</h2><Calendario key={aberturasAgenda} proximo={proximo} /></section>
        <section id="aniversariantes" className="secao" aria-labelledby="s-ani">
          <h2 id="s-ani"><Icone nome="aniversario" /> Aniversariantes de dezembro</h2>
          <ul className="aniv">
            {ANIVERSARIANTES.map((p) => (
              <li key={p.nome}><span className="avatar" aria-hidden="true">{p.nome.split(' ').map((x) => x[0]).join('')}</span>
                <div><p className="aniv-nome">{p.nome}</p><p className="leve">{p.dia} · {p.celula}</p></div></li>
            ))}
          </ul>
          <p className="leve">Nomes fictícios para demonstração.</p>
        </section>
        <section id="reacao" className="secao" aria-labelledby="s-rea"><h2 id="s-rea"><Icone nome="estrela" /> Avaliar treinamento</h2><Reacao /></section>
        <section id="sugestoes" className="secao" aria-labelledby="s-sug"><h2 id="s-sug"><Icone nome="sugestao" /> Sugestões de conteúdo</h2><Sugestao /></section>
      </div>
    </div>
  )
}

import { useRef, useState } from 'react'
import Icone from './Icone.jsx'
import { AvisoSimulacao, Dialogo } from './Comuns.jsx'
import { ATIVIDADES } from '../dados.js'
import { useApp } from '../estado.jsx'

const LETRAS = ['A', 'B', 'C', 'D']

// ---------------- Quiz ----------------
function Quiz({ a }) {
  const [tentativa, setTentativa] = useState(1)
  return <QuizTentativa key={tentativa} a={a} tentativa={tentativa} novaTentativa={() => setTentativa((n) => n + 1)} />
}

function QuizTentativa({ a, tentativa, novaTentativa }) {
  const [idx, setIdx] = useState(0)
  const [respostas, setRespostas] = useState([])
  const [erro, setErro] = useState(false)
  const [fim, setFim] = useState(false)
  const cab = useRef(null)
  const q = a.perguntas[idx]
  const total = a.perguntas.length

  const avancar = () => {
    if (respostas[idx] === undefined) { setErro(true); return }
    setErro(false)
    if (idx === total - 1) setFim(true); else setIdx(idx + 1)
    setTimeout(() => cab.current?.focus(), 0)
  }

  if (fim) {
    const acertos = a.perguntas.filter((x, i) => respostas[i] === x.certa).length
    return (
      <div className="ativ">
        <div className="ativ-resultado" ref={cab} tabIndex={-1}>
          <span className="placar"><strong>{acertos}</strong> de {total}</span>
          <div>
            <h2>{acertos === total ? 'Tudo certo!' : acertos / total >= 0.6 ? 'Bom resultado' : 'Vale revisar o material'}</h2>
            <p>Tentativa {tentativa} · {acertos} {acertos === 1 ? 'acerto' : 'acertos'} em {total} perguntas.</p>
          </div>
        </div>
        <ol className="revisao">
          {a.perguntas.map((x, i) => {
            const ok = respostas[i] === x.certa
            return (
              <li key={x.p} className={ok ? 'certo' : 'errado'}>
                <p className="revisao-p"><strong>{i + 1}. {x.p}</strong></p>
                <p><span className={`marca-res ${ok ? 'ok' : 'nok'}`}><Icone nome={ok ? 'check' : 'x'} tamanho={16} /> {ok ? 'Correta' : 'Incorreta'}</span> Sua resposta: {x.opcoes[respostas[i]]}</p>
                {!ok && <p>Resposta esperada: {x.opcoes[x.certa]}</p>}
                <p className="explica">{x.explicacao}</p>
              </li>
            )
          })}
        </ol>
        <div className="linha-botoes">
          <button type="button" className="btn btn-pri" onClick={novaTentativa}><Icone nome="reiniciar" /> Tentar novamente</button>
          <a className="btn btn-sec" href={`#conteudo-${a.revisao?.conteudoId ?? 'guia-base-conhecimento'}`}>{a.revisao?.rotulo ?? 'Rever o guia de consulta'}</a>
        </div>
      </div>
    )
  }

  return (
    <div className="ativ">
      <div className="ativ-topo">
        <span ref={cab} tabIndex={-1}>Pergunta {idx + 1} de {total}</span>
        <span className="passinhos" aria-hidden="true">{a.perguntas.map((_, i) => <i key={i} className={i < idx ? 'feito' : i === idx ? 'agora' : ''} />)}</span>
      </div>
      <fieldset className="questao" aria-describedby={erro ? 'quiz-erro' : undefined}>
        <legend>{q.p}</legend>
        {q.opcoes.map((o, i) => (
          <label key={o} className={`opcao${respostas[idx] === i ? ' marcada' : ''}`}>
            <input type="radio" name={`quiz-${idx}`} checked={respostas[idx] === i}
              onChange={() => { const r = [...respostas]; r[idx] = i; setRespostas(r); setErro(false) }} />
            <span className="opcao-letra" aria-hidden="true">{LETRAS[i]}</span><span>{o}</span>
          </label>
        ))}
      </fieldset>
      {erro && <p id="quiz-erro" className="erro" role="alert"><Icone nome="alerta" tamanho={16} /> Escolha uma resposta para continuar.</p>}
      <div className="linha-botoes">
        {idx > 0 && <button type="button" className="btn btn-sec" onClick={() => setIdx(idx - 1)}><Icone nome="esquerda" /> Anterior</button>}
        <button type="button" className="btn btn-pri" onClick={avancar}>{idx === total - 1 ? 'Ver resultado' : 'Próxima pergunta'} <Icone nome="direita" /></button>
      </div>
    </div>
  )
}

// ---------------- Jogo de associação ----------------
const ROTULOS_JOGO = {
  esquerda: 'Etapas', direita: 'Ações', unidade: 'pares', fim: 'Fluxo completo!',
  instrucao: 'Escolha uma etapa e depois a ação correspondente (ou o contrário). Funciona com mouse, toque ou teclado (Tab e Enter).',
}

function Jogo({ a }) {
  const [rodada, setRodada] = useState(1)
  const R = { ...ROTULOS_JOGO, ...a.rotulos }
  const reiniciar = () => setRodada((n) => n + 1)
  return a.modo === 'categorias'
    ? <JogoCategorias key={rodada} a={a} R={R} reiniciar={reiniciar} />
    : <JogoRodada key={rodada} a={a} R={R} reiniciar={reiniciar} />
}

function JogoRodada({ a, R, reiniciar }) {
  const [etapa, setEtapa] = useState(null)
  const [acao, setAcao] = useState(null)
  const [feitos, setFeitos] = useState([])
  const [tentativas, setTentativas] = useState(0)
  const [msg, setMsg] = useState({ t: '', tipo: '' })
  const acoes = a.ordemAcoes.map((i) => ({ i, x: a.pares[i].acao }))
  const total = a.pares.length
  const fim = feitos.length === total

  const testar = (e, ac) => {
    setTentativas((n) => n + 1)
    if (e === ac) {
      setFeitos((f) => [...f, e])
      setMsg({ t: `Certo: ${a.pares[e].etapa} → ${a.pares[e].acao}.`, tipo: 'ok' })
    } else {
      setMsg({ t: `${a.pares[e].etapa} não corresponde a “${a.pares[ac].acao}”. Tente outra combinação.`, tipo: 'nok' })
    }
    setEtapa(null); setAcao(null)
  }
  const escolherEtapa = (i) => { if (acao !== null) testar(i, acao); else setEtapa(etapa === i ? null : i) }
  const escolherAcao = (i) => { if (etapa !== null) testar(etapa, i); else setAcao(acao === i ? null : i) }

  return (
    <div className="ativ jogo">
      <p className="ativ-instr">{R.instrucao}</p>
      <div className="ativ-topo"><span>{feitos.length} de {total} {R.unidade}</span><span>{tentativas} {tentativas === 1 ? 'tentativa' : 'tentativas'}</span></div>
      <div className="jogo-cols">
        <div role="group" aria-labelledby="jogo-etapas">
          <h3 id="jogo-etapas">{R.esquerda}</h3>
          {a.pares.map((p, i) => {
            const ok = feitos.includes(i)
            return (
              <button key={p.etapa} type="button" className={`peca peca-etapa${ok ? ' feita' : ''}${etapa === i ? ' ativa' : ''}`}
                aria-pressed={etapa === i} disabled={ok} onClick={() => escolherEtapa(i)}>
                {ok && <Icone nome="check" tamanho={16} />}{p.etapa}{ok && <span className="sr-only"> (associada)</span>}
              </button>
            )
          })}
        </div>
        <div role="group" aria-labelledby="jogo-acoes">
          <h3 id="jogo-acoes">{R.direita}</h3>
          {acoes.map(({ i, x }) => {
            const ok = feitos.includes(i)
            return (
              <button key={x} type="button" className={`peca peca-acao${ok ? ' feita' : ''}${acao === i ? ' ativa' : ''}`}
                aria-pressed={acao === i} disabled={ok} onClick={() => escolherAcao(i)}>
                {ok && <span className="peca-par">{a.pares[i].etapa}</span>}{x}{ok && <span className="sr-only"> (associada)</span>}
              </button>
            )
          })}
        </div>
      </div>
      <p className={`jogo-msg ${msg.tipo}`} role="status">{msg.t}</p>
      {fim && (
        <div className="ativ-resultado">
          <span className="placar"><strong>{total}</strong> {R.unidade}</span>
          <div>
            <h2>{R.fim}</h2>
            <p>Você associou os {total} {R.unidade} em {tentativas} tentativas{tentativas === total ? ', sem erros' : ''}.</p>
            <button type="button" className="btn btn-pri" onClick={reiniciar}><Icone nome="reiniciar" /> Jogar novamente</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------- Jogo de classificação ----------------
// Várias situações para poucas categorias: escolha a situação e depois a categoria (ou o contrário).
function JogoCategorias({ a, R, reiniciar }) {
  const [item, setItem] = useState(null)
  const [cat, setCat] = useState(null)
  const [feitos, setFeitos] = useState([])
  const [tentativas, setTentativas] = useState(0)
  const [msg, setMsg] = useState({ t: '', tipo: '' })
  const total = a.itens.length
  const fim = feitos.length === total

  const testar = (i, k) => {
    setTentativas((n) => n + 1)
    const it = a.itens[i]
    if (it.categoria === k) {
      setFeitos((f) => [...f, i])
      setMsg({ t: `Certo: ${it.x} → ${a.categorias[k]}.${it.explicacao ? ` ${it.explicacao}` : ''}`, tipo: 'ok' })
    } else {
      setMsg({ t: `“${it.x}” não fica em ${a.categorias[k]}. Tente outra opção.`, tipo: 'nok' })
    }
    setItem(null); setCat(null)
  }
  const escolherItem = (i) => { if (cat !== null) testar(i, cat); else setItem(item === i ? null : i) }
  const escolherCat = (k) => { if (item !== null) testar(item, k); else setCat(cat === k ? null : k) }

  return (
    <div className="ativ jogo">
      <p className="ativ-instr">{R.instrucao}</p>
      <div className="ativ-topo"><span>{feitos.length} de {total} {R.unidade}</span><span>{tentativas} {tentativas === 1 ? 'tentativa' : 'tentativas'}</span></div>
      <div className="jogo-cols">
        <div role="group" aria-labelledby="jogo-itens">
          <h3 id="jogo-itens">{R.esquerda}</h3>
          {a.itens.map((it, i) => {
            const ok = feitos.includes(i)
            return (
              <button key={it.x} type="button" className={`peca peca-acao${ok ? ' feita' : ''}${item === i ? ' ativa' : ''}`}
                aria-pressed={item === i} disabled={ok} onClick={() => escolherItem(i)}>
                {ok && <span className="peca-par">{a.categorias[it.categoria]}</span>}{it.x}{ok && <span className="sr-only"> (classificada)</span>}
              </button>
            )
          })}
        </div>
        <div role="group" aria-labelledby="jogo-cats">
          <h3 id="jogo-cats">{R.direita}</h3>
          {a.categorias.map((k, i) => {
            const n = feitos.filter((f) => a.itens[f].categoria === i).length
            return (
              <button key={k} type="button" className={`peca peca-etapa${cat === i ? ' ativa' : ''}`}
                aria-pressed={cat === i} onClick={() => escolherCat(i)}>
                {k}{n > 0 && <span className="peca-conta"> · {n}</span>}
              </button>
            )
          })}
        </div>
      </div>
      <p className={`jogo-msg ${msg.tipo}`} role="status">{msg.t}</p>
      {fim && (
        <div className="ativ-resultado">
          <span className="placar"><strong>{total}</strong> {R.unidade}</span>
          <div>
            <h2>{R.fim}</h2>
            <p>Você classificou as {total} {R.unidade} em {tentativas} tentativas{tentativas === total ? ', sem erros' : ''}.</p>
            <button type="button" className="btn btn-pri" onClick={reiniciar}><Icone nome="reiniciar" /> Jogar novamente</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ---------------- Prova simulada ----------------
function Prova({ a }) {
  const [tentativa, setTentativa] = useState(1)
  const [historico, setHistorico] = useState([])
  return (
    <ProvaTentativa key={tentativa} a={a} tentativa={tentativa} historico={historico}
      registrar={(r) => setHistorico((h) => [...h, r])} nova={() => setTentativa((n) => n + 1)} />
  )
}

function ProvaTentativa({ a, tentativa, historico, registrar, nova }) {
  const [fase, setFase] = useState('instrucoes')
  const [ciente, setCiente] = useState(false)
  const [erroCiente, setErroCiente] = useState(false)
  const [resp, setResp] = useState({})
  const [faltando, setFaltando] = useState([])
  const [confirmar, setConfirmar] = useState(false)
  const resumoErro = useRef(null)
  const topo = useRef(null)

  const enviar = (e) => {
    e.preventDefault()
    const f = a.questoes.map((_, i) => i).filter((i) => resp[i] === undefined)
    setFaltando(f)
    if (f.length) { setTimeout(() => resumoErro.current?.focus(), 0); return }
    setConfirmar(true)
  }
  const confirmarEnvio = () => {
    const acertos = a.questoes.filter((q, i) => resp[i] === q.certa).length
    registrar({ tentativa, acertos })
    setConfirmar(false); setFase('resultado')
    setTimeout(() => topo.current?.focus(), 0)
  }

  if (fase === 'instrucoes') {
    return (
      <div className="ativ">
        <AvisoSimulacao>Prova demonstrativa. Nada é enviado nem registrado.</AvisoSimulacao>
        <h2 className="ativ-h">Instruções</h2>
        <ul className="instrucoes">{a.instrucoes.map((x) => <li key={x}>{x}</li>)}</ul>
        <label className="opcao-check">
          <input type="checkbox" checked={ciente} aria-invalid={erroCiente || undefined} aria-describedby={erroCiente ? 'erro-ciente' : undefined}
            onChange={(e) => { setCiente(e.target.checked); setErroCiente(false) }} />
          <span>Li as instruções e entendo que esta é uma simulação.</span>
        </label>
        {erroCiente && <p id="erro-ciente" className="erro" role="alert"><Icone nome="alerta" tamanho={16} /> Confirme a leitura das instruções para começar.</p>}
        <button type="button" className="btn btn-pri" onClick={() => (ciente ? setFase('formulario') : setErroCiente(true))}>Iniciar tentativa {tentativa}</button>
      </div>
    )
  }

  if (fase === 'resultado') {
    const acertos = a.questoes.filter((q, i) => resp[i] === q.certa).length
    const pct = Math.round((acertos / a.questoes.length) * 100)
    return (
      <div className="ativ">
        <div className="ativ-resultado" ref={topo} tabIndex={-1}>
          <span className="placar"><strong>{pct}%</strong>{acertos} de {a.questoes.length}</span>
          <div>
            <p className="selo-sim">Simulação · resultado não registrado</p>
            <h2>Respostas enviadas na tentativa {tentativa}</h2>
            <p>{pct >= a.referenciaDemo ? `Acima da referência de demonstração (${a.referenciaDemo}%).` : `Abaixo da referência de demonstração (${a.referenciaDemo}%). Reveja a trilha e tente de novo.`}</p>
          </div>
        </div>
        <ol className="revisao">
          {a.questoes.map((q, i) => {
            const ok = resp[i] === q.certa
            return (
              <li key={q.p} className={ok ? 'certo' : 'errado'}>
                <p className="revisao-p"><strong>{i + 1}. {q.p}</strong></p>
                <p><span className={`marca-res ${ok ? 'ok' : 'nok'}`}><Icone nome={ok ? 'check' : 'x'} tamanho={16} /> {ok ? 'Correta' : 'Incorreta'}</span> {q.opcoes[resp[i]]}</p>
                {!ok && <p>Resposta esperada: {q.opcoes[q.certa]}</p>}
              </li>
            )
          })}
        </ol>
        {historico.length > 1 && (
          <p className="leve">Tentativas nesta sessão: {historico.map((h) => `${h.tentativa}ª ${h.acertos}/${a.questoes.length}`).join(' · ')}</p>
        )}
        <button type="button" className="btn btn-pri" onClick={nova}><Icone nome="reiniciar" /> Nova tentativa</button>
      </div>
    )
  }

  return (
    <form className="ativ" onSubmit={enviar} noValidate>
      <AvisoSimulacao>Simulação · tentativa {tentativa}. Responda às {a.questoes.length} questões.</AvisoSimulacao>
      {faltando.length > 0 && (
        <div className="resumo-erro" role="alert" tabIndex={-1} ref={resumoErro}>
          <p><strong>Faltam {faltando.length} {faltando.length === 1 ? 'questão' : 'questões'} para enviar:</strong></p>
          <ul>{faltando.map((i) => <li key={i}><a href={`#q-${i}`} onClick={(e) => { e.preventDefault(); document.getElementById(`q-${i}-0`)?.focus() }}>Questão {i + 1}</a></li>)}</ul>
        </div>
      )}
      {a.questoes.map((q, i) => (
        <fieldset key={q.p} className={`questao${faltando.includes(i) ? ' invalida' : ''}`} id={`q-${i}`}>
          <legend>{i + 1}. {q.p}</legend>
          {faltando.includes(i) && <p className="erro"><Icone nome="alerta" tamanho={16} /> Escolha uma opção.</p>}
          {q.opcoes.map((o, j) => (
            <label key={o} className={`opcao${resp[i] === j ? ' marcada' : ''}`}>
              <input id={`q-${i}-${j}`} type="radio" name={`prova-${i}`} checked={resp[i] === j}
                onChange={() => { setResp({ ...resp, [i]: j }); setFaltando((f) => f.filter((x) => x !== i)) }} />
              <span className="opcao-letra" aria-hidden="true">{LETRAS[j]}</span><span>{o}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <div className="linha-botoes">
        <button type="submit" className="btn btn-pri">Enviar respostas</button>
        <span className="leve">{Object.keys(resp).length} de {a.questoes.length} respondidas</span>
      </div>
      {confirmar && (
        <Dialogo titulo="Enviar respostas?" aoFechar={() => setConfirmar(false)}
          acoes={<>
            <button type="button" className="btn btn-sec" onClick={() => setConfirmar(false)}>Revisar</button>
            <button type="button" className="btn btn-pri" data-foco-inicial onClick={confirmarEnvio}>Enviar</button>
          </>}>
          <p>Depois do envio, as respostas desta tentativa não podem ser alteradas.</p>
          <AvisoSimulacao>Simulação: o resultado aparece aqui e não é registrado.</AvisoSimulacao>
        </Dialogo>
      )}
    </form>
  )
}

// ---------------- Prática (caso, itens a conferir e mensagem) ----------------
const TEXTOS_PRATICA = {
  itens: '1. Marque o que precisa estar confirmado antes de encerrar',
  mensagens: '2. Escolha a mensagem de encerramento',
  itemCerto: 'deve ser confirmado', itemErrado: 'não se aplica a este caso',
  faltaMensagem: 'Escolha uma mensagem para verificar.', verificar: 'Verificar encerramento',
  tudoCerto: 'Encerramento correto.', quase: 'Quase lá.',
  itensOk: 'Os itens conferidos estão certos.', itensNok: 'Revise os itens marcados: transferir ao N2 não faz parte de um caso resolvido.',
  msgOk: 'A mensagem segue o roteiro.', msgNok: 'Use a mensagem padrão do Roteiro de encerramento.',
  revisao: { conteudoId: 'roteiro-encerramento', rotulo: 'Abrir o Roteiro de encerramento' },
}

function Pratica({ a }) {
  const [rodada, setRodada] = useState(1)
  return <PraticaRodada key={rodada} a={a} T={{ ...TEXTOS_PRATICA, ...a.textos }} refazer={() => setRodada((n) => n + 1)} />
}

function PraticaRodada({ a, T, refazer }) {
  const [marcados, setMarcados] = useState([])
  const [msg, setMsg] = useState(null)
  const [verificado, setVerificado] = useState(false)
  const [erro, setErro] = useState(false)
  const itensOk = a.itens.every((it, i) => it.certo === marcados.includes(i))
  const msgOk = msg !== null && a.mensagens[msg].certa

  const verificar = () => { if (msg === null) { setErro(true); return } setVerificado(true) }

  return (
    <div className="ativ">
      <div className="caso">
        <p className="caso-num">{a.caso.rotulo ?? `Chamado fictício ${a.caso.numero}`}</p>
        <p>{a.caso.relato}</p>
      </div>
      <fieldset className="questao">
        <legend>{T.itens}</legend>
        {a.itens.map((it, i) => (
          <label key={it.x} className={`opcao-check${verificado ? (it.certo === marcados.includes(i) ? ' v-ok' : ' v-nok') : ''}`}>
            <input type="checkbox" checked={marcados.includes(i)} disabled={verificado}
              onChange={(e) => setMarcados((m) => (e.target.checked ? [...m, i] : m.filter((x) => x !== i)))} />
            <span>{it.x}{verificado && <em> · {it.certo ? T.itemCerto : T.itemErrado}</em>}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="questao">
        <legend>{T.mensagens}</legend>
        {a.mensagens.map((m, i) => (
          <label key={m.x} className={`opcao${msg === i ? ' marcada' : ''}`}>
            <input type="radio" name="msg-enc" checked={msg === i} disabled={verificado} onChange={() => { setMsg(i); setErro(false) }} />
            <span className="opcao-letra" aria-hidden="true">{LETRAS[i]}</span>
            <span>“{m.x}”{verificado && msg === i && <em> · {m.motivo}</em>}</span>
          </label>
        ))}
      </fieldset>
      {erro && <p className="erro" role="alert"><Icone nome="alerta" tamanho={16} /> {T.faltaMensagem}</p>}
      {verificado ? (
        <div className={`retorno ${itensOk && msgOk ? 'ok' : 'nok'}`} role="status">
          <p><strong>{itensOk && msgOk ? T.tudoCerto : T.quase}</strong> {itensOk ? T.itensOk : T.itensNok} {msgOk ? T.msgOk : T.msgNok}</p>
          <div className="linha-botoes">
            <button type="button" className="btn btn-sec" onClick={refazer}><Icone nome="reiniciar" /> Refazer</button>
            <a className="btn btn-sec" href={`#conteudo-${T.revisao.conteudoId}`}>{T.revisao.rotulo}</a>
          </div>
        </div>
      ) : (
        <button type="button" className="btn btn-pri" onClick={verificar}>{T.verificar}</button>
      )}
    </div>
  )
}

export default function Atividade({ id }) {
  const a = ATIVIDADES[id]
  useApp()
  if (!a) return <p>Atividade não encontrada.</p>
  if (a.tipo === 'quiz') return <Quiz a={a} />
  if (a.tipo === 'jogo') return <Jogo a={a} />
  if (a.tipo === 'prova') return <Prova a={a} />
  return <Pratica a={a} />
}

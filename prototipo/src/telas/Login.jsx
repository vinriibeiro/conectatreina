import { useEffect, useRef, useState } from 'react'
import Icone from '../componentes/Icone.jsx'
import { Assinatura } from '../componentes/Marca.jsx'
import { CONFIG } from '../dados.js'
import { useApp } from '../estado.jsx'
import { EMAIL_VALIDO } from '../logica.js'

// Demonstração: o acesso já vem preenchido. Na versão final, cada pessoa entra com o próprio usuário.
const EMAIL_DEMO = 'lia.moraes@centralit.com.br'
const SENHA_DEMO = 'demonstracao'

const DESTAQUES_LOGIN = [
  { icone: 'trilhas', titulo: 'Trilhas guiadas', texto: 'Da ambientação à capacitação, etapa por etapa.' },
  { icone: 'biblioteca', titulo: 'Biblioteca sempre atualizada', texto: 'Guias, vídeos e roteiros na versão vigente.' },
  { icone: 'jogo', titulo: 'Prática que fixa', texto: 'Quizzes, jogos e prova simulada.' },
]

function ArteLogin() {
  // Anéis do "C" da marca, em azul sobre azul: textura discreta, sem disputar com o texto.
  return (
    <svg className="login-arte-anel" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      {[180, 140, 100, 60].map((r, i) => (
        <path key={r} d={`M${200 + r * 0.7071} ${200 - r * 0.7071}A${r} ${r} 0 1 0 ${200 + r * 0.7071} ${200 + r * 0.7071}`}
          fill="none" stroke="currentColor" strokeWidth={i === 0 ? 2 : 1.5} strokeLinecap="round" opacity={0.55 - i * 0.1} />
      ))}
      <circle cx="268" cy="200" r="9" fill="currentColor" opacity=".6" />
    </svg>
  )
}

export default function Login() {
  const { entrar } = useApp()
  const [email, setEmail] = useState(EMAIL_DEMO)
  const [senha, setSenha] = useState(SENHA_DEMO)
  const [ver, setVer] = useState(false)
  const [manter, setManter] = useState(true)
  const [erros, setErros] = useState({})
  const [esqueci, setEsqueci] = useState(false)
  const [entrando, setEntrando] = useState(false)
  const botao = useRef(null)

  useEffect(() => { document.title = `Entrar · ${CONFIG.produto}`; botao.current?.focus(); return () => { document.title = CONFIG.produto } }, [])

  const enviar = (e) => {
    e.preventDefault()
    const n = {}
    if (!email.trim()) n.email = 'Informe seu e-mail corporativo.'
    else if (!EMAIL_VALIDO.test(email.trim())) n.email = 'Confira o e-mail: falta o @ ou o domínio.'
    if (!senha) n.senha = 'Informe sua senha.'
    setErros(n)
    if (Object.keys(n).length) { document.getElementById(n.email ? 'login-email' : 'login-senha')?.focus(); return }
    setEntrando(true)
    setTimeout(() => { entrar(email, manter); if (!window.location.hash || window.location.hash === '#') window.location.hash = 'inicio' }, 650)
  }

  return (
    <div className="login">
      <aside className="login-arte">
        <ArteLogin />
        <Assinatura tamanho={40} claro />
        <div className="login-arte-meio">
          <h2>Aprender, consultar e evoluir em um só lugar.</h2>
          <ul>
            {DESTAQUES_LOGIN.map((d) => (
              <li key={d.titulo}>
                <span className="login-arte-icone" aria-hidden="true"><Icone nome={d.icone} tamanho={20} /></span>
                <span><strong>{d.titulo}</strong><small>{d.texto}</small></span>
              </li>
            ))}
          </ul>
        </div>
        <p className="login-arte-pe">Central IT · Equipe de Treinamento</p>
      </aside>

      <main className="login-lado">
        <div className="login-marca-movel"><Assinatura tamanho={36} /></div>
        <form className="login-form" onSubmit={enviar} noValidate aria-labelledby="login-titulo">
          <p className="login-ola">Boas-vindas</p>
          <h1 id="login-titulo">Entrar no {CONFIG.produto}</h1>
          <p className="login-sub">Use seu e-mail corporativo para acessar suas trilhas e materiais.</p>

          <div className="campo-login">
            <label htmlFor="login-email">E-mail corporativo</label>
            <div className={`entrada${erros.email ? ' invalida' : ''}`}>
              <Icone nome="email" tamanho={18} />
              <input id="login-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!erros.email} aria-describedby={erros.email ? 'login-email-erro' : undefined} />
            </div>
            {erros.email && <p className="erro" id="login-email-erro"><Icone nome="alerta" tamanho={16} /> {erros.email}</p>}
          </div>

          <div className="campo-login">
            <div className="campo-login-rot">
              <label htmlFor="login-senha">Senha</label>
              <button type="button" className="link-azul" aria-expanded={esqueci} aria-controls="login-esqueci" onClick={() => setEsqueci(!esqueci)}>Esqueci minha senha</button>
            </div>
            <div className={`entrada${erros.senha ? ' invalida' : ''}`}>
              <Icone nome="cadeado" tamanho={18} />
              <input id="login-senha" type={ver ? 'text' : 'password'} autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)}
                aria-invalid={!!erros.senha} aria-describedby={erros.senha ? 'login-senha-erro' : undefined} />
              <button type="button" className="entrada-acao" aria-pressed={ver} aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setVer(!ver)}>
                <Icone nome={ver ? 'olhoFechado' : 'olho'} tamanho={18} />
              </button>
            </div>
            {erros.senha && <p className="erro" id="login-senha-erro"><Icone nome="alerta" tamanho={16} /> {erros.senha}</p>}
            <p id="login-esqueci" className="login-dica" hidden={!esqueci}>
              <Icone nome="info" tamanho={16} /> Na versão final, a senha será redefinida pelo acesso corporativo da Central IT.
            </p>
          </div>

          <label className="login-manter">
            <input type="checkbox" checked={manter} onChange={(e) => setManter(e.target.checked)} />
            <span>Manter conectado neste computador</span>
          </label>

          <button type="submit" className="btn btn-pri btn-grande login-entrar" ref={botao} disabled={entrando} aria-busy={entrando}>
            {entrando ? <><span className="girando" aria-hidden="true" /> Entrando…</> : <>Entrar <Icone nome="seta" tamanho={18} /></>}
          </button>

          <p className="login-demo">
            <Icone nome="info" tamanho={16} />
            <span>Acesso de demonstração: os dados já vêm preenchidos, é só clicar em <strong>Entrar</strong>. Na versão final, cada colaborador entra com o próprio usuário.</span>
          </p>
        </form>
        <p className="login-rodape">Protótipo · nomes, materiais e avaliações são fictícios.</p>
      </main>
    </div>
  )
}

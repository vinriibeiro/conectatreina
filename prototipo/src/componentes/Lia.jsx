import { useEffect, useState } from 'react'
import Icone from './Icone.jsx'
import { Dialogo } from './Comuns.jsx'
import { useApp } from '../estado.jsx'
import retratoLia from '../midia/lia.webp'
import acenoLia from '../midia/lia-aceno.webp'
import repousoLia from '../midia/lia-repouso.webp'
import recepcaoLia from '../midia/lia-login.webp'
import repousoRecepcaoLia from '../midia/lia-login-repouso.webp'
import interacaoLia from '../midia/lia-interacao.webp'
import repousoInteracaoLia from '../midia/lia-interacao-repouso.webp'

const MOVIMENTOS = {
  aceno: { animacao: acenoLia, repouso: repousoLia },
  recepcao: { animacao: recepcaoLia, repouso: repousoRecepcaoLia },
  interacao: { repouso: repousoInteracaoLia },
}

let arquivoInteracao

export function Lia({ cenario = true, movimento }) {
  const { prefs } = useApp()
  const midia = MOVIMENTOS[movimento]
  const [urlInteracao, setUrlInteracao] = useState(null)
  const interacaoAtiva = movimento === 'interacao' && !prefs.acenoPausado

  useEffect(() => {
    if (!interacaoAtiva) {
      setUrlInteracao(null)
      return
    }
    // Um novo endereço reinicia a animação mesmo quando o navegador guarda a pose final.
    const base64 = interacaoLia.slice(interacaoLia.indexOf(',') + 1)
    arquivoInteracao ??= new Blob([Uint8Array.from(atob(base64), (byte) => byte.charCodeAt(0))], { type: 'image/webp' })
    const url = URL.createObjectURL(arquivoInteracao)
    setUrlInteracao(url)
    return () => URL.revokeObjectURL(url)
  }, [interacaoAtiva])

  const animacao = movimento === 'interacao' ? urlInteracao : midia?.animacao
  return (
    <span className="mascote" aria-hidden="true">
      {cenario && (
        <svg className="mascote-cenario" viewBox="0 0 238 238" fill="none" focusable="false">
          <path d="M21 136C6 97 51 51 101 41c33-6 45-29 82-13 37 16 16 48 33 75 24 38 8 78-24 97-33 19-75 18-117 1-40-16-45-42-54-65Z" fill="#F4E8D6" />
          <path d="M12 162c27 29 126 42 193-10 23-18 30-39 20-52-14-18-44-17-66-10" stroke="#B88A60" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 7" />
          <path d="M36 77v14m-7-7h14m144-30v12m-6-6h12" stroke="#1C7E49" strokeWidth="2" strokeLinecap="round" />
          <circle cx="216" cy="137" r="5" fill="#B1232D" />
          <circle cx="51" cy="185" r="5" fill="#F4C442" />
        </svg>
      )}
      <picture>
        {animacao && !prefs.acenoPausado && <source media="(prefers-reduced-motion: no-preference)" srcSet={animacao} />}
        <img src={midia?.repouso ?? retratoLia} alt="" draggable="false" />
      </picture>
    </span>
  )
}

export function ControleMovimentoLia({ descricao }) {
  const { prefs, definirPref } = useApp()
  const pausado = prefs.acenoPausado
  const rotulo = `${pausado ? 'Retomar' : 'Pausar'} ${descricao} da Lia`
  return (
    <button type="button" className="mascote-pausa" aria-label={rotulo} title={rotulo}
      onClick={() => definirPref('acenoPausado', !pausado)}>
      <Icone nome={pausado ? 'play' : 'pause'} tamanho={16} />
    </button>
  )
}

const CAMINHOS = [
  { id: 'chegando', icone: 'trilhas', rotulo: 'Estou chegando' },
  { id: 'material', icone: 'busca', rotulo: 'Quero consultar' },
  { id: 'pratica', icone: 'jogo', rotulo: 'Quero praticar' },
]

export function GuiaLia({ aoFechar, aoBuscar }) {
  const { trilhas, selecionarEtapa } = useApp()
  const [escolha, setEscolha] = useState('chegando')
  const trilha = trilhas.find((t) => !t.completa) ?? trilhas[0]
  const etapa = trilha.atual ?? trilha.etapas[0]
  const opcoes = {
    chegando: {
      titulo: trilha.completa ? 'Reveja sua Ambientação' : etapa.titulo,
      texto: trilha.completa
        ? 'As trilhas estão concluídas. Você pode revisitar as orientações sempre que precisar.'
        : `Abra “${etapa.titulo}”, leia o material e marque a etapa como concluída para seguir.`,
      acao: trilha.completa ? 'Rever trilha' : 'Abrir próxima etapa',
      hash: `trilha-${trilha.id}`,
    },
    material: {
      titulo: 'Procure na biblioteca',
      texto: 'Digite um assunto, como “chamado”, para consultar guias, vídeos e roteiros. Os detalhes mostram a versão e a data de atualização.',
      acao: 'Buscar materiais',
    },
    pratica: {
      titulo: 'Coloque o conteúdo em prática',
      texto: 'Comece com um quiz ou associe as etapas de atendimento no jogo. Ao terminar, confira o resultado e revise as respostas.',
      acao: 'Abrir quizzes e jogos',
      hash: 'pratica',
    },
  }
  const opcao = opcoes[escolha]
  const navegar = () => {
    if (escolha === 'chegando') selecionarEtapa(trilha.id, etapa.id)
    aoFechar()
  }
  return (
    <Dialogo titulo="Guia da Lia" aoFechar={aoFechar}
      acoes={<button type="button" className="btn btn-sec" onClick={aoFechar}>Fechar</button>}>
      <div className="guia-mascote-intro">
        <div className="guia-mascote-figura">
          <Lia cenario={false} movimento="interacao" />
          <ControleMovimentoLia descricao="apresentação" />
        </div>
        <p>Oi, eu sou a <strong>Lia</strong>! Vou te ajudar a encontrar o que você precisa no ConectaTreina. O que você quer fazer agora?</p>
      </div>
      <div className="guia-mascote-escolhas" role="group" aria-label="Escolha o que quer fazer">
        {CAMINHOS.map((c, i) => (
          <button type="button" key={c.id} aria-pressed={c.id === escolha} data-foco-inicial={i === 0 ? '' : undefined}
            className="guia-escolha" onClick={() => setEscolha(c.id)}>
            <Icone nome={c.icone} tamanho={19} /> {c.rotulo}
          </button>
        ))}
      </div>
      <div className="guia-mascote-resposta">
        <div aria-live="polite"><h3>{opcao.titulo}</h3><p>{opcao.texto}</p></div>
        {opcao.hash
          ? <a className="btn btn-pri" href={`#${opcao.hash}`} onClick={navegar}>{opcao.acao} <Icone nome="seta" tamanho={16} /></a>
          : <button type="button" className="btn btn-pri" onClick={aoBuscar}>{opcao.acao} <Icone nome="busca" tamanho={16} /></button>}
      </div>
    </Dialogo>
  )
}

import { useEffect, useRef } from 'react'
import Icone, { ICONE_FORMATO } from './Icone.jsx'
import { ROTULO_SITUACAO, corCategoria, formatarData, nomeCategoria } from '../logica.js'

export const ir = (hash) => { window.location.hash = hash }

// Linha de etapas: o traço da navegação, reaproveitado no Início e na tela da trilha.
export function LinhaEtapas({ trilha, selecionada, onSelecionar, tema = 'escuro', orientacao = 'horizontal', duracao = false }) {
  return (
    <ol className={`linha linha-${tema} linha-${orientacao}`} aria-label={`Etapas da ${trilha.rotulo}`}>
      {trilha.etapas.map((e, i) => {
        const sel = selecionada === e.id
        const conteudo = (
          <>
            <span className="marco" aria-hidden="true">
              <span className="marco-forma">{e.concluida ? <Icone nome="check" tamanho={18} /> : i + 1}</span>
              {e.situacao === 'atual' && <span className="marco-ponta" />}
            </span>
            <span className="estacao-texto">
              <span className="estacao-titulo">{e.titulo}</span>
              <span className="estacao-sit">
                <span className="sr-only">Etapa {i + 1}: </span>{ROTULO_SITUACAO[e.situacao]}
                {duracao && <span className="estacao-dur"> · {e.duracao}</span>}
              </span>
            </span>
          </>
        )
        return (
          <li key={e.id} className={`estacao e-${e.situacao}${sel ? ' sel' : ''}`}>
            {onSelecionar
              ? <button type="button" className="estacao-botao" aria-pressed={sel} aria-current={e.situacao === 'atual' ? 'step' : undefined}
                  onClick={() => onSelecionar(e.id)}>{conteudo}</button>
              : <span className="estacao-botao" aria-current={e.situacao === 'atual' ? 'step' : undefined}>{conteudo}</span>}
          </li>
        )
      })}
    </ol>
  )
}

export function Progresso({ feitas, total, tema = 'claro' }) {
  return (
    <div className={`progresso progresso-${tema}`}>
      <span className="progresso-texto">{feitas} de {total} etapas concluídas</span>
      <span className="progresso-barra" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={feitas}
        aria-valuetext={`${feitas} de ${total} etapas concluídas`}>
        <span style={{ width: `${(feitas / total) * 100}%` }} />
      </span>
    </div>
  )
}

export function Selo({ categoria, children }) {
  return <span className={`selo selo-${corCategoria(categoria)}`}>{children ?? nomeCategoria(categoria)}</span>
}

export function IconeFormato({ formato, categoria, tamanho = 20 }) {
  return (
    <span className={`icone-formato if-${corCategoria(categoria)}`} aria-hidden="true">
      <Icone nome={ICONE_FORMATO[formato] ?? 'documento'} tamanho={tamanho} />
    </span>
  )
}

// Item de catálogo usado na busca, na biblioteca e nos destaques.
export function ItemConteudo({ c, aoAbrir, visto }) {
  return (
    <article className="item">
      <IconeFormato formato={c.formato} categoria={c.categoria} />
      <div className="item-corpo">
        <h3 className="item-titulo">
          <a href={`#conteudo-${c.id}`} onClick={aoAbrir}>{c.titulo}</a>
        </h3>
        <p className="item-desc">{c.descricao}</p>
        <p className="item-meta">
          <span>{c.formato}</span><span>{c.tema}</span><span>Atualizado em {formatarData(c.atualizadoEm)}</span>
          {visto && <span className="ok"><Icone nome="check" tamanho={14} /> Visto</span>}
        </p>
      </div>
    </article>
  )
}

export function Metadados({ c }) {
  const linhas = [
    ['Tema', c.tema], ['Categoria', nomeCategoria(c.categoria)], ['Formato', c.formato], ['Público', c.publico],
    ['Célula', c.celula], ['Responsável', c.responsavel], ['Versão', c.versao], ['Atualização', formatarData(c.atualizadoEm)],
    ['Duração estimada', c.duracao],
  ]
  return (
    <dl className="metadados">
      {linhas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      {c.fontes?.length > 0 && (
        <div className="metadados-fontes">
          <dt>{c.fontes.length === 1 ? 'Arquivo de origem' : 'Arquivos de origem'}</dt>
          <dd><ul>{c.fontes.map((f) => (
            <li key={f.link}>
              <a className="link" href={f.link} target="_blank" rel="noopener noreferrer">{f.arquivo}<span className="sr-only"> (abre em nova aba)</span></a>
              <span className="leve"> · {[f.pasta, f.papel, f.modificado && `alterado em ${formatarData(f.modificado)}`].filter(Boolean).join(' · ')}</span>
            </li>
          ))}</ul></dd>
        </div>
      )}
    </dl>
  )
}

// Diálogo próprio (o ambiente bloqueia confirm/alert). Prende o foco e fecha com Escape.
export function Dialogo({ titulo, children, aoFechar, acoes }) {
  const ref = useRef(null)
  const fechar = useRef(aoFechar)
  fechar.current = aoFechar
  useEffect(() => {
    const origem = document.activeElement
    const el = ref.current
    const inicial = el.querySelector('[data-foco-inicial]')
    if (inicial) inicial.focus(); else el.focus()
    const tecla = (ev) => {
      if (ev.key === 'Escape') { ev.preventDefault(); fechar.current() }
      if (ev.key === 'Tab') {
        const f = [...el.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]')].filter((x) => !x.disabled)
        if (!f.length) return
        const [p, u] = [f[0], f[f.length - 1]]
        if (ev.shiftKey && document.activeElement === p) { ev.preventDefault(); u.focus() }
        else if (!ev.shiftKey && document.activeElement === u) { ev.preventDefault(); p.focus() }
      }
    }
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('keydown', tecla); if (origem?.isConnected) origem.focus() }
  }, [])
  return (
    <div className="veu" onMouseDown={(e) => { if (e.target === e.currentTarget) fechar.current() }}>
      <div className="dialogo" role="dialog" aria-modal="true" aria-labelledby="dialogo-titulo" ref={ref} tabIndex={-1}>
        <h2 id="dialogo-titulo">{titulo}</h2>
        <div className="dialogo-corpo">{children}</div>
        <div className="dialogo-acoes">{acoes}</div>
      </div>
    </div>
  )
}

export function AvisoSimulacao({ children }) {
  return <p className="aviso-sim"><Icone nome="info" tamanho={16} /> {children ?? 'Simulação: nada é enviado nem registrado.'}</p>
}

export function CabecalhoPagina({ titulo, descricao, children, rotulo }) {
  return (
    <header className="cab-pagina">
      <div>
        {rotulo && <p className="cab-rotulo">{rotulo}</p>}
        <h1 id="titulo-pagina" tabIndex={-1}>{titulo}</h1>
        {descricao && <p className="cab-desc">{descricao}</p>}
      </div>
      {children && <div className="cab-acoes">{children}</div>}
    </header>
  )
}

// Ícones lineares de 24 px, traço único, herdando a cor do texto.
const P = {
  inicio: 'M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5',
  trilhas: 'M5 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM19 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 17.5h9.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H17',
  biblioteca: 'M4.5 4h4v16h-4zM10.5 4h4v16h-4zM16.3 5.4l3.6-.9 2.6 14.6-3.6.8z',
  pratica: 'M4 4.5h16v15H4zM8 12.2l2.8 2.8L16.5 9',
  interacao: 'M4 5h16v11H10l-4.5 3.5V16H4z',
  mural: 'M4 4h16v16H4zM8 8h3v4H8zM14 8h2v7h-2zM8 15h3',
  adicionar: 'M12 5v14M5 12h14',
  link: 'M10 13.8l4-3.6M9 15.5l-1 1a3.2 3.2 0 0 1-4.5-4.5l4-4a3.2 3.2 0 0 1 4.5 0M15 8.5l1-1a3.2 3.2 0 0 1 4.5 4.5l-4 4a3.2 3.2 0 0 1-4.5 0',
  pausa: 'M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.5a4.1 4.1 0 0 1 7.5 2.3C19.5 15.4 12 20 12 20Z',
  busca: 'M10.8 17.6a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6ZM20 20l-4.4-4.4',
  play: 'M8 5.5v13l10.5-6.5z',
  pause: 'M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z',
  video: 'M3.5 6.5h12v11h-12zM15.5 10.5l5-3v9l-5-3',
  documento: 'M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 15.5h6',
  pdf: 'M6 3.5h8l4 4v13H6zM14 3.5v4h4M8.5 16.5v-4h1.6a1.2 1.2 0 0 1 0 2.4H8.5M13 12.5v4h1a2 2 0 0 0 0-4z',
  apresentacao: 'M3.5 4.5h17v11h-17zM12 15.5v4M8 19.5h8',
  faq: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.6v.1',
  roteiro: 'M8 4.5h11v15H8zM5 7.5v13h11M11 9h5M11 12h5M11 15h3',
  checklist: 'M10 6.5h10M10 12h10M10 17.5h10M4 6.5l1.3 1.3L7.5 5.5M4 12l1.3 1.3L7.5 11M4 17.5l1.3 1.3 2.2-2.3',
  check: 'M5 12.5l4.2 4.2L19 7',
  x: 'M6 6l12 12M18 6 6 18',
  esquerda: 'M14.5 6l-6 6 6 6',
  direita: 'M9.5 6l6 6-6 6',
  baixo: 'M6 9.5l6 6 6-6',
  calendario: 'M4 6h16v14H4zM4 10h16M8.5 3.5V7M15.5 3.5V7',
  aniversario: 'M4.5 20h15v-7.5h-15zM6.5 12.5V9.5h11v3M9 9.5V7M15 9.5V7M12 9.5V6.5M4.5 16c2.5 1.5 5 1.5 7.5 0s5-1.5 7.5 0',
  sugestao: 'M9.5 18h5M10.5 21h3M12 3.5a5.8 5.8 0 0 0-3.4 10.5V16h6.8v-2A5.8 5.8 0 0 0 12 3.5Z',
  mais: 'M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z',
  editar: 'M4.5 19.5h4L19 9l-4-4L4.5 15.5zM13.5 6.5l4 4',
  reiniciar: 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4h4',
  relogio: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.5V12l3 2',
  jogo: 'M7 8.5h10a4 4 0 0 1 4 4v1.5a3 3 0 0 1-5.3 1.9L14.5 14.5h-5l-1.2 1.4A3 3 0 0 1 3 14v-1.5a4 4 0 0 1 4-4ZM8 10.5v4M6 12.5h4M15.5 11.5h.1M17.5 13.5h.1',
  prova: 'M9 3.5h6v3H9zM7.5 5H5v15.5h14V5h-2.5M8.5 12.5l2.3 2.3 4.7-4.6',
  filtro: 'M4 5h16l-6.2 7.5V19l-3.6-1.8v-4.7z',
  info: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 11v5.5M12 7.6v.1',
  alerta: 'M12 4 2.8 19.5h18.4zM12 10v4.5M12 17v.1',
  legenda: 'M3.5 5.5h17v13h-17zM7 12.5h4M13 12.5h4M7 15.5h10',
  voltar10: 'M5 12a7 7 0 1 0 2-4.9M5 4.5V8h3.5M10.2 10v5M13 10h2.4v5H13z',
  avancar10: 'M19 12a7 7 0 1 1-2-4.9M19 4.5V8h-3.5M8.7 10v5M11.5 10h2.4v5h-2.4z',
  gota: 'M12 3.5s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z',
  folha: 'M5 19.5c0-9 5.5-14.5 15-15 0 9.5-5.5 15-15 15ZM5 19.5l7.5-7.5',
  equilibrio: 'M12 4v16M7 20h10M5 8h14M5 8l-2.5 6h5zM19 8l-2.5 6h5z',
  movimento: 'M14.5 6.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM8 21l2.8-5.5 3 2.5.8 3M6.5 12l3-3.2 4 .7 2.7 3 2.8.5M9.8 8.8l1 6.7',
  estrela: 'M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z',
  usuario: 'M12 11.5a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6ZM4.5 20.5a7.5 7.5 0 0 1 15 0',
  equipe: 'M9 11a3.3 3.3 0 1 0 0-6.6A3.3 3.3 0 0 0 9 11ZM2.5 19.5a6.5 6.5 0 0 1 13 0M16 5a3 3 0 0 1 0 6M18 14a5.5 5.5 0 0 1 3.5 5.5',
  externo: 'M13.5 4.5h6v6M19.5 4.5l-8 8M10 6H4.5v13.5H18V14',
  cadeado: 'M6 10.5h12v10H6zM8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3',
  email: 'M3.5 5.5h17v13h-17zM3.5 6.5l8.5 6.5 8.5-6.5',
  olho: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12ZM12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z',
  olhoFechado: 'M3.5 3.5l17 17M10.2 5.7A10 10 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.9 3.7M6.6 6.9C3.9 8.6 2.5 12 2.5 12s3.5 6.5 9.5 6.5c1.7 0 3.2-.5 4.5-1.2M10 10.2a2.8 2.8 0 0 0 3.8 3.8',
  sair: 'M14 4.5H5.5v15H14M10 12h10M16.5 8.5 20 12l-3.5 3.5',
  sino: 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5h4',
  seta: 'M5 12h14M13 6l6 6-6 6',
}

export default function Icone({ nome, tamanho = 20, className, titulo }) {
  return (
    <svg className={className} width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden={titulo ? undefined : true}
      role={titulo ? 'img' : undefined} aria-label={titulo} focusable="false">
      <path d={P[nome] ?? P.documento} />
    </svg>
  )
}

export function IconeTopico({ topico, tamanho = 22 }) {
  return (
    <span className="icone-topico" data-icone={topico.icone} aria-hidden="true">
      <Icone nome={topico.icone} tamanho={tamanho} />
    </span>
  )
}

export const ICONE_FORMATO = {
  Guia: 'documento', PDF: 'pdf', 'Apresentação': 'apresentacao', Roteiro: 'roteiro', FAQ: 'faq',
  'Documento de consulta': 'checklist', 'Vídeo': 'video', Quiz: 'pratica', Jogo: 'jogo', Prova: 'prova', 'Prática': 'checklist',
}

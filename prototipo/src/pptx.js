// Gera um .pptx a partir do modelo padrão de apresentação, sem bibliotecas externas.
// A capa vem do slide 1 do modelo e cada slide de conteúdo vem do slide 5 (tópicos à esquerda,
// imagem à direita). Sem imagem própria, o slide mantém a ilustração da Lia, como no modelo.
// Funciona no navegador e no Node (usa DecompressionStream para ler o modelo).

// ---------- ZIP: leitura (stored e deflate) e escrita (stored) ----------
async function inflar(bytes) {
  const fluxo = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  return new Uint8Array(await new Response(fluxo).arrayBuffer())
}

export async function lerZip(buffer) {
  const b = new Uint8Array(buffer)
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength)
  let fim = b.length - 22
  while (fim >= 0 && v.getUint32(fim, true) !== 0x06054b50) fim--
  if (fim < 0) throw new Error('Arquivo .pptx inválido')
  const total = v.getUint16(fim + 10, true)
  let p = v.getUint32(fim + 16, true)
  const partes = new Map()
  const dec = new TextDecoder()
  for (let i = 0; i < total; i++) {
    const metodo = v.getUint16(p + 10, true)
    const tamComp = v.getUint32(p + 20, true)
    const nLen = v.getUint16(p + 28, true), xLen = v.getUint16(p + 30, true), cLen = v.getUint16(p + 32, true)
    const local = v.getUint32(p + 42, true)
    const nome = dec.decode(b.subarray(p + 46, p + 46 + nLen))
    const ini = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true)
    const dados = b.subarray(ini, ini + tamComp)
    partes.set(nome, metodo === 0 ? dados.slice() : await inflar(dados))
    p += 46 + nLen + xLen + cLen
  }
  return partes
}

const TABELA_CRC = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 }
  return t
})()
const crc32 = (b) => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = TABELA_CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0 }

export function escreverZip(partes) {
  const enc = new TextEncoder()
  const locais = [], centrais = []
  let pos = 0
  for (const [nome, dados] of partes) {
    const n = enc.encode(nome), crc = crc32(dados)
    const l = new DataView(new ArrayBuffer(30))
    l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true)
    l.setUint32(14, crc, true); l.setUint32(18, dados.length, true); l.setUint32(22, dados.length, true); l.setUint16(26, n.length, true)
    const c = new DataView(new ArrayBuffer(46))
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true)
    c.setUint32(16, crc, true); c.setUint32(20, dados.length, true); c.setUint32(24, dados.length, true); c.setUint16(28, n.length, true)
    c.setUint32(42, pos, true)
    locais.push(new Uint8Array(l.buffer), n, dados)
    centrais.push(new Uint8Array(c.buffer), n)
    pos += 30 + n.length + dados.length
  }
  const tamCentral = centrais.reduce((s, x) => s + x.length, 0)
  const e = new DataView(new ArrayBuffer(22))
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, partes.size, true); e.setUint16(10, partes.size, true)
  e.setUint32(12, tamCentral, true); e.setUint32(16, pos, true)
  return new Blob([...locais, ...centrais, new Uint8Array(e.buffer)], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' })
}

// ---------- Slides ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function trocarTexto(xml, de, para) {
  const alvo = `<a:t>${de}</a:t>`
  if (!xml.includes(alvo)) throw new Error(`Modelo sem o texto “${de}”`)
  return xml.replace(alvo, `<a:t>${esc(para)}</a:t>`)
}

// Troca os parágrafos de uma caixa de texto (pelo nome da forma no modelo).
function trocarParagrafos(xml, nomeForma, paragrafos) {
  const i = xml.indexOf(`name="${nomeForma}"`)
  const ini = xml.indexOf('<a:p>', i), fim = xml.indexOf('</p:txBody>', i)
  if (i < 0 || ini < 0 || fim < ini) throw new Error(`Modelo sem a forma “${nomeForma}”`)
  return xml.slice(0, ini) + paragrafos + xml.slice(fim)
}

function paragrafosTopicos(pontos) {
  if (!pontos.length) return '<a:p><a:endParaRPr lang="pt-BR" sz="2000"/></a:p>'
  const letras = pontos.join('').length
  const sz = letras > 520 || pontos.length > 8 ? 1400 : letras > 320 || pontos.length > 6 ? 1600 : 2000
  const espaco = sz === 2000 ? 1600 : 900
  return pontos.map((p) => `<a:p><a:pPr><a:spcAft><a:spcPts val="${espaco}"/></a:spcAft></a:pPr><a:r><a:rPr lang="pt-BR" sz="${sz}"><a:solidFill><a:srgbClr val="2C2524"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>• ${esc(p)}</a:t></a:r></a:p>`).join('')
}

// Área da imagem no cartão creme do modelo (Picture 12 do slide 5).
const AREA = { x: 6994000, y: 1880000, w: 4528000, h: 4058000 }
function encaixar(w, h) {
  const k = Math.min(AREA.w / w, AREA.h / h)
  const cw = Math.round(w * k), ch = Math.round(h * k)
  return { x: AREA.x + Math.round((AREA.w - cw) / 2), y: AREA.y + Math.round((AREA.h - ch) / 2), cw, ch }
}

function slideConteudo(base, s, numero) {
  // Número da página antes do título, para não confundir com um título “5”.
  let xml = trocarTexto(base, '5', String(numero))
  xml = trocarTexto(xml, 'Introdução', s.titulo || 'Sem título')
  xml = trocarParagrafos(xml, 'TextBox 10', paragrafosTopicos(s.pontos ?? []))
  if (s.imagem) {
    const f = encaixar(s.imagem.largura || 4, s.imagem.altura || 3)
    xml = xml.replace(/(name="Picture 12"[\s\S]*?<a:xfrm>)<a:off x="\d+" y="\d+"\/><a:ext cx="\d+" cy="\d+"\/>/,
      `$1<a:off x="${f.x}" y="${f.y}"/><a:ext cx="${f.cw}" cy="${f.ch}"/>`)
    xml = xml.replace(/(name="Picture 12") descr="[^"]*"/, `$1 descr="${esc(s.imagem.descricao || s.titulo)}"`)
  }
  return xml
}

const dataUrlParaBytes = (url) => {
  const [cab, b64] = url.split(',')
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return { bytes, ext: /image\/png/.test(cab) ? 'png' : 'jpeg' }
}

// apresentacao: { titulo, instrutor, data, slides: [{ titulo, pontos: [], imagem?: { url, largura, altura, descricao } }] }
export async function gerarPptx(modeloBuffer, apresentacao) {
  const modelo = await lerZip(modeloBuffer)
  const dec = new TextDecoder(), enc = new TextEncoder()
  const txt = (n) => dec.decode(modelo.get(n))
  const capaXml = txt('ppt/slides/slide1.xml')
  const capaRels = txt('ppt/slides/_rels/slide1.xml.rels')
  const baseXml = txt('ppt/slides/slide5.xml')
  const baseRels = txt('ppt/slides/_rels/slide5.xml.rels')

  const saida = new Map()
  for (const [nome, dados] of modelo) if (!nome.startsWith('ppt/slides/')) saida.set(nome, dados)

  const data = apresentacao.data ? new Date(`${apresentacao.data}T12:00:00`).toLocaleDateString('pt-BR') : '______'
  let capa = trocarTexto(capaXml, 'Título do treinamento', apresentacao.titulo || 'Título do treinamento')
  capa = trocarTexto(capa, 'Instrutor: ______  |  Data: ______', `Instrutor: ${apresentacao.instrutor || '______'}  |  Data: ${data}`)
  const slides = [[capa, capaRels]]
  apresentacao.slides.forEach((s, i) => {
    let rels = baseRels
    if (s.imagem?.url) {
      const { bytes, ext } = dataUrlParaBytes(s.imagem.url)
      const midia = `imagem-slide-${i + 2}.${ext}`
      saida.set(`ppt/media/${midia}`, bytes)
      rels = rels.replace(/(Id="rId3"[^>]*Target=")\.\.\/media\/[^"]+"/, `$1../media/${midia}"`)
    }
    slides.push([slideConteudo(baseXml, s, i + 2), rels])
  })

  slides.forEach(([xml, rels], i) => {
    saida.set(`ppt/slides/slide${i + 1}.xml`, enc.encode(xml))
    saida.set(`ppt/slides/_rels/slide${i + 1}.xml.rels`, enc.encode(rels))
  })

  const ids = slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${100 + i}"/>`).join('')
  saida.set('ppt/presentation.xml', enc.encode(txt('ppt/presentation.xml').replace(/<p:sldIdLst>[\s\S]*?<\/p:sldIdLst>/, `<p:sldIdLst>${ids}</p:sldIdLst>`)))
  const relSlide = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide'
  const relsPres = txt('ppt/_rels/presentation.xml.rels')
    .replace(/<Relationship [^>]*Type="[^"]*\/slide"[^>]*\/>/g, '')
    .replace('</Relationships>', slides.map((_, i) => `<Relationship Id="rId${100 + i}" Type="${relSlide}" Target="slides/slide${i + 1}.xml"/>`).join('') + '</Relationships>')
  saida.set('ppt/_rels/presentation.xml.rels', enc.encode(relsPres))
  const tipoSlide = 'application/vnd.openxmlformats-officedocument.presentationml.slide+xml'
  const tipos = txt('[Content_Types].xml')
    .replace(/<Override PartName="\/ppt\/slides\/slide\d+\.xml"[^>]*\/>/g, '')
    .replace('</Types>', slides.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="${tipoSlide}"/>`).join('') + '</Types>')
  saida.set('[Content_Types].xml', enc.encode(tipos))

  // [Content_Types].xml primeiro, como o Office espera.
  const ordenado = new Map([['[Content_Types].xml', saida.get('[Content_Types].xml')]])
  for (const [n, d] of saida) if (n !== '[Content_Types].xml') ordenado.set(n, d)
  return escreverZip(ordenado)
}


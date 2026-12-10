// Gera dist/index.html: um único arquivo com React, CSS, dados e marca embutidos.
// Abre com duplo clique, sem servidor e sem internet.
import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = dirname(fileURLToPath(import.meta.url))
// --interno: inclui src/interno/index.js (fora do repositório) e grava só em dist/interno/.
// Nunca copia para docs/, que é publicado no GitHub Pages.
const interno = process.argv.includes('--interno')
const modInterno = join(raiz, 'src/interno/index.js')
if (interno && !existsSync(modInterno)) { console.error('src/interno/index.js não encontrado.'); process.exit(1) }
const encaixe = {
  name: 'conteudo-interno',
  setup(b) { b.onResolve({ filter: /^\.\/interno\.js$/ }, () => ({ path: modInterno })) },
}
const r = await build({
  plugins: interno ? [encaixe] : [],
  entryPoints: [join(raiz, 'src/main.jsx')],
  bundle: true, minify: true, write: false, outdir: 'out', format: 'iife', target: ['es2020'],
  jsx: 'automatic', loader: { '.svg': 'text', '.js': 'jsx', '.woff2': 'dataurl', '.webp': 'dataurl', '.png': 'dataurl' }, legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' },
})
const js = r.outputFiles.find((f) => f.path.endsWith('.js')).text.replace(/<\/script/gi, '<\\/script')
const css = r.outputFiles.find((f) => f.path.endsWith('.css')).text
const simbolo = readFileSync(join(raiz, '../simbolo-conectatreina-v2.svg'), 'utf8')
const favicon = `data:image/svg+xml,${encodeURIComponent(simbolo)}`

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ConectaTreina${interno ? ' · versão interna' : ''}</title>
<meta name="description" content="ConectaTreina · Explore trilhas, materiais e atividades com a Lia, sua guia na biblioteca digital de aprendizagem da Central IT.">
<link rel="icon" href="${favicon}">
<style>${css}</style>
</head>
<body>
<div id="raiz"><p style="font:16px 'Segoe UI',sans-serif;padding:24px;color:#232323">Carregando o ConectaTreina…</p></div>
<noscript><p style="padding:24px">O protótipo do ConectaTreina precisa de JavaScript habilitado.</p></noscript>
<script>${js}</script>
</body>
</html>
`
if (interno) {
  mkdirSync(join(raiz, 'dist/interno'), { recursive: true })
  writeFileSync(join(raiz, 'dist/interno/index.html'), html)
  console.log(`dist/interno/index.html gerado: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB (não copiado para docs/)`)
  process.exit(0)
}
mkdirSync(join(raiz, 'dist'), { recursive: true })
writeFileSync(join(raiz, 'dist/index.html'), html)
// Cópia para o GitHub Pages (pasta docs na raiz do repositório).
mkdirSync(join(raiz, '../docs'), { recursive: true })
writeFileSync(join(raiz, '../docs/index.html'), html)
writeFileSync(join(raiz, '../docs/.nojekyll'), '')
console.log(`dist/index.html gerado: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`)

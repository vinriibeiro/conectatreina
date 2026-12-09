// Gera dist/index.html: um único arquivo com React, CSS, dados e marca embutidos.
// Abre com duplo clique, sem servidor e sem internet.
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = dirname(fileURLToPath(import.meta.url))
const r = await build({
  entryPoints: [join(raiz, 'src/main.jsx')],
  bundle: true, minify: true, write: false, outdir: 'out', format: 'iife', target: ['es2020'],
  jsx: 'automatic', loader: { '.svg': 'text', '.js': 'jsx', '.woff2': 'dataurl' }, legalComments: 'none',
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
<title>ConectaTreina</title>
<meta name="claude:search" content="Protótipo navegável de uma biblioteca digital de aprendizagem interna, com trilhas de ambientação e capacitação, catálogo de materiais com busca e filtros, vídeos, quizzes, jogo, prova simulada, espaço de interação e uma página de bem-estar. Abre numa tela de login de demonstração; Início numa tela só com painel azul-marinho, botão "Comece por aqui" e blocos de tópicos; menus de tópicos, novidades e perfil no cabeçalho. Paleta azul e vermelho. Parecido com um portal de treinamento corporativo ou um LMS.">
<meta name="description" content="ConectaTreina · Biblioteca Digital de Aprendizagem · protótipo de demonstração">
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
mkdirSync(join(raiz, 'dist'), { recursive: true })
writeFileSync(join(raiz, 'dist/index.html'), html)
// Cópia para o GitHub Pages (pasta docs na raiz do repositório).
mkdirSync(join(raiz, '../docs'), { recursive: true })
writeFileSync(join(raiz, '../docs/index.html'), html)
writeFileSync(join(raiz, '../docs/.nojekyll'), '')
console.log(`dist/index.html gerado: ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`)

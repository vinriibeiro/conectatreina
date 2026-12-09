import { createRoot } from 'react-dom/client'
import { ProvedorApp } from './estado.jsx'
import App from './App.jsx'
import './fonte.css'
import './estilos.css'
import './acolhimento.css'
import './inicio.css'
import './topicos.css'

createRoot(document.getElementById('raiz')).render(
  <ProvedorApp><App /></ProvedorApp>,
)

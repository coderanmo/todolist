import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

let rooElement=document.getElementById('root')
createRoot(rooElement).render(
  <div>
    <App/>
  </div>
)

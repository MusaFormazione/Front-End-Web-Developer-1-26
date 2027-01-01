import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Uncontrolled from './studio/Uncontrolled.jsx'
import Controlled from './studio/Controlled.jsx'
import Effect from './studio/Effect.jsx'

// prendiamo i task salvati nel localStorage, oppure inizializziamo un array vuoto se non ci sono task salvati
const taskSalvati = JSON.parse(localStorage.getItem("taskSalvati")) || [];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Controlled/> */}
    {/* <Uncontrolled/> */}
    {/* <Effect/> */}
    <App taskIniziali={taskSalvati} />
  </StrictMode>,
)

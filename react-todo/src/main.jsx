import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Uncontrolled from './studio/Uncontrolled.jsx'
import Controlled from './studio/Controlled.jsx'
import Effect from './studio/Effect.jsx'
import Card from './studio/Card.jsx'
// prendiamo i task salvati nel localStorage, oppure inizializziamo un array vuoto se non ci sono task salvati
const taskSalvati = JSON.parse(localStorage.getItem("taskSalvati")) || [];
import UtenteProvider from './studio/UtenteProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Controlled/> */}
    {/* <Uncontrolled/> */}
    {/* <Effect/> */}
    {/* <Card/>
    <Card> 
      <h2>iPhone</h2><h3>999.99</h3>
    </Card>
    <Card>
      <p>benvenuto utente registrato!</p>
    </Card>
    <Card>
      <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1csGB3OSm8uPZ1ju77rgYACS7HWHcIYH5GP0FbIQHFw&s=10'/>
    </Card> */}
    <UtenteProvider>
      <App taskIniziali={taskSalvati} />
    </UtenteProvider>
  </StrictMode>,
)

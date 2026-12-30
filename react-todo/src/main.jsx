import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Uncontrolled from './studio/Uncontrolled.jsx'
import Controlled from './studio/Controlled.jsx'
import Effect from './studio/Effect.jsx'
import Card from './studio/Card.jsx'
// importiamo i provider necessari per il contesto dell'applicazione
import { TaskProvider } from './components/TasksContext.jsx'
import UtenteProvider from './studio/UtenteProvider.jsx'
import { FiltersProvider } from './components/FiltersContext.jsx'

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
    <TaskProvider>
      <FiltersProvider>
        <UtenteProvider>
          <App />
        </UtenteProvider>
      </FiltersProvider>
    </TaskProvider>
  </StrictMode>,
)

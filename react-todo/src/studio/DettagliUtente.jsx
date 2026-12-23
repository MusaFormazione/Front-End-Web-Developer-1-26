import UtenteContext from "./utenteContext"
import { useContext } from "react"

export default function DettagliUtente() {
  const {ruolo, setRuolo} = useContext(UtenteContext);

  return (
    <div>
      <p>Il tuo ruolo è: {ruolo}</p>
    </div>
  )
}
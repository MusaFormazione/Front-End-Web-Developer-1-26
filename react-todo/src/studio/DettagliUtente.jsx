import {useUtente} from "./utenteContext"

export default function DettagliUtente() {
  const {ruolo, setRuolo} = useUtente();

  return (
    <div>
      <p>Il tuo ruolo è: {ruolo}</p>
    </div>
  )
}
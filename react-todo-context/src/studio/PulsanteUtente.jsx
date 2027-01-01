import {useUtente} from "./utenteContext";

export default function PulsanteUtente() {
  const {ruolo, setRuolo} = useUtente();

  return (
    <button onClick={() => setRuolo('Admin')}>Cambia ruolo</button>
  )
}
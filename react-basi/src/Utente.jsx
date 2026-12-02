// Una prop viene passata al componente come argomento
// va messa all'interno delle parentesi graffe
function Utente({nome}) {
  return(
    // Mostra il nome dell'utente passato come prop
    <h3>{nome}</h3>
  )
}

export default Utente
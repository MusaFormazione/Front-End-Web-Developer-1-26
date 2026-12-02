import './Citta.css';

function Citta({nome, visitata}) {
  // visitata è un booleano, quindi lo posso usare in un'operazione condizionale
  // const testo = visitata ? "Già vista" : "Da visitare";

  return(
    // Applichiamo una classe CSS aggiuntiva se la città è già stata visitata
    <div className={`citta ${visitata ? 'visitata' : ''}`}>
      <h3>{nome}</h3>
      {/* Possiamo fare rendering condizionale di contenuti */}
      {
        visitata ? (
          <div>
            <p>Già vista</p>
            <p>Bellissima!!!</p>
          </div> 
        ) : (
         <p>Devo ancora visitarla</p>
        )
      }
    </div>
  )
}

export default Citta;
import './App.css'
import Animale from './Animale.jsx';
import Utente from './Utente.jsx';
import Citta from './Citta.jsx';
import Contatore from './Contatore.jsx';

function App() {
  const totaleAnimali = 2 + 1;
  const nome = "Davide";
  const utenti = ["Anna", "Bob", "Charlie"];
  // Creiamo una lista di componenti Utente a partire dall'array di nomi degli utenti
  const listaUtenti = utenti.map(nomeUtente => <Utente nome={nomeUtente} />);
 
  const cities = [
    {nome: "Roma", visitata: true},
    {nome: "Londra", visitata: true},
    {nome: "Tokyo", visitata: false}
  ]
  // Creiamo una lista di componenti Citta a partire dall'array di città
  const citiesList = cities.map(city => <Citta nome={city.nome} visitata={city.visitata}/>)

  return (
    <div onClick={()=>{console.log("ciao")}}>
      <h1>Ciao, io sono {nome.toUpperCase()}!</h1>
      <h2 className="titolo">I miei {totaleAnimali} animali domestici</h2>
      {listaUtenti}
      {citiesList}
      <Contatore/>
      <br/>
        {/* Lista degli animali domestici
        Le props vengono passate al componente Animale come argomenti
        Possono essere di qualsiasi tipo, come stringhe, numeri, boleani o qualsiasi altro tipo di dato.
        */}
        <Animale nome={"Loki"} tipo={"cane"} eta={10} />
        <Animale nome={"Bonnie"} tipo={"cane"} eta={10}/>
        <Animale nome={"Babuffo"} tipo={"gatto"} eta={14} />
    </div>
  )
}


export default App

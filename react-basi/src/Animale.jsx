import './Animale.css';

// Le props vengono passate al componente come argomento
// vanno messe all'interno delle parentesi graffe
function Animale({nome, tipo, eta}) {
  return(
    <section className='animale'>
      <h1>{tipo}</h1>
      <h2>Età: {eta}</h2>
      <p>Ciao, mi chiamo {nome}!</p>
    </section>
  )
}

export default Animale;
import { useState, useEffect } from 'react'
import Loader from './Loader';
import Error from './Error';
import Product from './Product';

export default function Products() {
  // gestiamo lo stato del componente: prodotti, errore e caricamento
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(async () => {
    // fetch dei prodotti all'avvio del componente
    async function fetchProducts() {
      // resettiamo lo stato prima di iniziare il fetch
      setError("");
      setProducts([]);
      // impostiamo lo stato di caricamento a true prima di iniziare il fetch
      setIsLoading(true);
      // eseguiamo il fetch dei prodotti con try/catch per gestire eventuali errori
      try {
        const risposta = await fetch('https://fakestoreapi.com/products');
        const dati = await risposta.json();
        // se la risposta è ok, aggiorniamo lo stato dei prodotti
        setProducts(dati);
      } catch(errore) {
        // se si verifica un errore, aggiorniamo lo stato dell'errore
        setError("Ops, si è verificato un errore")
      }
      // al termine del fetch, impostiamo lo stato di caricamento a false
      setIsLoading(false);
    }
    // chiamiamo la funzione fetchProducts per avviare il fetch dei prodotti
    fetchProducts();
  }, [])
  
  // empty state
  let productList = <p>Nessun prodotto!!!</p>
  // loading state
  if(isLoading) {
    productList = <Loader/>
  }
  // error state
  if(error) {
    productList = <Error messaggio={error} />
  }
  // happy path
  if(products.length > 0) {
    productList = products.map(product => <Product key={product.id} title={product.title}/>);
  }
  
  // dopo aver definito tutta la logica, possiamo renderizzare il componente
  return (
    <div>
      {productList}
    </div>
  )
}
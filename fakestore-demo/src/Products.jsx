import { useState, useEffect } from 'react'
import Loader from './Loader';
import Error from './Error';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      try {
        const risposta = await fetch('https://fakestoreapi.com/products');
        const dati = await risposta.json();
        setProducts(dati);
      } catch(errore) {
        setError("Ops, si è verificato un errore")
      }
      setIsLoading(false);
    }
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
    productList = products.map(product => <h2 key={product.id}>{product.title}</h2>);
  }
  
  
  return (
    <div>
      {productList}
    </div>
  )
}
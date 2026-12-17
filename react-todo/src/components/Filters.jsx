function Filters({impostaFiltro}) {
  // componente per filtrare gli elementi della lista in base al loro stato
  // riceve una funzione "impostaFiltro" come prop per aggiornare il filtro corrente
  return (
    <div>
      <button onClick={() => impostaFiltro("tutti")}>Tutti</button>
      <button onClick={() => impostaFiltro("rimasti")}>Rimasti</button>
      <button onClick={() => impostaFiltro("completati")}>Completati</button>
    </div>
  )
}

export default Filters;
function Filters({impostaFiltro, filtroAttuale}) {
  // componente per filtrare gli elementi della lista in base al loro stato
  // riceve una funzione "impostaFiltro" come prop per aggiornare il filtro corrente
  return (
    <div>
      <button className={filtroAttuale === "tutti" ? 'active' : ''} onClick={() => impostaFiltro("tutti")}>Tutti</button>
      <button className={filtroAttuale === "rimasti" ? 'active' : ''} onClick={() => impostaFiltro("rimasti")}>Rimasti</button>
      <button className={filtroAttuale === "completati" ? 'active' : ''} onClick={() => impostaFiltro("completati")}>Completati</button>
    </div>
  )
}

export default Filters;
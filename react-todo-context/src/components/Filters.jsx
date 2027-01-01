import { FILTERS_ACTIONS } from "./filtersActions";
import { useFilters, useFiltersDispatch } from "./FiltersContext";

// componente per gestire i filtri dei task: nessuna prop, utilizza il contesto dei filtri
function Filters() {
  const {tipoFiltro} = useFilters();
  const dispatch = useFiltersDispatch();

  function impostaFiltro(testoFiltro) {
    dispatch({type: FILTERS_ACTIONS.IMPOSTA_TIPO_FILTRO, payload: testoFiltro})
  }

  return (
    <div>
      <button className={tipoFiltro === "tutti" ? 'active' : ''} onClick={() => impostaFiltro("tutti")}>Tutti</button>
      <button className={tipoFiltro === "rimasti" ? 'active' : ''} onClick={() => impostaFiltro("rimasti")}>Rimasti</button>
      <button className={tipoFiltro === "completati" ? 'active' : ''} onClick={() => impostaFiltro("completati")}>Completati</button>
    </div>
  )
}

export default Filters;
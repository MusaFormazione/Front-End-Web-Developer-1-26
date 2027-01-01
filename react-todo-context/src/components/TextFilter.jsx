import { FILTERS_ACTIONS } from "./filtersActions";
import { useFilters, useFiltersDispatch } from "./FiltersContext";

// componente per filtrare i task: con il testo inserito nell'input viene aggiornato lo stato del filtro in App.jsx
export default function TextFilter() {
  const {testoFiltro} = useFilters();
  const dispatch = useFiltersDispatch();

  function aggiornaTesto(nuovoTesto) {
    dispatch({type: FILTERS_ACTIONS.IMPOSTA_TESTO_FILTRO, payload: nuovoTesto})
  }
  
  return (
    <input 
      type="text" 
      placeholder="filtra task..."
      value={testoFiltro}
      onChange={(event) => aggiornaTesto(event.target.value)}
      />
  )
}
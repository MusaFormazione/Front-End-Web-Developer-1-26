import { FILTERS_ACTIONS } from "./filtersActions";

export default function filtersReducer(filters, action) {
  switch(action.type) {
    case FILTERS_ACTIONS.IMPOSTA_TIPO_FILTRO:
      return {
        ...filters,
        tipoFiltro: action.payload
      };
    case FILTERS_ACTIONS.IMPOSTA_TESTO_FILTRO:
      return {
        ...filters,
        testoFiltro: action.payload
      };
    default:
      return new Error(`Questo tipo di filtro non esiste: ${action.type}`)
  }
}
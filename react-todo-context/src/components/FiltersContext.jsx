import { createContext, useReducer, useContext } from "react"
import filtersReducer from "./filtersReducer";

// contesto per i filtri dei task
const FiltersContext = createContext(null);
const FiltersDispatchContext = createContext(null);

// stato iniziale dei filtri
const filtriIniziali = {
  tipoFiltro: "tutti",
  testoFiltro: ""
}

export function FiltersProvider({children}) {
  // utilizziamo useReducer per gestire lo stato dei filtri
  const [filters, dispatch] = useReducer(filtersReducer, filtriIniziali);

  // forniamo i task e il dispatch ai componenti figli tramite i contesti
  return(
    <FiltersContext value={filters}>
      <FiltersDispatchContext value={dispatch}>
        {children}
      </FiltersDispatchContext>
    </FiltersContext>
  )
}

// hook personalizzati per accedere ai filtri e al dispatch dei filtri
export function useFilters() {
  return useContext(FiltersContext);
}
export function useFiltersDispatch() {
  return useContext(FiltersDispatchContext);
}
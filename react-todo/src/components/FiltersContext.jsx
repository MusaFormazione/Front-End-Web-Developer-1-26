import { createContext, useReducer, useContext } from "react"
import filtersReducer from "./filtersReducer";

const FiltersContext = createContext(null);
const FiltersDispatchContext = createContext(null);

const filtriIniziali = {
  tipoFiltro: "tutti",
  testoFiltro: ""
}

export function FiltersProvider({children}) {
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

export function useFilters() {
  return useContext(FiltersContext);
}
export function useFiltersDispatch() {
  return useContext(FiltersDispatchContext);
}
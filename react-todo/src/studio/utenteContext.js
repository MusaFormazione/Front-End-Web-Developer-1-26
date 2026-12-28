import { createContext, useContext } from "react";

const UtenteContext = createContext(null);

export function useUtente() {
  const context = useContext(UtenteContext);
  if(!context) {
    throw new Error("useUtente va usato all'interno di UtenteProvider!!!")
  }
  return context;
}

export default UtenteContext;
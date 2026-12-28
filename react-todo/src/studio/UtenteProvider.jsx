import UtenteContext from "./utenteContext";
import { useState } from "react";

export default function UtenteProvider({children}) {
  const [ruolo, setRuolo] = useState("editor");

  return (
    <UtenteContext value={{ruolo, setRuolo}}>
      {children}
    </UtenteContext>
  )
}
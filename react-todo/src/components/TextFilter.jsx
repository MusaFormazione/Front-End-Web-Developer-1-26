// componente per filtrare i task: con il testo inserito nell'input viene aggiornato lo stato del filtro in App.jsx
export default function TextFilter({testo, aggiornaTesto}) {
  return (
    <input 
      type="text" 
      placeholder="filtra task..."
      value={testo}
      onChange={(event) => aggiornaTesto(event.target.value)}
      />
  )
}
import classi from './card.module.css'

export default function Card({children}) {
  return (
    <div className={classi.miaCard}>
        testo di prova
        {children}
    </div>
  )
}
export default function Product({title}) {
  return(
    <div>
      <h2 className='text-lg md:text-3xl p-3 m-5 bg-fuchsia-200 dark:bg-fuchsia-900 dark:rounded-2xl dark:text-white'>
        {title}
      </h2>
    </div>
  )
}
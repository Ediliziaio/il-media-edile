import { Fragment } from 'react'
import { Link } from 'react-router'

/** Percorso di navigazione, uguale su tutte le pagine. */
export function Percorso({ tappe, qui }: { tappe?: [string, string][]; qui: string }) {
  return (
    <nav aria-label="Percorso" className="mb-3 flex items-center gap-2 text-[14px] text-grigio lg:mb-5">
      <Link to="/" className="py-2 underline-offset-4 hover:text-verde hover:underline">Home</Link>
      {tappe?.map(([to, nome]) => (
        <Fragment key={to}>
          <span aria-hidden="true">/</span>
          <Link to={to} className="whitespace-nowrap py-2 underline-offset-4 hover:text-verde hover:underline">{nome}</Link>
        </Fragment>
      ))}
      <span aria-hidden="true">/</span>
      <span className="truncate text-nero" aria-current="page">{qui}</span>
    </nav>
  )
}

import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getBySection } from '@/lib/articles'
import { sezioniInOrdine } from '@/lib/archivio'

/** Testata di blocco: titolo e rimando sulla stessa riga. */
export function TitoloBlocco({ id, titolo, children }: { id?: string; titolo: string; children?: ReactNode }) {
  return (
    <header className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2 id={id} className="titolo-blocco">{titolo}</h2>
      {children && <div className="text-[15px] text-grigio">{children}</div>}
    </header>
  )
}

/** Le sezioni della testata, con quanti articoli contengono. */
export function ElencoSezioni({ id, titolo, esclusa }: { id: string; titolo: string; esclusa?: string }) {
  return (
    <section aria-labelledby={id}>
      <TitoloBlocco id={id} titolo={titolo} />
      <ul className="border-t border-linea">
        {sezioniInOrdine.filter((s) => s.slug !== esclusa).map((s) => (
          <li key={s.slug}>
            <Link to={`/${s.slug}`} className="group flex min-h-[44px] items-center justify-between gap-x-4 border-b border-linea py-2">
              <span className="voce text-[17px] font-bold leading-tight">{s.name}</span>
              <span className="whitespace-nowrap text-[14px] text-grigio">{getBySection(s.slug).length} articoli</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

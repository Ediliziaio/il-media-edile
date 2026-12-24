import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getBySection } from '@/lib/articles'
import { sezioniInOrdine } from '@/lib/archivio'

/** Testata di blocco: filetto nero pieno, titolo e rimando sulla stessa riga. */
export function TitoloBlocco({ id, titolo, children }: { id?: string; titolo: string; children?: ReactNode }) {
  return (
    <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t-[3px] border-nero pt-3">
      <h2 id={id} className="titolo-blocco">{titolo}</h2>
      {children && <div className="text-[15px] text-grigio">{children}</div>}
    </header>
  )
}

/** Legenda dei codici: le sezioni con la sigla e quanti articoli contengono. */
export function LegendaSezioni({ id, titolo, esclusa }: { id: string; titolo: string; esclusa?: string }) {
  return (
    <section aria-labelledby={id}>
      <TitoloBlocco id={id} titolo={titolo} />
      <ul className="-mt-2">
        {sezioniInOrdine.filter((s) => s.slug !== esclusa).map((s) => (
          <li key={s.slug}>
            <Link to={`/${s.slug}`} className="group grid min-h-[44px] grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-2 border-b border-linea py-2">
              <span className="sigla">{s.sigla}</span>
              <span className="voce text-[17px] font-bold leading-tight">{s.name}</span>
              <span className="font-mono text-[13px] text-grigio">{getBySection(s.slug).length} articoli</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

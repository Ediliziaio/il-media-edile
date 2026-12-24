import type { ReactNode } from 'react'
import { ElencoSezioni } from '@/components/Blocco'
import { Percorso } from '@/components/Percorso'

/** Pagine di servizio: titolo e sezioni a sinistra, testo a destra. Sul telefono le sezioni vanno in fondo. */
export function PaginaDiTesto({ titolo, children }: { titolo: string; children: ReactNode }) {
  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui={titolo} />
      <div className="grid gap-x-12 lg:grid-cols-12 lg:grid-rows-[auto_minmax(0,1fr)] lg:border-t-[3px] lg:border-nero lg:pt-5">
        <h1 className="titolo-pagina border-b-[3px] border-nero pb-4 lg:col-span-5 lg:border-0 lg:pb-8">{titolo}</h1>
        <div className="mt-6 min-w-0 lg:col-span-7 lg:row-span-2 lg:mt-1">{children}</div>
        <aside aria-label="Sezioni della testata" className="mt-10 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-0">
          <div className="lg:sticky lg:top-6">
            <ElencoSezioni id="sezioni-e-codici" titolo="Le sezioni" />
          </div>
        </aside>
      </div>
    </main>
  )
}

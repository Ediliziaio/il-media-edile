import type { ReactNode } from 'react'
import { apertura, codice } from '@/lib/archivio'
import { LegendaSezioni } from '@/components/Blocco'
import { Percorso } from '@/components/Percorso'

/** Pagine di servizio: titolo e legenda dei codici a sinistra, testo a destra. Sul telefono la legenda va in fondo. */
export function PaginaDiTesto({ titolo, children }: { titolo: string; children: ReactNode }) {
  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui={titolo} />
      <div className="grid gap-x-12 lg:grid-cols-12 lg:grid-rows-[auto_minmax(0,1fr)] lg:border-t-[3px] lg:border-nero lg:pt-5">
        <h1 className="titolo-pagina border-b-[3px] border-nero pb-4 lg:col-span-5 lg:border-0 lg:pb-8">{titolo}</h1>
        <div className="mt-6 min-w-0 lg:col-span-7 lg:row-span-2 lg:mt-1">{children}</div>
        <aside aria-label="Sezioni della testata" className="mt-10 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-0">
          <div className="lg:sticky lg:top-6">
            <LegendaSezioni id="sezioni-e-codici" titolo="Sezioni e codici" />
            <p className="mt-3 text-[14px] leading-5 text-grigio">
              Ogni articolo ha un numero d’archivio, per esempio <span className="font-mono text-verde">{codice(apertura())}</span>:
              la sigla della sezione e l’ordine di pubblicazione. È un numero della testata, non un codice del produttore.
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}

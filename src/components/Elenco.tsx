import { Fragment } from 'react'
import type { Article } from '@/lib/articles'
import { AdSlot } from '@/components/AdSlot'
import { Riga } from '@/components/Scheda'

/** Elenco con miniature su due colonne. Gli spazi pubblicitari occupano una casella dell'elenco. */
export function Elenco({ articoli, ogni, spazio, sezione = true, className = '' }: {
  articoli: Article[]
  ogni?: number
  spazio?: (indice: number) => string
  sezione?: boolean
  className?: string
}) {
  return (
    <ul className={`grid gap-x-10 border-t border-linea lg:grid-cols-2 ${className}`}>
      {articoli.map((a, i) => (
        <Fragment key={a.slug}>
          <li><Riga a={a} foto sezione={sezione} /></li>
          {ogni && spazio && (i + 1) % ogni === 0 && (
            <li className="flex items-center border-b border-linea py-3">
              <AdSlot slot={spazio(i)} format="infeed" className="w-full" />
            </li>
          )}
        </Fragment>
      ))}
    </ul>
  )
}

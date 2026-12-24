import { Fragment } from 'react'
import type { Article } from '@/lib/articles'
import { AdSlot } from '@/components/AdSlot'
import { Riga } from '@/components/Scheda'

/** Elenco con la foto su due colonne. Lo spazio pubblicitario occupa una riga intera, a distanza dal precedente. */
export function Elenco({ articoli, ogni, spazio, sezione = false, className = '' }: {
  articoli: Article[]
  ogni?: number
  spazio?: (indice: number) => string
  sezione?: boolean
  className?: string
}) {
  return (
    <ul className={`grid gap-x-10 gap-y-7 lg:grid-cols-2 ${className}`}>
      {articoli.map((a, i) => (
        <Fragment key={a.slug}>
          <li><Riga a={a} larga sezione={sezione} /></li>
          {ogni && spazio && (i + 1) % ogni === 0 && articoli.length - i > 4 && (
            <li className="lg:col-span-2"><AdSlot slot={spazio(i)} format="infeed" /></li>
          )}
        </Fragment>
      ))}
    </ul>
  )
}

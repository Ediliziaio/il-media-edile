import type { Article } from '@/lib/articles'
import { Scheda } from '@/components/Scheda'

type Posto = { taglia: 'grande' | 'larga' | 'media'; cls: string }

const G: Posto = { taglia: 'grande', cls: 'lg:col-span-6 lg:row-span-2' }
const L: Posto = { taglia: 'larga', cls: 'lg:col-span-6' }
const M: Posto = { taglia: 'media', cls: 'lg:col-span-3' }
const INTERA: Posto = { taglia: 'larga', cls: 'lg:col-span-12' }

/** Righe da dodici colonne con schede di misura diversa; ogni quattro articoli il disegno si rovescia. */
function disegno(n: number, giro: number): Posto[] {
  const posti: Posto[] = []
  for (; posti.length + 4 <= n; giro++) posti.push(...(giro % 2 === 0 ? [G, M, M, L] : [L, G, M, M]))
  const resto = n - posti.length
  if (resto === 1) posti.push(INTERA)
  if (resto === 2) posti.push(L, L)
  if (resto === 3) posti.push(M, M, L)
  return posti
}

/** Le schede stanno sotto il titolo della loro sezione: la riga «Sezione» sarebbe un doppione. */
export function Griglia({ articoli, giro = 0 }: { articoli: Article[]; giro?: number }) {
  const posti = disegno(articoli.length, giro)
  return (
    <div className="grid gap-x-7 gap-y-6 lg:grid-cols-12 lg:gap-y-9">
      {articoli.map((a, i) => (
        <Scheda key={a.slug} a={a} sezione={false} taglia={posti[i].taglia} className={posti[i].cls} />
      ))}
    </div>
  )
}

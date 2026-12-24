import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { articles, SITE_NAME } from '@/lib/articles'
import { useSeo } from '@/lib/seo'
import { LegendaSezioni } from '@/components/Blocco'
import { Elenco } from '@/components/Elenco'

export default function SearchPage() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim()

  const results = useMemo(() => {
    if (!q) return []
    const terms = q.toLowerCase().split(/\s+/)
    return articles
      .map((a) => {
        const hay = `${a.title} ${a.answerBox} ${a.tags.join(' ')} ${a.category}`.toLowerCase()
        const score = terms.reduce((s, t) => s + (hay.includes(t) ? 1 : 0), 0)
        return { a, score }
      })
      .filter((r) => r.score > 0)
      .sort((x, y) => y.score - x.score)
      .map((r) => r.a)
  }, [q])

  useSeo({
    title: q ? `Ricerca: ${q} — ${SITE_NAME}` : `Cerca — ${SITE_NAME}`,
    description: `Risultati di ricerca su Il Media Edile per "${q}": notizie, classifiche e guide sull'edilizia.`,
  })

  return (
    <main className="pagina pt-6 lg:pt-10">
      <h1 className="titolo-pagina border-b-[3px] border-nero pb-5">
        {q ? <>Risultati per “{q}”</> : 'Cerca nel sito'}
      </h1>
      <p className="mb-1 mt-3 text-[15px] text-grigio">{results.length} articol{results.length === 1 ? 'o' : 'i'} trovat{results.length === 1 ? 'o' : 'i'}</p>
      {!q && (
        <div className="mt-6 max-w-xl">
          <LegendaSezioni id="sezioni-ricerca" titolo="Esplora le sezioni" />
        </div>
      )}
      {results.length > 0 && <Elenco articoli={results} ogni={5} spazio={(i) => `infeed-search-${i}`} className="mt-4" />}
      {q && results.length === 0 && (
        <p className="py-8 text-[17px] text-testo">Nessun risultato. Prova con termini più generici, ad esempio “serramenti”, “bonus” o “cantieri”.</p>
      )}
    </main>
  )
}

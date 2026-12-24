import { Link } from 'react-router'
import { useSeo } from '@/lib/seo'
import { notFoundSeo } from '@/lib/seoData'
import { ElencoSezioni } from '@/components/Blocco'

/**
 * Pagina 404. Servita da Vercel come dist/404.html (status HTTP 404) per ogni
 * URL senza file statico corrispondente, e resa client-side dalla rotta "*".
 * Marcata noindex (il meta robots viene forzato nel prerender per 404.html).
 */
export default function NotFound() {
  useSeo(notFoundSeo())
  return (
    <main className="pagina pt-8 lg:pt-14">
      <div className="grid gap-x-12 gap-y-9 lg:grid-cols-2">
        <div>
          <p className="text-[4.5rem] font-extrabold leading-none tracking-[-0.05em] text-verde">404</p>
          <h1 className="titolo-pagina mt-2">Pagina non trovata</h1>
          <p className="mt-4 max-w-[46ch] text-[1.125rem] leading-[1.5] text-testo">
            La pagina che cerchi non esiste o è stata spostata. Riparti dalla home o esplora le sezioni.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link to="/" className="bottone">Torna alla home</Link>
            <Link to="/classifiche" className="bottone-vuoto">Le Classifiche</Link>
          </div>
        </div>
        <ElencoSezioni id="sezioni-404" titolo="Sezioni del sito" />
      </div>
    </main>
  )
}

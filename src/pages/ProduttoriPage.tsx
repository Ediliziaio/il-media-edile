import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { brands } from '@/data/brands.generated'
import { useSeo } from '@/lib/seo'
import { produttoriSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { Percorso } from '@/components/Percorso'

/** Iniziale usata per raggruppare l'indice (le cifre finiscono in "#"). */
const initial = (n: string) => {
  const c = n.trim().charAt(0).toUpperCase()
  return /[A-Z]/.test(c) ? c : '#'
}

export default function ProduttoriPage() {
  useSeo(produttoriSeo())

  const [query, setQuery] = useState('')
  const [filtroSezione, setFiltroSezione] = useState('')

  const sezioni = [...new Set(brands.flatMap((b) => b.sezioni))].sort()
  const conSito = brands.filter((b) => b.url).length

  /* Il filtro e' puramente client-side: il render iniziale (e quindi l'HTML
     prerenderizzato dato ai crawler) contiene sempre tutti i marchi. */
  const norm = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  const visibili = useMemo(() => {
    const q = norm(query.trim())
    return brands.filter((b) => {
      if (filtroSezione && !b.sezioni.includes(filtroSezione)) return false
      if (!q) return true
      return (
        norm(b.nome).includes(q) ||
        b.voci.some((v) => norm(v.classifica).includes(q) || norm(v.descrizione || '').includes(q))
      )
    })
  }, [query, filtroSezione])

  const letters = [...new Set(visibili.map((b) => initial(b.nome)))].sort()
  const filtroAttivo = query.trim() !== '' || filtroSezione !== ''

  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui="Produttori" />

      <header className="mb-7 border-b-[3px] border-nero pb-5">
        <h1 className="titolo-pagina">Indice dei marchi e prodotti</h1>
        <div className="mt-4 grid gap-x-10 gap-y-3 text-[16px] leading-[1.55] text-testo lg:grid-cols-3">
          <p>
            I <strong>{brands.length} marchi</strong> valutati nelle nostre classifiche, raccolti in
            un unico indice: per ciascuno il settore di appartenenza, le classifiche in cui compare
            con la posizione ottenuta e il sito ufficiale, quando disponibile. Sono inclusi anche
            modelli e software citati per nome; bonus e categorie generiche di materiali restano nelle guide.
          </p>
          <p>
            L'indice è costruito sulle classifiche già pubblicate: nessun marchio vi compare a
            pagamento e nessuna posizione è in vendita. La valutazione resta quella dell'articolo di
            origine, con i criteri dichiarati caso per caso; qui trovi il rimando diretto all'analisi
            che l'ha prodotta. {conSito} schede riportano anche un sito ufficiale.
          </p>
          <p>
            Un'azienda può comparire in più classifiche quando opera su categorie diverse: in quel
            caso sono elencate tutte le presenze, ognuna con la propria posizione.
          </p>
        </div>
      </header>

      <section className="mb-5 bg-tavola p-4 lg:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex-1">
            <span className="mb-1 block text-[15px] font-bold">Cerca un marchio, un prodotto o una classifica</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Es. Internorm, calcestruzzo, pompe di calore…"
              className="campo"
            />
          </label>
          <label className="sm:w-72">
            <span className="mb-1 block text-[15px] font-bold">Settore</span>
            <select value={filtroSezione} onChange={(e) => setFiltroSezione(e.target.value)} className="campo">
              <option value="">Tutti i settori</option>
              {sezioni.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-3 text-[15px] text-testo" aria-live="polite">
          {filtroAttivo ? (
            <>
              <strong>{visibili.length}</strong>{' '}
              {visibili.length === 1 ? 'voce trovata' : 'voci trovate'} su {brands.length}
              {' · '}
              <button type="button" onClick={() => { setQuery(''); setFiltroSezione('') }} className="link">
                azzera i filtri
              </button>
            </>
          ) : (
            <>Tutte le <strong>{brands.length}</strong> voci. Digita per restringere l'elenco.</>
          )}
        </p>
      </section>

      <nav aria-label="Indice alfabetico" className="mb-7">
        <ul className="flex flex-wrap gap-1.5">
          {letters.map((l) => (
            <li key={l}>
              <a
                href={`#lettera-${l}`}
                className="inline-flex h-10 w-10 items-center justify-center border border-nero font-mono text-[15px] font-medium hover:border-verde hover:bg-verde hover:text-white"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[14px] leading-5 text-grigio">
          Settori rappresentati: {sezioni.join(' · ')}
        </p>
      </nav>

      <AdSlot slot="leaderboard-produttori" format="leaderboard" className="mb-8" />

      {filtroAttivo && visibili.length === 0 && (
        <p className="border-y border-nero py-6 text-[17px] text-testo">
          Nessuna voce corrisponde alla ricerca. Prova con il nome del marchio o con la
          categoria di prodotto, per esempio &laquo;serramenti&raquo; o &laquo;isolanti&raquo;.
        </p>
      )}

      {letters.map((l, li) => (
        <section key={l} id={`lettera-${l}`} className="mb-7 scroll-mt-4">
          <div className="grid gap-x-6 border-t-[3px] border-nero pt-2 lg:grid-cols-[5rem_minmax(0,1fr)]">
            <h2 className="text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] text-verde lg:pt-1.5 lg:text-[3rem]">{l}</h2>
            <div className="grid gap-x-10 md:grid-cols-2">
              {visibili
                .filter((b) => initial(b.nome) === l)
                .map((b) => (
                  <article key={b.nome} className="border-b border-linea py-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[1.1875rem] font-bold leading-tight tracking-[-0.01em]">{b.nome}</h3>
                      {b.url && (
                        <a href={b.url} target="_blank" rel="nofollow noopener noreferrer" className="link shrink-0 text-[14px]">
                          sito ufficiale<span aria-hidden="true"> ↗</span>
                        </a>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[13px] leading-5 text-grigio">{b.sezioni.join(' · ')}</p>
                    <ul className="mt-1.5 space-y-1">
                      {b.voci.map((v, i) => (
                        <li key={i} className="grid grid-cols-[2.25rem_minmax(0,1fr)] text-[15px] leading-[1.4]">
                          <span className="font-mono text-[13px] leading-[21px] text-verde">{v.rank ? `#${v.rank}` : '—'}</span>
                          <Link to={`/${v.sectionSlug}/${v.slug}`} className="text-testo underline decoration-linea underline-offset-[3px] hover:decoration-verde">
                            {v.classifica}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
            </div>
          </div>
          {li === 1 && <AdSlot slot="infeed-produttori" format="infeed" className="mt-7" />}
        </section>
      ))}
    </main>
  )
}

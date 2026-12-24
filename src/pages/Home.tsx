import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getBySection, type Article } from '@/lib/articles'
import { vociClassifica } from '@/lib/archivio'
import { primaPagina } from '@/lib/primaPagina'
import { useSeo } from '@/lib/seo'
import { homeSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { LegendaSezioni, TitoloBlocco } from '@/components/Blocco'
import { Griglia } from '@/components/Griglia'
import { NewsletterBox } from '@/components/NewsletterBox'
import { Riga, Scheda, SchedaApertura } from '@/components/Scheda'
import { VoceClassifica } from '@/components/VoceClassifica'

const pagina = primaPagina()

export default function Home() {
  const { primo, recenti, prodotti, classifiche, fasce, news, archivio } = pagina
  const [r1, r2, r3, r4, r5, ...altri] = recenti
  const voci = classifiche.reduce((n, a) => n + vociClassifica(a), 0)

  useSeo(homeSeo())

  return (
    <main className="pagina pt-5 lg:pt-8">
      {/* H1 unico della home: definisce l'entità della testata per i motori.
          sr-only per non competere con il masthead grafico dell'Header. */}
      <h1 className="sr-only">
        Il Media Edile — prodotti e marchi dell'edilizia italiana: classifiche dei
        produttori, confronti tra prodotti e dati scaricabili
      </h1>

      <SchedaApertura a={primo} prima />

      <AdSlot slot="leaderboard-top" format="leaderboard" className="mt-8" />

      {/* Appena pubblicati: una scheda grande su due righe, le altre di larghezze sfalsate */}
      <section aria-labelledby="mostread" className="mt-9">
        <TitoloBlocco id="mostread" titolo="Appena pubblicati" />
        <div className="grid gap-x-7 gap-y-6 lg:grid-cols-12 lg:gap-y-9">
          {r1 && <Scheda a={r1} taglia="grande" className="lg:col-span-5 lg:row-span-2" />}
          {r2 && <Scheda a={r2} className="lg:col-span-4" />}
          {r3 && <Scheda a={r3} className="lg:col-span-3" />}
          {r4 && <Scheda a={r4} className="lg:col-span-3" />}
          {r5 && <Scheda a={r5} className="lg:col-span-4" />}
          {altri.map((a) => (
            <Scheda key={a.slug} a={a} className="lg:col-span-3" />
          ))}
          <AdSlot slot="mpu-1" format="rectangle" className="lg:col-span-3" />
        </div>
      </section>

      {prodotti.length > 0 && (
        <BloccoSezione slug="materiali-prodotti" nome="Materiali e Prodotti">
          <Griglia articoli={prodotti} />
        </BloccoSezione>
      )}

      <AdSlot slot="billboard-mid" format="billboard" className="mt-10" />

      {/* Classifiche: tutte, in forma d'indice */}
      <section aria-labelledby="classifiche" className="mt-9">
        <TitoloBlocco id="classifiche" titolo="Le Classifiche">
          {classifiche.length} classifiche, {voci} voci. Criteri dichiarati,{' '}
          <Link to="/dati" className="link">dati scaricabili in CSV</Link>
        </TitoloBlocco>
        <ul className="-mt-2 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
          {classifiche.map((a) => (
            <li key={a.slug}><VoceClassifica a={a} /></li>
          ))}
        </ul>
      </section>

      {fasce.map((fascia) =>
        fascia.length === 2 ? (
          <div key={fascia[0].sezione.slug} className="grid gap-x-10 lg:grid-cols-2">
            {fascia.map((s) => (
              <BloccoSezione key={s.sezione.slug} slug={s.sezione.slug} nome={s.sezione.name}>
                <InElenco articoli={s.articoli} />
              </BloccoSezione>
            ))}
          </div>
        ) : (
          <BloccoSezione key={fascia[0].sezione.slug} slug={fascia[0].sezione.slug} nome={fascia[0].sezione.name}>
            <InElenco articoli={fascia[0].articoli} doppio />
          </BloccoSezione>
        ),
      )}

      {news && (
        <BloccoSezione id="news-section" slug="news" nome="News">
          <div className="grid gap-x-7 gap-y-6 lg:grid-cols-12">
            {news.articoli.slice(0, 2).map((a, i) => (
              <Scheda key={a.slug} a={a} sezione={false} className={i === 0 ? 'lg:col-span-5' : 'lg:col-span-4'} />
            ))}
            <AdSlot slot="mpu-2" format="rectangle" className="lg:col-span-3 lg:col-start-10" />
          </div>
          {news.articoli.length > 2 && (
            <ul className="mt-3 grid gap-x-8 lg:grid-cols-2">
              {news.articoli.slice(2).map((a) => (
                <li key={a.slug}><Riga a={a} sezione={false} /></li>
              ))}
            </ul>
          )}
        </BloccoSezione>
      )}

      <AdSlot slot="infeed-news" format="infeed" className="mt-10" />

      <div className="mt-9 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-9">
          {archivio.length > 0 && (
            <section aria-labelledby="archivio">
              <TitoloBlocco id="archivio" titolo="Dall’archivio" />
              <ul className="-mt-2 grid gap-x-8 md:grid-cols-2">
                {archivio.map((a) => (
                  <li key={a.slug}><Riga a={a} /></li>
                ))}
              </ul>
            </section>
          )}
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
            <LegendaSezioni id="sezioni-side" titolo="Esplora le sezioni" />
            <NewsletterBox />
          </div>
        </div>
        <div>
          <AdSlot slot="halfpage-home" format="halfpage" className="lg:sticky lg:top-6" />
        </div>
      </div>
    </main>
  )
}

function BloccoSezione({ slug, nome, id = `section-${slug}`, children }: { slug: string; nome: string; id?: string; children: ReactNode }) {
  const n = getBySection(slug).length
  return (
    <section aria-labelledby={id} className="mt-10">
      <TitoloBlocco id={id} titolo={nome}>
        <Link to={`/${slug}`} className="link">Tutta la sezione ({n})</Link>
      </TitoloBlocco>
      {children}
    </section>
  )
}

/** Il più recente con la tavola, gli altri in elenco (su due colonne quando la fascia è intera). */
function InElenco({ articoli: [primo, ...altri], doppio = false }: { articoli: Article[]; doppio?: boolean }) {
  return (
    <>
      <Scheda a={primo} taglia="larga" sezione={false} />
      {altri.length > 0 && (
        <ul className={`mt-5 border-t border-linea ${doppio ? 'grid gap-x-8 lg:grid-cols-2' : ''}`}>
          {altri.map((a) => (
            <li key={a.slug}><Riga a={a} sezione={false} /></li>
          ))}
        </ul>
      )}
    </>
  )
}

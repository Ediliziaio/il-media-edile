import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getBySection, type Article } from '@/lib/articles'
import { primaPagina } from '@/lib/primaPagina'
import { useSeo } from '@/lib/seo'
import { homeSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { ElencoSezioni, TitoloBlocco } from '@/components/Blocco'
import { ClassificaInFila, ClassificaInTesta } from '@/components/Classifica'
import { NewsletterBox } from '@/components/NewsletterBox'
import { Apertura, Foto, Riga, Scaffale, Scheda, Testo } from '@/components/Scheda'

const pagina = primaPagina()

export default function Home() {
  const { primo, spalla, scaffale, classifiche, quanteClassifiche, prodotti, impianti, mercato, coppia, sostenibilita, news, aziende } = pagina
  const [inTesta, ...inFila] = classifiche
  const [p1, p2, ...pAltri] = prodotti
  const [m1, ...mAltri] = mercato.articoli
  const [i1, ...iAltri] = impianti.articoli

  useSeo(homeSeo())

  return (
    <main className="pagina pt-0 sm:pt-5 lg:pt-7">
      {/* H1 unico della home: definisce l'entità della testata per i motori.
          sr-only per non competere con il masthead grafico dell'Header. */}
      <h1 className="sr-only">
        Il Media Edile — prodotti e marchi dell'edilizia italiana: classifiche dei
        produttori, confronti tra prodotti e dati scaricabili
      </h1>

      <Apertura a={primo} spalla={spalla} prima />

      <AdSlot slot="leaderboard-top" format="leaderboard" className="mt-8" />

      <section aria-labelledby="mostread" className="mt-9">
        <TitoloBlocco id="mostread" titolo="Appena pubblicati" />
        <Scaffale articoli={scaffale} />
      </section>

      {/* Classifiche: la più recente con i nomi in grande, le altre in fila */}
      <section aria-labelledby="classifiche" className="fascia mt-11">
        <TitoloBlocco id="classifiche" titolo="Le Classifiche">
          Criteri dichiarati, <Link to="/dati" className="link">dati scaricabili in CSV</Link>
        </TitoloBlocco>
        {inTesta && <ClassificaInTesta a={inTesta} />}
        <div className="mt-8 grid gap-x-7 gap-y-5 lg:grid-cols-4">
          {inFila.map((a) => <ClassificaInFila key={a.slug} a={a} />)}
        </div>
        <p className="mt-7 flex flex-wrap gap-3">
          <Link to="/classifiche" className="bottone">Tutte le {quanteClassifiche} classifiche</Link>
          <Link to="/produttori" className="bottone-vuoto">Indice dei produttori</Link>
        </p>
      </section>

      <AdSlot slot="billboard-mid" format="billboard" className="mt-10" />

      {/* Materiali e prodotti: due pezzi grandi affiancati, poi le righe */}
      {p1 && (
        <Sezione slug="materiali-prodotti" nome="Materiali e Prodotti">
          <div className="grid gap-x-9 gap-y-7 lg:grid-cols-12">
            <Scheda a={p1} taglia="forte" foto="aspect-[3/2] lg:aspect-[16/10]" sommario className="lg:col-span-7" />
            <div className="grid content-start gap-y-6 lg:col-span-5">
              {p2 && <Scheda a={p2} foto="aspect-[3/2] lg:aspect-[2/1]" />}
              {pAltri.map((a) => <Riga key={a.slug} a={a} />)}
            </div>
          </div>
        </Sezione>
      )}

      {/* Mercato: a sinistra gli articoli sui dati, a destra il pezzo con la foto */}
      {m1 && (
        <Sezione slug={mercato.sezione.slug} nome={mercato.sezione.name}>
          <div className="grid gap-x-9 gap-y-7 lg:grid-cols-12">
            <article className="group relative lg:order-2 lg:col-span-8">
              <Foto a={m1} className="mb-3 aspect-[3/2] lg:aspect-[21/10]" />
              <Testo a={m1} taglia="forte" sommario />
            </article>
            <div className="lg:col-span-4">
              <ul className="divide-y divide-linea border-t-[6px] border-verde">
                {mAltri.map((a) => (
                  <li key={a.slug} className="group relative py-3.5"><Testo a={a} taglia="breve" /></li>
                ))}
              </ul>
              <AdSlot slot="mpu-1" format="rectangle" className="mt-3" />
            </div>
          </div>
        </Sezione>
      )}

      {/* Impianti: foto larga con il titolo accanto */}
      {i1 && (
        <Sezione slug={impianti.sezione.slug} nome={impianti.sezione.name}>
          <article className="group relative grid items-end gap-x-9 gap-y-3 lg:grid-cols-12">
            <Foto a={i1} className="aspect-[3/2] lg:col-span-8 lg:aspect-[21/9]" />
            <div className="lg:col-span-4"><Testo a={i1} taglia="forte" sommario /></div>
          </article>
          {iAltri.length > 0 && (
            <div className="mt-6 grid gap-x-9 gap-y-5 lg:grid-cols-2">
              {iAltri.map((a) => <Riga key={a.slug} a={a} larga />)}
            </div>
          )}
        </Sezione>
      )}

      <AdSlot slot="infeed-news" format="infeed" className="mt-10" />

      <div className="grid gap-x-10 lg:grid-cols-2">
        {coppia.filter((b) => b.articoli.length).map(({ sezione, articoli: [primo, ...altri] }) => (
          <Sezione key={sezione.slug} slug={sezione.slug} nome={sezione.name}>
            <Scheda a={primo} taglia="medio" foto="aspect-[3/2] lg:aspect-[2/1]" sommario />
            <Righe articoli={altri} />
          </Sezione>
        ))}
      </div>

      {/* La mezza pagina sta accanto alle tre foto alte: gli annunci restano lontani fra loro */}
      <div className="grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Sezione slug={sostenibilita.sezione.slug} nome={sostenibilita.sezione.name}>
          <div className="grid gap-x-7 gap-y-6 lg:grid-cols-3">
            {sostenibilita.articoli.map((a, i) => (
              <Scheda key={a.slug} a={a} taglia={i ? 'breve' : 'medio'} foto="aspect-[3/2] lg:aspect-[4/5]" riga={i > 0} />
            ))}
          </div>
        </Sezione>
        <AdSlot slot="halfpage-home" format="halfpage" className="mt-10" />
      </div>

      <Sezione id="news-section" slug="news" nome="News">
        <div className="grid gap-x-9 gap-y-5 lg:grid-cols-2">
          {news.articoli.map((a) => <Riga key={a.slug} a={a} larga />)}
        </div>
      </Sezione>

      {aziende.length > 0 && (
        <section aria-labelledby="dalle-aziende" className="mt-10 border-t border-nero pt-5">
          <TitoloBlocco id="dalle-aziende" titolo="Dalle aziende">
            <Link to="/aziende-partner" className="link">Aziende partner</Link>
          </TitoloBlocco>
          <div className="grid gap-x-7 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
            {aziende.map((a) => <Scheda key={a.slug} a={a} taglia="breve" foto="aspect-[3/2] lg:aspect-[2/1]" riga />)}
          </div>
        </section>
      )}

      <div className="mt-10 grid items-start gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_300px]">
        <ElencoSezioni id="sezioni-side" titolo="Esplora le sezioni" />
        <NewsletterBox />
        <AdSlot slot="mpu-2" format="rectangle" className="self-end" />
      </div>
    </main>
  )
}

function Sezione({ slug, nome, id = `section-${slug}`, className = '', children }: { slug: string; nome: string; id?: string; className?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={`mt-10 ${className}`}>
      <TitoloBlocco id={id} titolo={nome}>
        <Link to={`/${slug}`} className="link">Tutta la sezione ({getBySection(slug).length})</Link>
      </TitoloBlocco>
      {children}
    </section>
  )
}

function Righe({ articoli }: { articoli: Article[] }) {
  return articoli.length ? (
    <div className="mt-6 grid gap-y-5 border-t border-linea pt-5">
      {articoli.map((a) => <Riga key={a.slug} a={a} />)}
    </div>
  ) : null
}

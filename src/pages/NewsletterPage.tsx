import { useSeo } from '@/lib/seo'
import { newsletterSeo } from '@/lib/seoData'
import { NewsletterBox } from '@/components/NewsletterBox'
import { AdSlot } from '@/components/AdSlot'
import { Percorso } from '@/components/Percorso'

export default function NewsletterPage() {
  useSeo(newsletterSeo())

  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui="Newsletter" />
      <h1 className="titolo-pagina border-b-[3px] border-nero pb-5">La newsletter del cantiere</h1>
      <div className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_440px]">
        <div>
          <p className="max-w-[60ch] text-[1.25rem] leading-[1.5] text-testo">
            Ogni mattina alle 7:00, prima del caffè del cantiere: le notizie che contano per chi costruisce,
            ristruttura e produce. Norme e bonus spiegati chiaro, prezzi dei materiali, le classifiche della settimana.
          </p>
          <ul className="mt-6 border-t border-linea text-[17px] leading-[1.45]">
            {[
              'Ogni mattina alle 7:00 — 3 minuti di lettura, zero riempitivi',
              'Doppio opt-in: confermi l\u2019iscrizione via email, nessuno spam',
              'Gratuita per sempre, cancellazione con un click',
              'Scritta dalla redazione, non dai comunicati stampa',
            ].map((text) => (
              <li key={text} className="border-b border-linea py-3">{text}</li>
            ))}
          </ul>
        </div>
        <div>
          <NewsletterBox />
        </div>
      </div>

      <section aria-labelledby="archive" className="mt-10 border-t-[3px] border-nero pt-3">
        <h2 id="archive" className="titolo-blocco">Archivio delle uscite</h2>
        <p className="mt-2 max-w-[70ch] text-[17px] leading-[1.6] text-testo">
          L'archivio pubblico delle newsletter sarà disponibile a breve: ogni uscita resterà consultabile online
          e indicizzabile, così i contenuti migliori continueranno a lavorare anche dopo l'invio.
        </p>
      </section>

      <AdSlot slot="leaderboard-newsletter" format="infeed" className="mt-9" />
    </main>
  )
}

import { Link } from 'react-router'
import { getRankings, articleUrl, formatDate } from '@/lib/articles'
import { codice, vociClassifica } from '@/lib/archivio'
import { useSeo } from '@/lib/seo'
import { datiSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { Percorso } from '@/components/Percorso'
import { Sponsor } from '@/components/Scheda'

/**
 * Catalogo dei dati aperti.
 *
 * Ogni classifica pubblicata è accompagnata da un CSV riutilizzabile: questa
 * pagina li raccoglie in un unico catalogo. È l'asset che distingue la testata
 * dagli altri portali di settore, che pubblicano solo testo.
 */
export default function DatiPage() {
  useSeo(datiSeo())

  const rankings = getRankings()
  const voci = rankings.reduce((n, a) => n + vociClassifica(a), 0)

  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui="Dati aperti" />

      <header className="mb-7 grid gap-x-8 gap-y-3 border-b-[3px] border-nero pb-5 lg:grid-cols-12">
        <h1 className="titolo-pagina lg:col-span-5">Dati aperti</h1>
        <div className="space-y-3 text-[17px] leading-[1.5] text-testo lg:col-span-7">
          <p>
            Ogni classifica che pubblichiamo è disponibile anche come <strong>file CSV</strong>:
            {' '}{rankings.length} dataset per un totale di <strong>{voci} voci</strong> con posizione,
            produttore e valutazione redazionale. Sono liberamente riutilizzabili — anche a fini
            commerciali — a condizione di citare la fonte.
          </p>
          <p className="bg-tavola px-4 py-3 text-[15px]">
            Licenza <strong>Creative Commons CC BY 4.0</strong> — citare “Il Media Edile” con il link
            all’articolo di origine.
          </p>
        </div>
      </header>

      <div className="grid gap-x-12 gap-y-9 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <table className="w-full border-collapse text-[16px] leading-[1.35]">
            <caption className="mb-2 text-left text-[15px] font-bold">Catalogo dei dataset pubblicati</caption>
            <thead className="hidden sm:table-header-group">
              <tr className="border-y-2 border-nero bg-tavola text-left">
                <th scope="col" className="px-3 py-2.5 font-bold">Dataset</th>
                <th scope="col" className="px-3 py-2.5 font-bold">Voci</th>
                <th scope="col" className="px-3 py-2.5 font-bold">Aggiornato</th>
                <th scope="col" className="px-3 py-2.5 font-bold">CSV</th>
              </tr>
            </thead>
            {/* Sul telefono ogni riga diventa una scheda: niente scorrimento laterale */}
            <tbody className="border-t border-linea">
              {rankings.map((a) => (
                <tr key={a.slug} className="flex flex-wrap items-center gap-x-4 border-b border-linea py-2 align-top sm:table-row sm:py-0">
                  <td className="w-full py-0.5 sm:w-auto sm:px-3 sm:py-2.5">
                    <Sponsor a={a} className="mb-1" />
                    <Link to={articleUrl(a)} className="voce font-bold tracking-[-0.01em]">{a.title}</Link>
                    <span className="mt-0.5 block font-mono text-[13px] text-grigio">
                      <span className="text-verde">{codice(a)}</span> · {a.section}
                    </span>
                  </td>
                  <td className="font-mono text-[13px] sm:px-3 sm:py-3">{vociClassifica(a)}<span className="sm:hidden"> voci</span></td>
                  <td className="whitespace-nowrap font-mono text-[13px] sm:px-3 sm:py-3">{formatDate(a.updated)}</td>
                  <td className="ml-auto sm:px-3 sm:py-1">
                    <a href={`/downloads/${a.slug}-classifica.csv`} download className="link inline-block py-2 text-[15px]">Scarica</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside aria-label="Barra laterale">
          <div className="space-y-8 lg:sticky lg:top-6">
            <AdSlot slot="mpu-dati" format="rectangle" />
            <section aria-labelledby="come-usare" className="border-t-[3px] border-nero pt-2.5">
              <h2 id="come-usare" className="text-[17px] font-extrabold tracking-[-0.01em]">Come usare i dati</h2>
              <div className="mt-1.5 space-y-3 text-[15px] leading-[1.5] text-testo">
                <p>
                  I file sono in formato CSV con codifica UTF-8 e separatore virgola. Le colonne sono
                  <strong> Posizione</strong>, <strong>Nome</strong>, <strong>Sito ufficiale</strong> e
                  <strong> Descrizione</strong>. Si aprono con qualsiasi foglio di calcolo e si importano
                  senza conversioni in Python, R o in un database.
                </p>
                <p>
                  La valutazione è redazionale e segue criteri dichiarati — qualità e prestazioni,
                  assistenza in Italia, innovazione, sostenibilità e rapporto qualità-prezzo — descritti
                  nella pagina <Link to="/chi-siamo" className="link">Chi siamo</Link>.
                  Nessuna posizione in classifica è acquistabile.
                </p>
                <p>
                  Attribuzione richiesta: <em>“Fonte: Il Media Edile — www.mediaedile.it”</em>, con link
                  all’articolo da cui il dataset proviene.
                </p>
              </div>
            </section>
            <section aria-labelledby="altri-indici">
              <h2 id="altri-indici" className="border-t-[3px] border-nero pt-2.5 text-[17px] font-extrabold tracking-[-0.01em]">
                Altri indici
              </h2>
              <ul>
                <li className="border-b border-linea py-2.5">
                  <Link to="/classifiche" className="voce text-[17px] font-bold">Le classifiche</Link>
                  <span className="block text-[14px] leading-5 text-grigio">Tutte le Top 10 e Top 5 pubblicate</span>
                </li>
                <li className="border-b border-linea py-2.5">
                  <Link to="/produttori" className="voce text-[17px] font-bold">Indice dei produttori</Link>
                  <span className="block text-[14px] leading-5 text-grigio">I marchi valutati, in ordine alfabetico</span>
                </li>
              </ul>
            </section>
          </div>
        </aside>
      </div>
    </main>
  )
}

import { Link, useParams } from 'react-router'
import { getArticle, formatDate, renderInline, heroImage, inlineImage, SITE_NAME, type ArticleBlock } from '@/lib/articles'
import { articoliInCoda, codice, contiene, etichettaSponsor, haFoto, marche, voceMarche } from '@/lib/archivio'
import { useSeo } from '@/lib/seo'
import { articleSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { TitoloBlocco } from '@/components/Blocco'
import { NewsletterBox } from '@/components/NewsletterBox'
import GooglePreferiti from '@/components/GooglePreferiti'
import { IndiceArticolo } from '@/components/IndiceArticolo'
import { Percorso } from '@/components/Percorso'
import { Attributo, NotaCodice, Riga, Scheda, Sponsor } from '@/components/Scheda'
import NotFound from './NotFound'

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticle(slug) : undefined

  // Articolo inesistente: pagina 404 unica del sito (coerente col 404.html
  // servito da Vercel → nessun mismatch d'idratazione).
  if (!article) return <NotFound />

  const toc = article.blocks.filter((b): b is Extract<ArticleBlock, { type: 'h2' }> => b.type === 'h2')
  const ranking = article.blocks.find((b): b is Extract<ArticleBlock, { type: 'ranking' }> => b.type === 'ranking')
  const nomi = marche(article)
  const coda = articoliInCoda(article)
  useSeo(articleSeo(article))

  return (
    <main className="pagina pt-3 lg:pt-5">
      <article itemScope itemType="https://schema.org/NewsArticle">
        <Percorso tappe={[[`/${article.sectionSlug}`, article.section]]} qui={article.title} />

        {/* Doppia pagina di catalogo: a sinistra titolo e sintesi, a destra tavola e scheda */}
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-2 xl:gap-x-12">
          <div className="flex min-w-0 flex-col">
            {etichettaSponsor(article) && (
              <p role="note" className="mb-3">
                <Sponsor a={article} />
              </p>
            )}
            <h1
              itemProp="headline"
              className="text-[2.125rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.75rem] xl:text-[3.25rem]"
            >
              {article.title}
            </h1>

            {/* Answer box — AEO / featured snippet */}
            <div className="mt-6 border-t-[3px] border-verde pt-3 lg:mt-7" data-answer>
              <p className="text-[17px] font-extrabold tracking-[-0.01em] text-verde">In sintesi</p>
              <p className="mt-1.5 text-[1.125rem] leading-[1.5] text-nero lg:text-[1.25rem] xl:text-[1.375rem] xl:leading-[1.45]" itemProp="description">
                {article.answerBox}
              </p>
            </div>
            <div className="mt-6 lg:mt-auto lg:pt-6">
              <GooglePreferiti />
            </div>
          </div>

          <div className="min-w-0">
            <figure>
              <div className="relative bg-tavola">
                <img
                  src={heroImage(article)}
                  alt={article.coverAlt ?? article.title}
                  width={1600}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                  itemProp="image"
                  className={`aspect-video w-full ${haFoto(article) ? 'object-cover' : 'object-contain'}`}
                />
                {haFoto(article) && <span className="codice codice-grande absolute left-0 top-0" aria-hidden="true">{codice(article)}</span>}
              </div>
              {article.coverCaption !== '' && (
                <figcaption className="mt-1.5 text-[13px] leading-5 text-grigio">
                  {article.coverCaption ?? `${article.title} — immagine de Il Media Edile`}
                </figcaption>
              )}
            </figure>

            <dl className="attributi mt-4 grid sm:grid-cols-2 sm:gap-x-8">
              <Attributo nome="N. d’archivio">{codice(article)}</Attributo>
              <Attributo nome="Sezione"><span itemProp="articleSection">{article.section}</span></Attributo>
              {nomi.length > 0 && <Attributo nome={voceMarche(article)} className="sm:col-span-2">{nomi.join(', ')}</Attributo>}
              <Attributo nome="Contiene" className="sm:col-span-2">{contiene(article)}</Attributo>
              <Attributo nome="Pubblicato">
                <time itemProp="datePublished" dateTime={article.date}>{formatDate(article.date)}</time>
                <meta itemProp="dateModified" content={article.updated} />
              </Attributo>
              {article.updated !== article.date && (
                <Attributo nome="Aggiornato"><time dateTime={article.updated}>{formatDate(article.updated)}</time></Attributo>
              )}
              <Attributo nome="Lettura">{article.readTime} minuti</Attributo>
              <Attributo nome="Autore" className={article.updated === article.date ? 'sm:col-span-2' : ''}>
                <span itemProp="author" itemScope itemType="https://schema.org/Organization">
                  <span itemProp="name">{article.author}</span>
                </span>
              </Attributo>
            </dl>
            <NotaCodice a={article} className="mt-2" />
          </div>
        </div>

        {/* Indice, testo e colonna */}
        <div className="mt-9 grid gap-x-10 gap-y-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[230px_minmax(0,1fr)_300px] xl:gap-x-12">
          <div className="lg:col-span-2 xl:col-span-1">
            <IndiceArticolo voci={[...toc, { id: 'faq', text: 'Domande frequenti (FAQ)' }]} />
          </div>

          <div className="min-w-0 max-w-[680px]">
            {article.slug === "top-10-imprese-costruzione-italiane" && (<aside className="prosa mb-8 border-y-[3px] border-nero py-5" aria-labelledby="esempio-operativo">
              <h2 id="esempio-operativo" className="!pt-0">Come confrontare due imprese senza confondere ricavi e ordini</h2>
              <p className="my-4">Esempio ipotetico in milioni di euro. Il gruppo A dichiara 900 di ricavi consolidati, di cui 360 in Italia. Il gruppo B dichiara 600, di cui 480 in Italia. A è più grande per ricavi complessivi, mentre B ha realizzato 120 milioni in più sul mercato italiano.</p><p className="my-4">Per verificare una posizione annota esercizio, bilancio consolidato o individuale e ripartizione geografica. Se manca il dato italiano, lascialo vuoto. Il valore degli ordini ancora da eseguire va in una colonna distinta.</p>
              <a className="link" href="/mercato/classifiche-imprese-costruzioni-leggere-dati">Leggi i criteri per confrontare i bilanci</a>
            </aside>)}
            {/* Download CSV della classifica */}
            {ranking && (
              <p className="mb-8 bg-tavola px-4 py-3.5 text-[15px] leading-[1.55] text-testo">
                <strong>Dati aperti:</strong> {ranking.items.length} posizioni, dati aggiornati al{' '}
                <time dateTime={article.updated}>{formatDate(article.updated)}</time>. Nessuna posizione è acquistabile:{' '}
                <Link to="/chi-siamo#metodo-classifiche" className="link">criteri e regole sulle sponsorizzazioni</Link>.
                La classifica è disponibile anche in CSV, riutilizzabile citando la fonte.{' '}
                <a href={`/downloads/${article.slug}-classifica.csv`} download className="link">Scarica il CSV</a>
              </p>
            )}

            {/* Blocchi con infografica e annunci in-article */}
            <div data-editorial-body itemProp="articleBody" className="prosa space-y-6">
              {article.blocks.map((b, i) => (
                <div key={i}>
                  <BlockRenderer block={b} index={i} />
                  {i === 1 && !article.noInfographic && (
                    <figure className="mt-6">
                      <img
                        src={inlineImage(article)}
                        alt={`Infografica: ${article.title}`}
                        width={1200}
                        height={675}
                        loading="lazy"
                        className="aspect-[1200/675] w-full border border-linea object-cover"
                      />
                      <figcaption className="mt-1.5 text-[13px] leading-5 text-grigio">
                        Infografica a cura della redazione de Il Media Edile
                      </figcaption>
                    </figure>
                  )}
                </div>
              ))}
            </div>

            {/* Argomenti: metadata non cliccabili (le pagine /tag sono state
                rimosse: erano archivi sottili che bruciavano il crawl budget).
                Il valore semantico resta nel testo e in JSON-LD "keywords". */}
            <div className="mt-9 border-t border-linea pt-3 text-[15px] leading-[1.6] text-testo">
              <strong>Argomenti:</strong>{' '}
              {article.tags.map((t, i) => (
                <span key={t}>
                  {i > 0 && ', '}
                  <span itemProp="keywords">{t}</span>
                </span>
              ))}
              <Link to={`/${article.sectionSlug}`} className="link mt-1 block w-fit py-1.5">
                Tutti gli articoli di {article.section}
              </Link>
            </div>

            <AdSlot slot="in-article-bottom" format="infeed" className="mt-6" />

            {/* FAQ — AEO: domande e risposte sempre leggibili */}
            <section id="faq" aria-labelledby="faq-title" className="mt-10 scroll-mt-6">
              <TitoloBlocco id="faq-title" titolo="Domande frequenti" />
              <div className="-mt-2">
                {article.faq.map((f) => (
                  <div key={f.q} className="border-b border-linea py-4 first:pt-0">
                    <h3 className="text-[1.125rem] font-bold leading-[1.3] tracking-[-0.01em]">{f.q}</h3>
                    <p className="mt-1.5 text-[1.0625rem] leading-[1.6] text-testo">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Autore / E-E-A-T */}
            <section aria-label="Informazioni sull'autore" className="mt-8 text-[15px] leading-[1.6] text-testo">
              <p className="text-[17px] font-extrabold text-nero">{article.author}</p>
              <p className="mt-1">
                La redazione de Il Media Edile segue ogni giorno cantieri, aziende e normative del settore costruzioni,
                con l'obiettivo di offrire a imprese e professionisti informazione verificata, classifiche indipendenti
                e guide pratiche sempre aggiornate.
              </p>
            </section>
          </div>

          {/* Colonna: due riquadri che seguono la lettura, uno per metà del testo */}
          <aside className="grid gap-8 lg:grid-rows-[1fr_1fr]" aria-label="Barra laterale">
            <div>
              <div className="space-y-7 lg:sticky lg:top-6">
                <AdSlot slot="mpu-article-1" format="rectangle" />
                <section aria-labelledby="related-side">
                  <h2 id="related-side" className="border-t-[3px] border-nero pt-2.5 text-[17px] font-extrabold tracking-[-0.01em]">Correlati</h2>
                  <ul>
                    {coda.fianco.map((a) => (
                      <li key={a.slug}><Riga a={a} /></li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
            <div>
              <AdSlot slot="mpu-article-2" format="halfpage" className="lg:sticky lg:top-6" />
            </div>
          </aside>
        </div>
      </article>

      {/* In fondo: altri articoli, mai quelli già in colonna */}
      <div className="mt-12 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section aria-labelledby="related-bottom">
          <TitoloBlocco id="related-bottom" titolo={`Continua a leggere su ${SITE_NAME}`} />
          <div className="grid gap-x-7 gap-y-6 lg:grid-cols-3">
            {coda.fondo.map((a) => (
              <Scheda key={a.slug} a={a} />
            ))}
          </div>
        </section>
        <NewsletterBox />
      </div>
    </main>
  )
}

function BlockRenderer({ block, index }: { block: ArticleBlock; index: number }) {
  switch (block.type) {
    case 'h2':
      return (
        <>
          <h2 id={block.id} className="scroll-mt-4">{block.text}</h2>
          {(index === 3 || index === 7) && <AdSlot slot={`in-article-${index}`} format="infeed" className="mt-5" />}
        </>
      )
    case 'h3':
      return <h3>{block.text}</h3>
    case 'p':
      return <p dangerouslySetInnerHTML={{ __html: renderInline(block.text) }} />
    case 'list':
      return (
        <ul>
          {block.items.map((it, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: renderInline(it) }} />
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="border-y border-nero py-5">
          <p className="text-[1.375rem] font-bold leading-[1.35] tracking-[-0.015em] text-nero">“{block.text}”</p>
          {block.source && <cite className="mt-2 block text-[15px] not-italic text-grigio">— {block.source}</cite>}
        </blockquote>
      )
    case 'table':
      return (
        <figure className="overflow-x-auto" tabIndex={0} role="group" aria-label={block.caption ?? 'Tabella'}>
          <table className={`w-full border-collapse text-[15px] leading-[1.45] ${block.headers.length > 3 ? 'min-w-[620px]' : block.headers.length > 2 ? 'min-w-[480px]' : ''}`}>
            {block.caption && <caption className="mb-2 text-left text-[15px] font-bold text-nero">{block.caption}</caption>}
            <thead>
              <tr className="border-y-2 border-nero bg-tavola">
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="px-3 py-2.5 text-left align-bottom font-bold text-nero">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i} className="border-b border-linea">
                  {r.map((c, j) => (
                    <td
                      key={j}
                      className={`px-3 py-2.5 align-top ${j === 0 ? 'font-semibold text-nero' : ''}`}
                      dangerouslySetInnerHTML={{ __html: renderInline(c) }}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      )
    case 'ranking':
      return (
        <section aria-label={block.title}>
          <h3 className="border-t-[3px] border-nero !pt-3">{block.title}</h3>
          <ol className="mt-4 border-t border-linea">
            {block.items.map((it) => (
              <li key={it.rank} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-b border-linea py-4 sm:grid-cols-[3.5rem_minmax(0,1fr)]">
                <span className="text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-verde">{it.rank}</span>
                <div>
                  <p className="text-[1.1875rem] font-bold leading-tight text-nero">
                    {it.url ? (
                      <a href={it.url} target="_blank" rel="noopener noreferrer" className="link esterno !font-bold !text-nero">
                        {it.name}
                      </a>
                    ) : (
                      it.name
                    )}
                  </p>
                  <p className="mt-1.5 text-[1rem] leading-[1.6]" dangerouslySetInnerHTML={{ __html: renderInline(it.text) }} />
                </div>
              </li>
            ))}
          </ol>
        </section>
      )
    default:
      return null
  }
}

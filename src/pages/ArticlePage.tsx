import { Fragment } from 'react'
import { Link, useParams } from 'react-router'
import { getArticle, formatDate, renderInline, heroImage, inlineImage, SITE_NAME, type Article, type ArticleBlock } from '@/lib/articles'
import { articoliInCoda, etichettaSponsor, haFoto, marche, voceMarche } from '@/lib/archivio'
import { useSeo } from '@/lib/seo'
import { articleSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { TitoloBlocco } from '@/components/Blocco'
import { NewsletterBox } from '@/components/NewsletterBox'
import GooglePreferiti from '@/components/GooglePreferiti'
import { IndiceArticolo } from '@/components/IndiceArticolo'
import { Percorso } from '@/components/Percorso'
import { Foto, Riga, Scaffale, Scheda, Sponsor, Testo } from '@/components/Scheda'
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
  const foto = haFoto(article)
  const didascalia = article.coverCaption ?? `${article.title} — immagine de Il Media Edile`
  const { attacco, voci } = inVoci(article.blocks)
  // Gli annunci nel testo cadono dopo la seconda voce e a due terzi; «Leggi anche» sta a metà.
  const meta = Math.max(1, Math.floor(voci.length / 2)) - 1
  const dopo = voci.length > 7 ? Math.max(4, meta + 2) : article.blocks[7]?.type === 'h2' ? voci.length - 1 : -1
  useSeo(articleSeo(article))

  return (
    <main className="pagina pt-3 lg:pt-5">
      <article itemScope itemType="https://schema.org/NewsArticle">
        <Percorso tappe={[[`/${article.sectionSlug}`, article.section]]} qui={article.title} />

        {/* Prima il prodotto: foto a tutta larghezza, poi titolo e, di fianco, le marche in grande */}
        {foto && (
          <figure className="-mx-4 sm:mx-0">
            <img
              src={heroImage(article)}
              alt={article.coverAlt ?? article.title}
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
              itemProp="image"
              className="aspect-[4/3] w-full bg-tavola object-cover sm:aspect-[16/9] lg:aspect-[1248/500]"
            />
            {article.coverCaption !== '' && <figcaption className="mt-1.5 px-4 text-[14px] leading-5 text-grigio sm:px-0">{didascalia}</figcaption>}
          </figure>
        )}

        <header className={`grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_300px] ${foto ? 'mt-4 lg:mt-5' : ''}`}>
          <div className="min-w-0">
            {etichettaSponsor(article) && (
              <p role="note" className="mb-3">
                <Sponsor a={article} />
              </p>
            )}
            <h1
              itemProp="headline"
              className="text-[2.125rem] font-extrabold leading-[1.03] tracking-[-0.035em] sm:text-[2.75rem] xl:text-[3.5rem]"
            >
              {article.title}
            </h1>
            <p className="mt-4 text-[15px] leading-6 text-grigio">
              <span itemProp="author" itemScope itemType="https://schema.org/Organization">
                <span itemProp="name" className="font-bold text-nero">{article.author}</span>
              </span>
              <span className="block sm:inline sm:before:content-[',_']">
                <span itemProp="articleSection">{article.section}</span>,{' '}
                <time itemProp="datePublished" dateTime={article.date}>{formatDate(article.date)}</time>
                <meta itemProp="dateModified" content={article.updated} />
                {article.updated !== article.date && <>, aggiornato il <time dateTime={article.updated}>{formatDate(article.updated)}</time></>}
                , lettura {article.readTime} minuti
              </span>
            </p>

            {/* Answer box — AEO / featured snippet */}
            <div className="mt-5" data-answer>
              <p className="text-[17px] font-extrabold tracking-[-0.01em] text-verde">In sintesi</p>
              <p className="mt-1 text-[1.1875rem] leading-[1.5] text-nero lg:text-[1.4375rem] lg:leading-[1.45]" itemProp="description">
                {article.answerBox}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-y-5">
            {nomi.length > 0 && (
              <div className="border-t-[6px] border-verde pt-3">
                <p className="text-[15px] text-grigio">{voceMarche(article)}</p>
                <ul className={`marche-grandi ${nomi.length > 5 ? 'marche-molte' : ''}`}>
                  {nomi.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <Link to="/produttori" className="link mt-2 inline-block py-1 text-[15px]">Indice dei produttori</Link>
              </div>
            )}
            {!foto && (
              <figure>
                <img
                  src={heroImage(article)}
                  alt={article.coverAlt ?? article.title}
                  width={1600}
                  height={900}
                  decoding="async"
                  itemProp="image"
                  className="aspect-video w-full border border-linea bg-tavola object-contain"
                />
                {article.coverCaption !== '' && <figcaption className="mt-1.5 text-[14px] leading-5 text-grigio">{didascalia}</figcaption>}
              </figure>
            )}
            <GooglePreferiti />
          </div>
        </header>

        {/* Testo e colonna */}
        <div className="mt-8 grid gap-x-12 gap-y-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <IndiceArticolo voci={[...toc, { id: 'faq', text: 'Domande frequenti (FAQ)' }]} />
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

            {/* Ogni voce ha il titolo a sinistra e il testo a destra */}
            <div data-editorial-body itemProp="articleBody" className="prosa voci">
              {attacco.length > 0 && (
                <div className="attacco mb-9 space-y-5">
                  {attacco.map((b) => <Blocco key={b.i} b={b.blocco} />)}
                  {!article.noInfographic && voci.length === 0 && <Infografica article={article} />}
                </div>
              )}
              {voci.map((v, n) => (
                <Fragment key={v.titolo.id}>
                  <section>
                    <h2 id={v.titolo.id} className="scroll-mt-4">{v.titolo.text}</h2>
                    {v.gruppi.map((g, k) =>
                      g.pieno ? (
                        <div key={k} className="piena"><Blocco b={g.blocchi[0].blocco} /></div>
                      ) : (
                        <div key={k}>{g.blocchi.map((b) => <Blocco key={b.i} b={b.blocco} />)}</div>
                      ),
                    )}
                    {n === 0 && !article.noInfographic && <Infografica article={article} />}
                  </section>
                  {n === 1 && <aside className="border-t border-nero py-4"><AdSlot slot="in-article-3" format="infeed" /></aside>}
                  {n === meta && coda.mezzo && (
                    <aside aria-label="Leggi anche" className="border-t border-nero py-5">
                      <p className="mb-3 text-[17px] font-extrabold text-verde">Leggi anche</p>
                      <div className="group relative grid items-center gap-x-6 gap-y-3 sm:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
                        <Foto a={coda.mezzo} className="aspect-[3/2]" />
                        <Testo a={coda.mezzo} taglia="medio" sommario data={false} />
                      </div>
                    </aside>
                  )}
                  {n === dopo && <aside className="border-t border-nero py-4"><AdSlot slot="in-article-7" format="infeed" /></aside>}
                </Fragment>
              ))}
            </div>

            {/* Argomenti: metadata non cliccabili (le pagine /tag sono state
                rimosse: erano archivi sottili che bruciavano il crawl budget).
                Il valore semantico resta nel testo e in JSON-LD "keywords". */}
            <div className="border-t border-nero pt-3 text-[15px] leading-[1.6] text-testo">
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

            {/* FAQ — AEO: domande e risposte sempre leggibili */}
            <section id="faq" aria-labelledby="faq-title" className="mt-10 scroll-mt-6">
              <TitoloBlocco id="faq-title" titolo="Domande frequenti" />
              <div>
                {article.faq.map((f) => (
                  <div key={f.q} className="grid gap-x-9 gap-y-1.5 border-t border-linea py-4 lg:grid-cols-[230px_minmax(0,1fr)]">
                    <h3 className="text-[1.125rem] font-bold leading-[1.3] tracking-[-0.01em]">{f.q}</h3>
                    <p className="text-[1.0625rem] leading-[1.6] text-testo">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Autore / E-E-A-T */}
            <section aria-label="Informazioni sull'autore" className="mt-5 border-t border-nero pt-4 text-[16px] leading-[1.6] text-testo">
              <p className="text-[17px] font-extrabold text-nero">{article.author}</p>
              <p className="mt-1">
                La redazione de Il Media Edile segue ogni giorno cantieri, aziende e normative del settore costruzioni,
                con l'obiettivo di offrire a imprese e professionisti informazione verificata, classifiche indipendenti
                e guide pratiche sempre aggiornate.
              </p>
            </section>
          </div>

          {/* Colonna: annuncio in alto, correlati che seguono la lettura, annuncio in fondo */}
          <aside className="flex flex-col gap-8" aria-label="Barra laterale">
            <AdSlot slot="mpu-article-1" format="rectangle" />
            <div className="flex-1">
              <section aria-labelledby="related-side" className="lg:sticky lg:top-6">
                <h2 id="related-side" className="mb-3 border-t-[6px] border-verde pt-3 text-[1.375rem] font-extrabold tracking-[-0.02em]">Correlati</h2>
                <div className="space-y-5">
                  {coda.fianco.map((a, i) => (i === 0 && haFoto(a) ? <Scheda key={a.slug} a={a} taglia="breve" riga /> : <Riga key={a.slug} a={a} />))}
                </div>
              </section>
            </div>
            <AdSlot slot="mpu-article-2" format="halfpage" className="hidden lg:block" />
          </aside>
        </div>
      </article>

      {/* In fondo: lo scaffale con altri articoli, mai quelli già mostrati */}
      <section aria-labelledby="related-bottom" className="mt-12">
        <TitoloBlocco id="related-bottom" titolo={`Continua a leggere su ${SITE_NAME}`} />
        <Scaffale articoli={coda.fondo} />
      </section>
      <div className="mt-10"><NewsletterBox larga /></div>
      <AdSlot slot="in-article-bottom" format="infeed" className="mt-10" />
    </main>
  )
}

type Numerato = { blocco: ArticleBlock; i: number }
type Voce = { titolo: Extract<ArticleBlock, { type: 'h2' }>; gruppi: { pieno: boolean; blocchi: Numerato[] }[] }

/** Il testo diviso in voci: ogni titolo con ciò che lo segue. Tabelle e classifiche stanno da sole, a tutta larghezza. */
function inVoci(blocchi: ArticleBlock[]): { attacco: Numerato[]; voci: Voce[] } {
  const attacco: Numerato[] = []
  const voci: Voce[] = []
  blocchi.forEach((blocco, i) => {
    if (blocco.type === 'h2') {
      voci.push({ titolo: blocco, gruppi: [] })
      return
    }
    const voce = voci.at(-1)
    if (!voce) {
      attacco.push({ blocco, i })
      return
    }
    const pieno = blocco.type === 'table' || blocco.type === 'ranking'
    const ultimo = voce.gruppi.at(-1)
    if (!pieno && ultimo && !ultimo.pieno) ultimo.blocchi.push({ blocco, i })
    else voce.gruppi.push({ pieno, blocchi: [{ blocco, i }] })
  })
  return { attacco, voci }
}

function Infografica({ article }: { article: Article }) {
  return (
    <figure className="piena">
      <img
        src={inlineImage(article)}
        alt={`Infografica: ${article.title}`}
        width={1200}
        height={675}
        loading="lazy"
        className="aspect-[1200/675] w-full border border-linea object-cover"
      />
      <figcaption className="mt-1.5 text-[14px] leading-5 text-grigio">Infografica a cura della redazione de Il Media Edile</figcaption>
    </figure>
  )
}

function Blocco({ b: block }: { b: ArticleBlock }) {
  switch (block.type) {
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
        <blockquote className="border-l-0 border-y-[6px] border-verde py-5">
          <p className="text-[1.5rem] font-extrabold leading-[1.25] tracking-[-0.02em] text-nero lg:text-[1.75rem]">“{block.text}”</p>
          {block.source && <cite className="mt-2 block text-[15px] not-italic text-grigio">— {block.source}</cite>}
        </blockquote>
      )
    case 'table':
      return (
        <figure>
          <table className="tabella w-full border-collapse text-[16px] leading-[1.45]">
            {block.caption && <caption className="mb-2 text-left text-[17px] font-bold text-nero">{block.caption}</caption>}
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} data-voce={block.headers[j]}>
                      <span dangerouslySetInnerHTML={{ __html: renderInline(c) }} />
                    </td>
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
          <h3 className="!pt-0 text-[1.5rem]">{block.title}</h3>
          <ol className="mt-3">
            {block.items.map((it) => (
              <li key={it.rank} className="grid gap-x-9 gap-y-1.5 border-t border-linea py-5 lg:grid-cols-[230px_minmax(0,1fr)]">
                <p className="flex items-baseline gap-x-3 text-[1.375rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-nero lg:block">
                  <span className="text-[2.25rem] leading-none tracking-[-0.05em] text-verde lg:mb-1 lg:block lg:text-[3rem]">{it.rank}</span>
                  {it.url ? (
                    <a href={it.url} target="_blank" rel="noopener noreferrer" className="link esterno !font-extrabold !text-nero">
                      {it.name}
                    </a>
                  ) : (
                    it.name
                  )}
                </p>
                <p className="text-[1.0625rem] leading-[1.65]" dangerouslySetInnerHTML={{ __html: renderInline(it.text) }} />
              </li>
            ))}
          </ol>
        </section>
      )
    default:
      return null
  }
}

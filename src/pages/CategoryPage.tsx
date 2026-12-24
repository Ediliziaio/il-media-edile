import { useParams } from 'react-router'
import { sections, getBySection } from '@/lib/articles'
import { etichettaSponsor, haFoto } from '@/lib/archivio'
import { useSeo } from '@/lib/seo'
import { sectionSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { ElencoSezioni } from '@/components/Blocco'
import { Elenco } from '@/components/Elenco'
import { NewsletterBox } from '@/components/NewsletterBox'
import { Percorso } from '@/components/Percorso'
import { Apertura, Scaffale } from '@/components/Scheda'
import NotFound from './NotFound'

/** Uno spazio pubblicitario ogni otto articoli dell'elenco: mai due nella stessa schermata. */
const PASSO = 8

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>()
  const section = sections.find((s) => s.slug === categorySlug)

  // Sezione inesistente: stessa pagina 404 unica del sito (coerente col 404.html
  // servito da Vercel → nessun mismatch d'idratazione).
  if (!section) return <NotFound />

  const items = getBySection(section.slug)
  const primo = items.find((a) => !etichettaSponsor(a)) ?? items[0]
  const altri = items.filter((a) => a !== primo)
  // Accanto all'apertura e sullo scaffale vanno solo pezzi con la foto e non a pagamento.
  const inVista = altri.filter((a) => haFoto(a) && !etichettaSponsor(a))
  const spalla = inVista.slice(0, 2)
  const scaffale = inVista.length >= 7 ? inVista.slice(2, 7) : []
  const inElenco = altri.filter((a) => !spalla.includes(a) && !scaffale.includes(a))
  const spazio = (i: number) => `infeed-${section.slug}-${i}`

  useSeo(sectionSeo(section))

  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui={section.name} />

      <header className="mb-7 grid gap-x-8 gap-y-3 border-b-[3px] border-nero pb-5 lg:grid-cols-12 lg:items-end">
        <h1 className="titolo-pagina lg:col-span-7">{section.name}</h1>
        <div className="lg:col-span-5">
          <p className="text-[17px] leading-[1.5] text-testo">{section.description}</p>
          <p className="mt-2 text-[14px] leading-5 text-grigio">
            {items.length === 1 ? 'Un articolo' : `${items.length} articoli`} in archivio{primo === items[0] ? ', dal più recente.' : '. In apertura il più recente non a pagamento.'}
          </p>
        </div>
      </header>

      {/* Nelle sezioni corte la striscia sta in alto: sotto l'apertura finirebbe nella stessa schermata del riquadro */}
      {!scaffale.length && <AdSlot slot={spazio(3)} format="infeed" className="mb-7" />}

      {primo && <Apertura a={primo} spalla={spalla} sezione={false} prima />}

      {scaffale.length > 0 && <AdSlot slot={spazio(3)} format="infeed" className="mt-8" />}

      {scaffale.length > 0 && <div className="mt-10"><Scaffale articoli={scaffale} /></div>}

      {inElenco.length > 0 && (
        <Elenco articoli={inElenco} ogni={PASSO} spazio={(i) => spazio(7 + 4 * Math.floor(i / PASSO))} className="mt-8 border-t border-nero pt-7" />
      )}

      <div className="mt-12 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_300px]">
        <ElencoSezioni id="other-sections" titolo="Le altre sezioni" esclusa={section.slug} />
        <NewsletterBox />
        <AdSlot slot={`mpu-${section.slug}`} format="rectangle" className="lg:self-end" />
      </div>
    </main>
  )
}

import { useParams } from 'react-router'
import { sections, getBySection, type Article } from '@/lib/articles'
import { codice, etichettaSponsor } from '@/lib/archivio'
import { useSeo } from '@/lib/seo'
import { sectionSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { LegendaSezioni } from '@/components/Blocco'
import { Elenco } from '@/components/Elenco'
import { Griglia } from '@/components/Griglia'
import { NewsletterBox } from '@/components/NewsletterBox'
import { Percorso } from '@/components/Percorso'
import { SchedaApertura } from '@/components/Scheda'
import NotFound from './NotFound'

/** Uno spazio pubblicitario ogni quattro articoli; i primi due gruppi hanno le tavole grandi, poi l'elenco si stringe. */
const PASSO = 4
const GRUPPI_IN_GRIGLIA = 2

export default function CategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>()
  const section = sections.find((s) => s.slug === categorySlug)

  // Sezione inesistente: stessa pagina 404 unica del sito (coerente col 404.html
  // servito da Vercel → nessun mismatch d'idratazione).
  if (!section) return <NotFound />

  const items = getBySection(section.slug)
  const primo = items.find((a) => !etichettaSponsor(a)) ?? items[0]
  const altri = items.filter((a) => a !== primo)
  const inGriglia: Article[][] = []
  for (let g = 0; g < GRUPPI_IN_GRIGLIA && g * PASSO < altri.length; g++) inGriglia.push(altri.slice(g * PASSO, (g + 1) * PASSO))
  const inElenco = altri.slice(GRUPPI_IN_GRIGLIA * PASSO)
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
            {items.length === 1 ? 'Un articolo' : `${items.length} articoli`} in archivio{primo === items[0] ? ', dal più recente. ' : '. In apertura il più recente non a pagamento, poi gli altri per data. '}
            Nei codici{' '}
            {primo ? <span className="font-mono text-verde">{codice(primo)}</span> : null} la sigla{' '}
            <span className="font-mono text-verde">{section.sigla}</span> indica questa sezione.
          </p>
        </div>
      </header>

      {primo && <SchedaApertura a={primo} prima />}

      {inGriglia.map((gruppo, g) => (
        <div key={gruppo[0].slug} className={g === 0 ? 'mt-10' : 'mt-7'}>
          <Griglia articoli={gruppo} giro={g} />
          {gruppo.length === PASSO && <AdSlot slot={spazio(g * PASSO + PASSO - 1)} format="infeed" className="mt-7" />}
        </div>
      ))}

      {inElenco.length > 0 && (
        <Elenco articoli={inElenco} ogni={PASSO} spazio={(i) => spazio(i + PASSO * GRUPPI_IN_GRIGLIA)} sezione={false} className="mt-7" />
      )}

      <div className="mt-12 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_300px]">
        <LegendaSezioni id="other-sections" titolo="Le altre sezioni" esclusa={section.slug} />
        <NewsletterBox />
        <AdSlot slot={`mpu-${section.slug}`} format="rectangle" className="lg:pt-3" />
      </div>
    </main>
  )
}

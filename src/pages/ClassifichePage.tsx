import { getRankings, type Article } from '@/lib/articles'
import { etichettaSponsor, haFoto, vociClassifica } from '@/lib/archivio'
import { useSeo } from '@/lib/seo'
import { classificheSeo } from '@/lib/seoData'
import { AdSlot } from '@/components/AdSlot'
import { ElencoSezioni, TitoloBlocco } from '@/components/Blocco'
import { ClassificaInTesta } from '@/components/Classifica'
import { Elenco } from '@/components/Elenco'
import { NewsletterBox } from '@/components/NewsletterBox'
import { Percorso } from '@/components/Percorso'

export default function ClassifichePage() {
  const rankings = getRankings()
  const top10 = rankings.filter((a) => a.categorySlug === 'top-10')
  const top5 = rankings.filter((a) => a.categorySlug === 'top-5')

  useSeo(classificheSeo())

  return (
    <main className="pagina pt-3 lg:pt-5">
      <Percorso qui="Classifiche" />

      <header className="mb-7 grid gap-x-8 gap-y-3 border-b-[3px] border-nero pb-5 lg:grid-cols-12 lg:items-end">
        <h1 className="titolo-pagina lg:col-span-6">Le Classifiche</h1>
        <p className="text-[17px] leading-[1.5] text-testo lg:col-span-6">
          Le selezioni della redazione: i migliori produttori, prodotti e strumenti dell'edilizia italiana,
          valutati su qualità, innovazione, rete di assistenza, sostenibilità e rapporto qualità-prezzo.
          Classifiche redazionali e indipendenti: nessuna posizione è in vendita.
        </p>
      </header>

      <AdSlot slot="leaderboard-classifiche" format="leaderboard" className="mb-8" />

      <RankingGroup title="Top 10" subtitle="Le dieci eccellenze per ogni categoria" items={top10} />
      <AdSlot slot="infeed-classifiche" format="infeed" className="my-9" />
      <RankingGroup title="Top 5" subtitle="Le selezioni essenziali, cinque nomi per scegliere in fretta" items={top5} />

      <div className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-2">
        <ElencoSezioni id="sezioni-classifiche" titolo="Le sezioni" />
        <NewsletterBox />
      </div>
    </main>
  )
}

/** La prima classifica del gruppo ha i nomi in grande, le altre stanno in elenco con la foto. */
function RankingGroup({ title, subtitle, items }: { title: string; subtitle: string; items: Article[] }) {
  const id = `group-${title.replace(' ', '-')}`
  const voci = items.reduce((n, a) => n + vociClassifica(a), 0)
  const primo = items.find((a) => haFoto(a) && !etichettaSponsor(a))
  return (
    <section aria-labelledby={id}>
      <TitoloBlocco id={id} titolo={title}>{subtitle}. {items.length} classifiche, {voci} voci</TitoloBlocco>
      {primo && <ClassificaInTesta a={primo} />}
      <Elenco articoli={items.filter((a) => a !== primo)} sezione className="mt-8 border-t border-linea pt-7" />
    </section>
  )
}

import { Link } from 'react-router'
import { articleUrl, type Article } from '@/lib/articles'
import { marche, vociClassifica } from '@/lib/archivio'
import { Foto, Sponsor, Testo } from '@/components/Scheda'

/** Classifica in testa alla fascia: foto e titolo a sinistra, i primi otto nomi in grande a destra. */
export function ClassificaInTesta({ a, livello: Titolo = 'h3' }: { a: Article; livello?: 'h2' | 'h3' }) {
  const nomi = marche(a).slice(0, 8)
  const resto = vociClassifica(a) - nomi.length
  return (
    <article className="group relative grid items-start gap-x-10 gap-y-5 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <Foto a={a} className="aspect-[3/2] lg:aspect-[16/9]" />
        <Sponsor a={a} className="mt-3" />
        <Titolo className="mt-3 text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.028em] lg:text-[2.125rem]">
          <Link to={articleUrl(a)} className="voce voce-piena">{a.title}</Link>
        </Titolo>
        <p className="mt-2 text-[16px] leading-[1.5] text-testo">{a.metaDescription}</p>
      </div>
      <div className="lg:col-span-6">
        <ol className="podio">
          {nomi.map((n, i) => (
            <li key={n}><span className="podio-numero">{i + 1}</span>{n}</li>
          ))}
        </ol>
        {resto > 0 && <p className="mt-3 text-[16px] text-testo">Nell’articolo {resto === 1 ? 'un altro nome' : `altri ${resto} nomi`} e i criteri di confronto.</p>}
      </div>
    </article>
  )
}

/** Classifica in fila: foto, titolo e i primi nomi numerati. */
export function ClassificaInFila({ a }: { a: Article }) {
  return (
    <article className="group relative min-w-0 max-lg:grid max-lg:grid-cols-[7.5rem_minmax(0,1fr)] max-lg:items-start max-lg:gap-x-4 sm:max-lg:grid-cols-[12rem_minmax(0,1fr)]">
      <Foto a={a} className="aspect-square sm:aspect-[3/2] lg:mb-3" />
      <Testo a={a} taglia="breve" data={false} />
    </article>
  )
}

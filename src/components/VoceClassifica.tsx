import { Link } from 'react-router'
import { articleUrl, type Article } from '@/lib/articles'
import { codice, marche, vociClassifica } from '@/lib/archivio'
import { Sponsor } from '@/components/Scheda'

/** Riga dell'indice classifiche: codice, titolo, primi nomi, voci e CSV. */
export function VoceClassifica({ a, livello: Titolo = 'h3' }: { a: Article; livello?: 'h2' | 'h3' }) {
  return (
    <article className="group relative grid h-full grid-cols-[4rem_minmax(0,1fr)] gap-x-4 border-b border-linea py-2.5">
      <span className="sigla pt-0.5">{codice(a)}</span>
      <div className="min-w-0">
        <Sponsor a={a} className="mb-1" />
        <Titolo className="text-[16px] font-bold leading-[1.25] tracking-[-0.01em]">
          <Link to={articleUrl(a)} className="voce voce-piena">{a.title}</Link>
        </Titolo>
        <p className="mt-0.5 truncate font-mono text-[13px] leading-5 text-grigio">
          {vociClassifica(a)} voci: {marche(a).join(', ')}
        </p>
      </div>
    </article>
  )
}

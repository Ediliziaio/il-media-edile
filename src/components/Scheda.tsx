import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { articleUrl, formatDate, heroImage, type Article } from '@/lib/articles'
import { codice, contiene, dataBreve, etichettaSponsor, haFoto, marche, marcheInBreve, voceMarche } from '@/lib/archivio'

/** Etichetta dei contenuti a pagamento: sta in ogni elenco in cui l'articolo compare. */
export function Sponsor({ a, className = '' }: { a: Article; className?: string }) {
  const etichetta = etichettaSponsor(a)
  return etichetta ? <span className={`sponsor ${className}`}>{etichetta}</span> : null
}

export function Attributo({ nome, children, className }: { nome: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <dt>{nome}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export function NotaCodice({ a, className = '' }: { a: Article; className?: string }) {
  return (
    <p className={`text-[13px] leading-5 text-grigio ${className}`}>
      {codice(a)} è un numero d’archivio della testata: sigla della sezione e ordine di pubblicazione. Non è un codice del
      produttore.
    </p>
  )
}

/** Tavola con la foto; se la copertina ha il titolo scritto dentro, al suo posto c'è il codice composto in grande. */
export function Tavola({ a, className = '', prima = false }: { a: Article; className?: string; prima?: boolean }) {
  if (!haFoto(a)) {
    return (
      <div className={`flex items-center justify-center overflow-hidden bg-verde px-2 [container-type:inline-size] ${className}`}>
        <span className="whitespace-nowrap font-mono text-[min(20cqi,5rem)] font-medium leading-none text-white">
          <span className="sr-only">Numero d’archivio </span>
          {codice(a)}
        </span>
      </div>
    )
  }
  return (
    <div className={`relative overflow-hidden bg-tavola ${className}`}>
      <img
        src={heroImage(a)}
        alt={a.coverAlt ?? a.title}
        width={1600}
        height={900}
        loading={prima ? undefined : 'lazy'}
        fetchPriority={prima ? 'high' : undefined}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="codice absolute left-0 top-0">
        <span className="sr-only">Numero d’archivio </span>
        {codice(a)}
      </span>
    </div>
  )
}

/** Apertura di prima pagina e di sezione: tavola grande e scheda intera. */
export function SchedaApertura({ a, livello: Titolo = 'h2', prima = false }: { a: Article; livello?: 'h2' | 'h3'; prima?: boolean }) {
  return (
    <article className="group relative grid gap-x-8 gap-y-4 lg:grid-cols-12">
      <Tavola a={a} prima={prima} className="aspect-[3/2] lg:col-span-7 lg:aspect-auto lg:min-h-[430px]" />
      <div className="flex flex-col lg:col-span-5">
        <Sponsor a={a} className="mb-2 self-start" />
        <Titolo className="text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[2.5rem] xl:text-[2.875rem]">
          <Link to={articleUrl(a)} className="voce voce-piena">
            {a.title}
          </Link>
        </Titolo>
        <p className="mb-2 mt-3 text-[17px] leading-[1.5] text-testo lg:mb-5 lg:text-lg">{a.metaDescription}</p>
        <dl className="attributi attributi-stretti lg:mt-auto">
          <Attributo nome="N. d’archivio">{codice(a)}</Attributo>
          <Attributo nome="Sezione">{a.section}</Attributo>
          {marche(a).length > 0 && <Attributo nome={voceMarche(a)}>{marcheInBreve(a, 5)}</Attributo>}
          <Attributo nome="Contiene">{contiene(a)}</Attributo>
          <Attributo nome="Pubblicato">
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </Attributo>
          <Attributo nome="Lettura">{a.readTime} minuti</Attributo>
        </dl>
        <NotaCodice a={a} className="mt-2.5" />
      </div>
    </article>
  )
}

type Taglia = 'grande' | 'larga' | 'media'

/**
 * Scheda della griglia, in tre misure. Al computer la tavola riempie l'altezza
 * che avanza, così le schede di una riga finiscono tutte alla stessa quota.
 */
export function Scheda({ a, taglia = 'media', sezione = true, className = '' }: { a: Article; taglia?: Taglia; sezione?: boolean; className?: string }) {
  const m = marcheInBreve(a, taglia === 'media' ? 2 : 4)
  const forma = {
    grande: 'flex-col gap-3',
    larga: 'gap-4 lg:grid lg:grid-cols-2 lg:gap-6',
    media: 'gap-4 lg:flex-col lg:gap-3',
  }[taglia]
  const tavola = {
    grande: 'aspect-[3/2] lg:aspect-auto lg:min-h-[340px] lg:flex-1',
    larga: 'aspect-square w-[38%] shrink-0 max-[359px]:w-[32%] self-start sm:aspect-[3/2] lg:aspect-auto lg:min-h-[250px] lg:w-full lg:self-stretch',
    media: 'aspect-square w-[38%] shrink-0 max-[359px]:w-[32%] self-start sm:aspect-[3/2] lg:aspect-auto lg:min-h-[200px] lg:w-full lg:flex-1 lg:self-auto',
  }[taglia]
  const titolo = {
    grande: 'text-[1.625rem] leading-[1.1] tracking-[-0.025em] lg:text-[2rem]',
    larga: 'text-[1.1875rem] leading-[1.18] tracking-[-0.015em] lg:text-[1.5rem]',
    media: 'text-[1.1875rem] leading-[1.18] tracking-[-0.015em]',
  }[taglia]
  return (
    <article className={`group relative flex min-w-0 ${forma} ${className}`}>
      <Tavola a={a} className={tavola} />
      <div className={`min-w-0 flex-1 ${taglia === 'larga' ? 'flex flex-col' : 'lg:flex-none'}`}>
        <Sponsor a={a} className="mb-1.5 self-start" />
        <h3 className={`font-bold ${titolo}`}>
          <Link to={articleUrl(a)} className="voce voce-piena">
            {a.title}
          </Link>
        </h3>
        {taglia !== 'media' && (
          <p className={`mt-2 text-[15px] leading-[1.5] text-testo ${taglia === 'larga' ? 'mb-4 hidden lg:block' : ''}`}>{a.metaDescription}</p>
        )}
        <dl
          className={`attributi mt-2.5 ${taglia === 'grande' ? '' : 'attributi-stretti'} ${taglia === 'larga' ? 'lg:mt-auto' : ''}`}
        >
          {sezione && <Attributo nome="Sezione">{a.section}</Attributo>}
          {m && <Attributo nome={voceMarche(a)}>{m}</Attributo>}
          <Attributo nome="Pubblicato">
            <time dateTime={a.date}>{dataBreve(a.date)}</time>
          </Attributo>
        </dl>
      </div>
    </article>
  )
}

/** Riga d'indice: codice, titolo e attributi su una riga, con miniatura a richiesta. */
export function Riga({ a, foto = false, sezione = true }: { a: Article; foto?: boolean; sezione?: boolean }) {
  const m = marcheInBreve(a, 2)
  return (
    <article className={`group relative grid h-full gap-x-4 border-b border-linea py-3 ${foto ? 'grid-cols-[7rem_minmax(0,1fr)] sm:grid-cols-[9rem_minmax(0,1fr)]' : 'grid-cols-[4rem_minmax(0,1fr)]'}`}>
      {foto ? <Tavola a={a} className="aspect-[4/3] self-start" /> : <span className="sigla pt-0.5">{codice(a)}</span>}
      <div className="min-w-0">
        <Sponsor a={a} className="mb-1" />
        <h3 className="text-[17px] font-bold leading-[1.25] tracking-[-0.01em]">
          <Link to={articleUrl(a)} className="voce voce-piena">
            {a.title}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-[13px] leading-5 text-grigio">
          {[sezione && a.section, m].filter(Boolean).map((v) => (
            <span key={v as string}>{v} · </span>
          ))}
          <time dateTime={a.date}>{dataBreve(a.date)}</time>
        </p>
      </div>
    </article>
  )
}

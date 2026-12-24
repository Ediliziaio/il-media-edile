import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { articleUrl, formatDate, heroImage, type Article } from '@/lib/articles'
import { etichettaSponsor, haFoto, marcheInBreve } from '@/lib/archivio'

/** Etichetta dei contenuti a pagamento: sta in ogni elenco in cui l'articolo compare. */
export function Sponsor({ a, className = '' }: { a: Article; className?: string }) {
  const etichetta = etichettaSponsor(a)
  return etichetta ? <span className={`sponsor ${className}`}>{etichetta}</span> : null
}

/** La foto dell'articolo. Le copertine col titolo scritto dentro non si mostrano: chi chiama controlla `haFoto`. */
export function Foto({ a, className = '', prima = false }: { a: Article; className?: string; prima?: boolean }) {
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
    </div>
  )
}

/** Il segno della testata: sotto ogni titolo i nomi delle marche di cui l'articolo parla. */
export function Marche({ a, max = 3, className = '' }: { a: Article; max?: number; className?: string }) {
  const m = marcheInBreve(a, max)
  return m ? <p className={`marche ${className}`}>{m}</p> : null
}

export function Data({ a, sezione = false, className = '' }: { a: Article; sezione?: boolean; className?: string }) {
  return (
    <p className={`text-[14px] leading-5 text-grigio ${className}`}>
      {sezione && <span>{a.section}, </span>}
      <time dateTime={a.date}>{formatDate(a.date)}</time>
    </p>
  )
}

const TITOLI = {
  apertura: 'text-[2.125rem] font-extrabold leading-[1.03] tracking-[-0.035em] sm:text-[2.75rem] xl:text-[3.375rem]',
  forte: 'text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.028em] lg:text-[2.125rem]',
  medio: 'text-[1.3125rem] font-bold leading-[1.16] tracking-[-0.02em] lg:text-[1.5rem]',
  breve: 'text-[1.1875rem] font-bold leading-[1.2] tracking-[-0.015em]',
}
export type Taglia = keyof typeof TITOLI

/** Titolo, marche, sommario e data, uguali in ogni blocco; cambia solo la misura. */
export function Testo({ a, taglia = 'medio', livello: Titolo = 'h3', sommario = false, sezione = false, data = true, children }: {
  a: Article
  taglia?: Taglia
  livello?: 'h2' | 'h3'
  sommario?: boolean
  sezione?: boolean
  data?: boolean
  children?: ReactNode
}) {
  const grande = taglia === 'apertura' || taglia === 'forte'
  return (
    <div className="min-w-0">
      <Sponsor a={a} className="mb-1.5" />
      <Titolo className={TITOLI[taglia]}>
        <Link to={articleUrl(a)} className="voce voce-piena">{a.title}</Link>
      </Titolo>
      <Marche a={a} max={grande ? 5 : 3} className={grande ? 'mt-2.5 text-[17px] lg:text-[19px]' : 'mt-1.5'} />
      {sommario && <p className={`mt-2 text-testo ${taglia === 'apertura' ? 'text-[17px] leading-[1.5] lg:text-[19px]' : 'text-[16px] leading-[1.5]'}`}>{a.metaDescription}</p>}
      {data && <Data a={a} sezione={sezione} className="mt-1.5" />}
      {children}
    </div>
  )
}

/** Foto sopra e testo sotto; sul telefono, se richiesto, diventa una riga con la miniatura. */
export function Scheda({ a, taglia = 'medio', foto = 'aspect-[3/2]', riga = false, sommario = false, sezione = false, livello, className = '' }: {
  a: Article
  taglia?: Taglia
  foto?: string
  riga?: boolean
  sommario?: boolean
  sezione?: boolean
  livello?: 'h2' | 'h3'
  className?: string
}) {
  return (
    <article className={`group relative min-w-0 ${riga && haFoto(a) ? 'max-lg:grid max-lg:grid-cols-[7.5rem_minmax(0,1fr)] max-lg:items-start max-lg:gap-x-4 sm:max-lg:grid-cols-[12rem_minmax(0,1fr)]' : ''} ${className}`}>
      {haFoto(a) && <Foto a={a} className={`${riga ? 'max-lg:!aspect-square max-lg:!h-auto sm:max-lg:!aspect-[3/2]' : ''} ${foto} lg:mb-3 ${riga ? '' : 'mb-3'}`} />}
      <Testo a={a} taglia={taglia} sommario={sommario} sezione={sezione} livello={livello} />
    </article>
  )
}

/** Riga con la miniatura a sinistra; senza foto il titolo prende tutta la larghezza. */
export function Riga({ a, sezione = false, larga = false }: { a: Article; sezione?: boolean; larga?: boolean }) {
  return (
    <article className={`group relative grid items-start gap-x-4 ${haFoto(a) ? (larga ? 'grid-cols-[7.5rem_minmax(0,1fr)] sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-5' : 'grid-cols-[7.5rem_minmax(0,1fr)]') : ''}`}>
      {haFoto(a) && <Foto a={a} className={larga ? 'aspect-square sm:aspect-[3/2]' : 'aspect-square'} />}
      <Testo a={a} taglia="breve" sezione={sezione} />
    </article>
  )
}

/**
 * Apertura di prima pagina e di sezione: la foto del prodotto alta quanto il blocco,
 * titolo accanto e, sotto il titolo, altri due pezzi con la loro foto.
 */
export function Apertura({ a, spalla, livello = 'h2', prima = false, sezione = true }: { a: Article; spalla: Article[]; livello?: 'h2' | 'h3'; prima?: boolean; sezione?: boolean }) {
  return (
    <div className={`grid gap-x-9 gap-y-4 ${haFoto(a) ? 'lg:grid-cols-2' : ''}`}>
      {haFoto(a) && (
        <Link to={articleUrl(a)} tabIndex={-1} aria-hidden="true" className="-mx-4 block sm:mx-0">
          <Foto a={a} prima={prima} className="aspect-[5/4] sm:aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[560px]" />
        </Link>
      )}
      <div className="flex flex-col gap-y-7">
        <article className="group relative">
          <Testo a={a} taglia="apertura" livello={livello} sommario sezione={sezione} />
        </article>
        {spalla.length > 0 && (
          <div className={`mt-auto grid gap-x-7 gap-y-5 ${spalla.length > 1 ? 'lg:grid-cols-2' : ''}`}>
            {spalla.map((s) => (
              <Scheda key={s.slug} a={s} taglia="breve" foto="aspect-[16/9]" riga />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Lo scaffale: prodotti in fila, tutti appoggiati sullo stesso ripiano verde. Il primo ha il posto doppio. */
export function Scaffale({ articoli, sezione = false }: { articoli: Article[]; sezione?: boolean }) {
  return (
    <div className={`scaffale ${articoli.length < 5 ? 'scaffale-corto' : ''}`}>
      {articoli.map((a, i) => (
        <article key={a.slug} className="group relative min-w-0">
          <Foto a={a} className="scaffale-foto" />
          <Testo a={a} taglia={i === 0 ? 'forte' : 'breve'} sommario={i === 0} sezione={sezione} />
        </article>
      ))}
    </div>
  )
}

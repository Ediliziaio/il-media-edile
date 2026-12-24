import { articles, getRankings, sections, type Article } from '@/lib/articles'
import { apertura } from '@/lib/archivio'

/** Quanti articoli prende ogni blocco; il resto scende nell'indice «Dall'archivio». */
const RECENTI = 8
const PRODOTTI = 4
const PER_SEZIONE = 5
const IN_COPPIA = 3

/**
 * Composizione della prima pagina: tutto l'archivio, ogni articolo una volta
 * sola, sempre dal più recente. Le classifiche stanno nel loro indice; un
 * articolo nuovo entra in alto e spinge in basso gli altri senza interventi.
 */
export function primaPagina() {
  const primo = apertura()
  const classifiche = getRankings().filter((a) => a !== primo)
  const usati = new Set<Article>([primo, ...classifiche])
  const prendi = (n: number, sezione?: string) => {
    const scelti = articles.filter((a) => !usati.has(a) && (!sezione || a.sectionSlug === sezione)).slice(0, n)
    scelti.forEach((a) => usati.add(a))
    return scelti
  }

  const recenti = prendi(RECENTI)
  const prodotti = prendi(PRODOTTI, 'materiali-prodotti')
  const sezioni = sections
    .filter((s) => s.slug !== 'materiali-prodotti')
    .map((sezione) => ({ sezione, articoli: prendi(PER_SEZIONE, sezione.slug) }))
    .filter((s) => s.articoli.length > 0)
    .sort((a, b) => b.articoli[0].date.localeCompare(a.articoli[0].date))

  // Le sezioni con pochi articoli vanno a coppie sulla stessa riga, le altre a tutta larghezza.
  const fasce: (typeof sezioni)[] = []
  for (const s of sezioni.filter((x) => x.sezione.slug !== 'news')) {
    const aperta = fasce.find((f) => f.length === 1 && f[0].articoli.length <= IN_COPPIA)
    if (s.articoli.length <= IN_COPPIA && aperta) aperta.push(s)
    else fasce.push([s])
  }

  return { primo, recenti, prodotti, classifiche, fasce, news: sezioni.find((s) => s.sezione.slug === 'news'), archivio: prendi(Infinity) }
}

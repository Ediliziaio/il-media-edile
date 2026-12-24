import { articles, getRelated, sections, type Article, type ArticleBlock } from '@/lib/articles'
import domini from '@/data/marche-domini.json'
import conTesto from '@/data/copertine-con-testo.json'

/* ---------- Codice d'archivio ----------
   Sigla della sezione + progressivo dell'articolo dentro la sezione, contato
   dal più vecchio al più recente (a parità di data, nell'ordine inverso degli elenchi).
   È un numero della testata, non un codice del produttore. Un articolo nuovo
   prende il numero successivo; i numeri già dati cambiano solo se se ne
   aggiunge o toglie uno con una data più vecchia. */
const codici = new Map<string, string>()
for (const s of sections) {
  articles
    .filter((a) => a.sectionSlug === s.slug)
    .sort((a, b) => a.date.localeCompare(b.date) || b.slug.localeCompare(a.slug))
    .forEach((a, i) => codici.set(a.slug, `${s.sigla} ${String(i + 1).padStart(3, '0')}`))
}

/** Le sezioni come le elenca la testata: prima quella dei prodotti. */
const PRIMA = 'materiali-prodotti'
export const sezioniInOrdine = [...sections].sort((a, b) => Number(b.slug === PRIMA) - Number(a.slug === PRIMA))

export const codice = (a: Article): string => codici.get(a.slug) ?? ''

/* ---------- Marche ----------
   Se l'articolo contiene una classifica: i nomi delle sue voci, nell'ordine.
   Altrimenti: i produttori di cui l'articolo collega il sito e che nomina nel
   testo. Se non risulta niente la riga non compare. */
const testo = (a: Article): string => JSON.stringify([a.title, a.answerBox, a.blocks, a.faq])

const classifica = (a: Article) => a.blocks.find((b): b is Extract<ArticleBlock, { type: 'ranking' }> => b.type === 'ranking')

export function marche(a: Article): string[] {
  const voci = classifica(a)?.items
  if (voci) return voci.map((v) => v.name.replace(/\s*\(.*?\)/g, '').replace(/,.*$/, '').trim())
  const t = testo(a)
  const senzaIndirizzi = t.replace(/https?:\/\/[^\s)"]+/g, ' ').toLocaleLowerCase('it')
  return Object.entries(domini as Record<string, string>)
    .map(([dominio, nome]) => ({
      nome,
      dove: t.search(new RegExp(`https?://([^/\\s)"]+\\.)?${dominio.replace(/\./g, '\\.')}`)),
    }))
    .filter(({ nome, dove }) => dove >= 0 && senzaIndirizzi.includes(nome.toLocaleLowerCase('it')))
    .sort((x, y) => x.dove - y.dove)
    .map(({ nome }) => nome)
}

export const voceMarche = (a: Article) => (vociClassifica(a) > 0 ? 'A confronto' : marche(a).length === 1 ? 'Marca citata' : 'Marche citate')

/** «Bosch, Festool, Milwaukee» oppure «Internorm, Finstral, Schüco e altre 7». */
export function marcheInBreve(a: Article, max = 3): string {
  const m = marche(a)
  if (m.length <= max + 1) return m.join(', ')
  return `${m.slice(0, max).join(', ')} e altre ${m.length - max}`
}

/** Voci della classifica contenuta nell'articolo, 0 se non c'è. */
export const vociClassifica = (a: Article): number => classifica(a)?.items.length ?? 0

const conta = (n: number, una: string, tante: string) => (n === 1 ? `1 ${una}` : `${n} ${tante}`)

/** Che cosa c'è dentro l'articolo, contato sui suoi blocchi. */
export function contiene(a: Article): string {
  const voci = vociClassifica(a)
  const tabelle = a.blocks.filter((b) => b.type === 'table').length
  return [
    voci > 0 && `${a.categorySlug === 'news' ? 'confronto' : 'classifica'} di ${voci} voci`,
    tabelle > 0 && conta(tabelle, 'tabella', 'tabelle'),
    a.faq.length > 0 && conta(a.faq.length, 'domanda e risposta', 'domande e risposte'),
  ].filter(Boolean).join(', ')
}

/* ---------- Contenuti a pagamento ----------
   Vale il campo `sponsor`; in sua mancanza la dichiarazione scritta nel
   sommario, oppure i collegamenti che l'articolo stesso marca "sponsored". */
export function etichettaSponsor(a: Article): string | null {
  if (a.sponsor) return `Contenuto sponsorizzato · ${a.sponsor}`
  if (/^\s*contenuto sponsorizzato/i.test(a.answerBox)) return 'Contenuto sponsorizzato'
  if (/\]\(https?:[^)]*\s\\?"sponsored\\?"\)/.test(testo(a))) return 'Contiene link sponsorizzati'
  return null
}

/* ---------- Copertine ----------
   Quelle col titolo scritto dentro la foto non si mostrano negli elenchi:
   l'elenco è fatto a occhio. Un articolo nuovo parte con la foto visibile. */
const senzaFoto = new Set<string>(conTesto)
export const haFoto = (a: Article): boolean => !senzaFoto.has(a.coverSlug ?? a.slug)

/* ---------- Correlati e prima pagina ---------- */

/** «2026-12-23» → «23.12.2026», per le righe strette. */
export const dataBreve = (iso: string): string => iso.split('-').reverse().join('.')

/** Apertura della prima pagina: il pezzo più recente su prodotti e materiali che non sia a pagamento. */
export const apertura = (): Article =>
  articles.find((a) => a.sectionSlug === PRIMA && !etichettaSponsor(a)) ?? articles[0]

/** Articoli mostrati dopo il testo, ciascuno una volta sola: i correlati di
    fianco (fino a tre) e quelli in fondo, completati con i più recenti della sezione. */
export function articoliInCoda(a: Article): { fianco: Article[]; fondo: Article[]; tutti: Article[] } {
  const correlati = getRelated(a, 6)
  const altri = articles.filter((x) => x.sectionSlug === a.sectionSlug && x.slug !== a.slug && !correlati.includes(x))
  const fianco = correlati.slice(0, 3)
  const fondo = [...correlati.slice(3), ...altri].slice(0, 3)
  return { fianco, fondo, tutti: [...fianco, ...fondo] }
}

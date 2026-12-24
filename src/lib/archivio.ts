import { articles, getRelated, sections, type Article, type ArticleBlock } from '@/lib/articles'
import domini from '@/data/marche-domini.json'
import conTesto from '@/data/copertine-con-testo.json'

/** Le sezioni come le elenca la testata: prima quella dei prodotti. */
const PRIMA = 'materiali-prodotti'
export const sezioniInOrdine = [...sections].sort((a, b) => Number(b.slug === PRIMA) - Number(a.slug === PRIMA))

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
  return `${m.slice(0, max).join(', ')} e\u00a0altre\u00a0${m.length - max}`
}

/** Voci della classifica contenuta nell'articolo, 0 se non c'è. */
export const vociClassifica = (a: Article): number => classifica(a)?.items.length ?? 0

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

/** Apertura della prima pagina: il pezzo più recente su prodotti e materiali che non sia a pagamento. */
export const apertura = (): Article =>
  articles.find((a) => a.sectionSlug === PRIMA && !etichettaSponsor(a)) ?? articles[0]

/** Articoli mostrati accanto e dopo il testo, ciascuno una volta sola: quello a metà
    lettura, i tre di fianco e lo scaffale in fondo, completato con i più recenti della sezione. */
export function articoliInCoda(a: Article): { mezzo?: Article; fianco: Article[]; fondo: Article[]; tutti: Article[] } {
  const correlati = getRelated(a, 9)
  const altri = articles.filter((x) => x.slug !== a.slug && !correlati.includes(x))
  const tutti = [...correlati, ...altri.filter((x) => x.sectionSlug === a.sectionSlug), ...altri.filter((x) => x.sectionSlug !== a.sectionSlug)]
  const fianco = tutti.slice(0, 3)
  const [mezzo, ...resto] = tutti.slice(3).filter((x) => haFoto(x) && !etichettaSponsor(x))
  const fondo = resto.slice(0, 5)
  return { mezzo, fianco, fondo, tutti: [mezzo, ...fianco, ...fondo].filter(Boolean) }
}

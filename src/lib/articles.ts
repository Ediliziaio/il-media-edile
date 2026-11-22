// Loader e tipi per gli articoli de Il Media Edile

export interface RankingItem {
  rank: number
  name: string
  url?: string
  text: string
}

export type ArticleBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'ranking'; title: string; items: RankingItem[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'quote'; text: string; source?: string }

export interface Faq {
  q: string
  a: string
}

export interface Article {
  /** Paid editorial feature; always visibly disclosed. */
  sponsor?: string | null;
  slug: string
  title: string
  seoTitle: string
  metaDescription: string
  category: string       // formato: Top 10 / Top 5 / News
  categorySlug: string
  section: string        // sezione tematica del blog (menu)
  sectionSlug: string
  tags: string[]
  author: string
  date: string
  updated: string
  readTime: number
  answerBox: string
  blocks: ArticleBlock[]
  faq: Faq[]
  /** true = nessuna infografica in-article (file -inline.png assente) */
  noInfographic?: boolean
  /** didascalia della copertina; stringa vuota = nessuna didascalia */
  coverCaption?: string
  coverAlt?: string
  /** Nome del file della copertina, indipendente dall’URL dell’articolo. */
  coverSlug?: string
  /** Copertina esistente da usare anche nelle anteprime social. */
  socialImage?: { src: string; width: number; height: number }
}

const modules = import.meta.glob<{ default: Article }>('../articles/*.json', { eager: true })

export const articles: Article[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => b.date.localeCompare(a.date))

export const SITE_URL = 'https://www.mediaedile.it'
export const SITE_NAME = 'Il Media Edile'
/** Form del CRM Edilizia in Cloud che riceve le iscrizioni alla newsletter */
export const CRM_FORM_ID = 'f0413557-f9e7-4e1a-9f06-d7f9fb7a0351'

/** Sezioni tematiche del blog (menu principale) */
export const sections = [
  { slug: 'news', name: 'News', color: '#c0392b', description: 'Attualità, cantieri, eventi e protagonisti: il polso quotidiano del settore delle costruzioni in Italia.' },
  { slug: 'norme-bonus', name: 'Norme e Bonus', color: '#0e9447', description: 'Superbonus, incentivi, sicurezza in cantiere e normativa: cosa cambia per imprese, professionisti e privati.' },
  { slug: 'mercato', name: 'Mercato e Imprese', color: '#1f4e79', description: 'Prezzi dei materiali, mercato immobiliare, grandi imprese e occupazione: i numeri dell\u2019edilizia italiana.' },
  { slug: 'materiali-prodotti', name: 'Materiali e Prodotti', color: '#b7791f', description: 'Serramenti, ceramiche, porte, parquet, coperture e vernici: guide e classifiche dei migliori produttori.' },
  { slug: 'impianti', name: 'Impianti ed Efficienza', color: '#0e7490', description: 'Fotovoltaico, pompe di calore, caldaie e ascensori: le tecnologie per l\u2019efficienza energetica degli edifici.' },
  { slug: 'innovazione', name: 'Innovazione e BIM', color: '#6d28d9', description: 'BIM, software, domotica e digitalizzazione del cantiere: l\u2019edilizia che cambia.' },
  { slug: 'sostenibilita', name: 'Sostenibilità', color: '#15803d', description: 'Direttiva Case Green, certificazioni ambientali, isolanti e bioedilizia: costruire in modo sostenibile.' },
]

export const sectionColors: Record<string, string> = Object.fromEntries(sections.map((s) => [s.slug, s.color]))

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

export function getBySection(sectionSlug: string): Article[] {
  return articles.filter((a) => a.sectionSlug === sectionSlug)
}

export function getRankings(): Article[] {
  return articles.filter((a) => a.categorySlug === 'top-10' || a.categorySlug === 'top-5')
}

export function getRelated(article: Article, count = 4): Article[] {
  const generic = new Set(['edilizia', 'costruzioni', 'innovazione', 'news', '2025', '2026', 'guida', 'guide', 'migliori', 'casa', 'come', 'cosa', 'quando', 'quale', 'quali', 'scegliere', 'scelta', 'confronto', 'confrontare', 'costi', 'prezzi', 'classifica', 'classifiche', 'italia', 'progetto', 'progetti', 'ristrutturazione', 'ristrutturazioni', 'efficienza energetica', 'riqualificazione energetica'])
  const normalize = (value: string) => value.trim().toLocaleLowerCase('it')
  const tags = new Set(article.tags.map(normalize).filter((tag) => !generic.has(tag)))
  const words = (title: string) => new Set(normalize(title).split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 3 && !generic.has(word)))
  const titleWords = words(article.title)
  const ranked = articles.filter((candidate) => candidate.slug !== article.slug)
    .map((candidate, index) => {
      const sharedTags = new Set(candidate.tags.map(normalize).filter((tag) => tags.has(tag))).size
      const sharedWords = [...words(candidate.title)].filter((word) => titleWords.has(word)).length
      const topic = sharedTags * 8 + sharedWords * 4
      return { candidate, index, topic, score: topic + (candidate.sectionSlug === article.sectionSlug ? 2 : 0) }
    })
  const topical = ranked.filter(({ topic }) => topic > 0)
  return (topical.length ? topical : ranked.filter(({ score }) => score > 0))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, count)
    .map(({ candidate }) => candidate)
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const months = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre']
  return `${d} ${months[m - 1]} ${y}`
}

/** Rende inline **grassetto** e [link](url) come HTML sicuro */
export function renderInline(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // [testo](https://…) oppure [testo](https://… "sponsored") per i link a pagamento
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)(?:\s+"([^"]*)")?\)/g, (_m, label: string, href: string, title?: string) =>
      `<a href="${href}" target="_blank" rel="${title === 'sponsored' ? 'sponsored noopener' : 'noopener noreferrer'}" class="text-[#0e9447] font-semibold underline decoration-[#0e9447]/40 underline-offset-2 hover:decoration-[#0e9447]">${label}</a>`)
}

export function articleUrl(a: Article): string {
  return `/${a.sectionSlug}/${a.slug}`
}

/** Immagine di copertina visibile (hero in pagina): WebP leggero per l'LCP. */
export function heroImage(a: Article): string {
  if (a.coverSlug) return `/images/${a.coverSlug}.webp`
  return `/images/${a.slug}-photo.webp`
}

/** Immagine per Open Graph / Twitter / JSON-LD; può riusare la copertina esistente. */
export function ogImage(a: Article): string {
  return a.socialImage?.src ?? `/images/${a.coverSlug ?? a.slug}-og.jpg`
}

export function inlineImage(a: Article): string {
  return `/images/${a.slug}-inline.png`
}

// NB: le pagine /tag sono state rimosse (archivi sottili, 113 URL noindex che
// consumavano il crawl budget). I tag restano metadata dell'articolo: mostrati
// come testo e usati in JSON-LD "keywords".

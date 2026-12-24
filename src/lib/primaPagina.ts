import { articles, getRankings, sections, type Article } from '@/lib/articles'
import { apertura, etichettaSponsor, haFoto } from '@/lib/archivio'

/**
 * Composizione della prima pagina: ogni articolo una volta sola, sempre dal più recente.
 * Un articolo nuovo entra in alto e spinge fuori i vecchi, che restano nella loro sezione,
 * nella pagina delle classifiche e nella ricerca.
 */
export function primaPagina() {
  const primo = apertura()
  const tutte = getRankings()
  const inClassifica = new Set(tutte)
  const usati = new Set<Article>([primo])
  const prendi = (n: number, filtro: (a: Article) => boolean) => {
    const scelti = articles.filter((a) => !usati.has(a) && !etichettaSponsor(a) && filtro(a)).slice(0, n)
    scelti.forEach((a) => usati.add(a))
    return scelti
  }
  const notizia = (a: Article) => haFoto(a) && !inClassifica.has(a)

  const spalla = prendi(2, notizia)
  const scaffale = prendi(5, notizia)
  // In testa una classifica di produttori di materiali: è il campo della testata.
  const classifiche = [
    ...prendi(1, (a) => haFoto(a) && inClassifica.has(a) && a.sectionSlug === 'materiali-prodotti'),
    ...prendi(4, (a) => haFoto(a) && inClassifica.has(a) && a.sectionSlug !== 'norme-bonus'),
  ]
  const prodotti = prendi(4, (a) => a.sectionSlug === 'materiali-prodotti' && notizia(a))

  /** Il pezzo più recente con la foto apre il blocco, gli altri seguono per data. */
  const blocco = (slug: string, n: number) => {
    const forte = prendi(1, (a) => a.sectionSlug === slug && haFoto(a))
    return { sezione: sections.find((s) => s.slug === slug)!, articoli: [...forte, ...prendi(n - forte.length, (a) => a.sectionSlug === slug)] }
  }

  return {
    primo,
    spalla,
    scaffale,
    classifiche,
    quanteClassifiche: tutte.length,
    prodotti,
    impianti: blocco('impianti', 3),
    mercato: blocco('mercato', 4),
    coppia: [blocco('norme-bonus', 2), blocco('innovazione', 2)],
    sostenibilita: blocco('sostenibilita', 3),
    news: blocco('news', 2),
    aziende: articles.filter((a) => a.sponsor && haFoto(a)).slice(0, 4),
  }
}

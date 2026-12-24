import { Link, useLocation } from 'react-router'
import { articles, articleUrl, getArticle } from '@/lib/articles'
import { articoliInCoda, sezioniInOrdine } from '@/lib/archivio'
import { Sponsor } from '@/components/Scheda'

/** Ultimi articoli, senza ripetere quelli che la pagina mostra già. */
function appenaPubblicati(pathname: string) {
  if (pathname === '/') return []
  const [sezione, slug] = pathname.split('/').filter(Boolean)
  const articolo = slug ? getArticle(slug) : undefined
  const presenti = new Set(articolo ? [articolo, ...articoliInCoda(articolo).tutti].map((a) => a.slug) : [])
  return articles
    .filter((a) => !presenti.has(a.slug) && (articolo || a.sectionSlug !== sezione))
    .filter((a) => sezione !== 'classifiche' && sezione !== 'dati' ? true : a.categorySlug === 'news')
    .slice(0, 6)
}

const testata = [
  ['/chi-siamo', 'Chi siamo'],
  ['/classifiche', 'Le Classifiche'],
  ['/produttori', 'Indice produttori'],
  ['/aziende-partner', 'Aziende partner'],
  ['/dati', 'Dati aperti (CSV)'],
  ['/newsletter', 'Newsletter'],
  ['/diventa-autore', 'Diventa autore'],
  ['/contatti', 'Contatti e pubblicità'],
  ['/privacy', 'Privacy policy'],
  ['/cookie-policy', 'Cookie policy'],
]

const voce = 'inline-block py-1.5 hover:underline hover:decoration-2 hover:underline-offset-4 lg:py-1'

export function Footer() {
  const ultimi = appenaPubblicati(useLocation().pathname)
  return (
    <footer className="mt-14 bg-verde text-white [&_:focus-visible]:outline-white">
      <div className={`pagina grid gap-x-10 gap-y-8 py-10 sm:grid-cols-2 ${ultimi.length ? 'lg:grid-cols-[1.1fr_1fr_1.6fr_1.4fr]' : 'lg:grid-cols-[1.5fr_1fr_1.4fr]'}`}>
        <div>
          <p className="text-[2rem] font-extrabold leading-none tracking-[-0.045em]">Il Media Edile</p>
          <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed">
            Il Media Edile è il blog di informazione dedicato all'edilizia italiana: notizie di settore,
            guide e classifiche dei migliori produttori, norme, bonus e innovazione in cantiere.
          </p>
        </div>
        <nav aria-label="Sezioni del sito">
          <h3 className="mb-2 text-[17px] font-extrabold">Sezioni</h3>
          <ul className="text-[15px]">
            {sezioniInOrdine.map((s) => (
              <li key={s.slug}>
                <Link to={`/${s.slug}`} className={voce}>
                  <span aria-hidden="true" className="mr-2 font-mono text-[13px]">{s.sigla}</span>
                  {s.name}
                </Link>
              </li>
            ))}
            <li><Link to="/" className={voce}>Home</Link></li>
          </ul>
        </nav>
        {ultimi.length > 0 && (
          <nav aria-label="Articoli appena pubblicati">
            <h3 className="mb-2 text-[17px] font-extrabold">Appena pubblicati</h3>
            <ul className="space-y-2.5 text-[15px] leading-snug lg:space-y-2">
              {ultimi.map((a) => (
                <li key={a.slug}>
                  <Sponsor a={a} className="mb-1" />
                  <Link to={articleUrl(a)} className="block hover:underline hover:decoration-2 hover:underline-offset-4">{a.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <nav aria-label="Informazioni legali">
          <h3 className="mb-2 text-[17px] font-extrabold">Testata</h3>
          <ul className="grid grid-cols-2 gap-x-6 text-[15px]">
            {testata.map(([to, nome]) => (
              <li key={to}><Link to={to} className={voce}>{nome}</Link></li>
            ))}
            <li className="col-span-2">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-cookie-preferences'))}
                className={`${voce} text-left`}
              >
                Gestisci preferenze cookie
              </button>
            </li>
          </ul>
        </nav>
      </div>
      <div className="pagina pb-6">
        <div className="space-y-1.5 border-t border-white/40 pt-4 text-[13px] leading-5">
          <div className="flex flex-col justify-between gap-1 md:flex-row">
            <span>© {new Date().getFullYear()} Il Media Edile — Informazione · Edilizia · Imprese</span>
            <span>Redazione: redazione@mediaedile.it</span>
          </div>
          <p>
            Il Media Edile è una testata editoriale di <strong>Domus Group S.r.l.</strong> —
            Sede legale: Via Aurelio Saffi 29, CAP 20123 · P.IVA 13132010961 ·
            Capitale sociale 20.000,00&nbsp;€ i.v. · PEC: domusgroupsrl@legalmail.it
          </p>
        </div>
      </div>
    </footer>
  )
}

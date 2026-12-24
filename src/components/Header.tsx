import { Link, NavLink, useNavigate } from 'react-router'
import { useState } from 'react'
import { sezioniInOrdine } from '@/lib/archivio'

/** Voci di servizio: al computer accanto al nome, sul telefono in coda alle sezioni. */
const servizio = [
  { to: '/classifiche', nome: 'Classifiche' },
  { to: '/produttori', nome: 'Produttori' },
  { to: '/aziende-partner', nome: 'Aziende partner' },
  { to: '/chi-siamo', nome: 'Chi siamo' },
  { to: '/', nome: 'Home' },
]

export function Header() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const chiudi = () => setOpen(false)

  const cerca = (id: string, className: string) => (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        if (!q.trim()) return
        chiudi()
        navigate(`/cerca?q=${encodeURIComponent(q.trim())}`)
      }}
      className={`h-10 bg-white lg:h-9 ${className}`}
    >
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Cerca nel sito…"
        aria-label="Cerca nel sito"
        className="min-w-0 flex-1 bg-transparent px-3 text-[15px] text-nero placeholder:text-grigio focus-visible:outline-offset-[-3px]"
      />
      <button type="submit" className="px-3.5 text-[14px] font-bold text-verde hover:bg-tavola focus-visible:outline-offset-[-3px]">
        Cerca
      </button>
    </form>
  )

  const voce = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-[44px] items-center whitespace-nowrap underline-offset-[7px] lg:min-h-0 lg:py-1 ${
      isActive ? 'underline decoration-2' : 'hover:underline hover:decoration-2'
    }`

  const elenco = open ? '' : 'flex gap-x-5'

  return (
    <header className="bg-verde text-white [&_:focus-visible]:outline-white">
      <div className="pagina lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-x-10 lg:pb-2 lg:pt-3">
        <div className="flex items-center justify-between gap-4 pt-2.5 lg:block lg:pt-0">
          <Link
            to="/"
            onClick={chiudi}
            aria-label="Il Media Edile — home page"
            className="block whitespace-nowrap text-[2.125rem] font-extrabold leading-none tracking-[-0.05em] lg:text-[2.5rem] xl:text-[2.875rem]"
          >
            Il Media Edile
          </Link>
          <button
            type="button"
            className="-mr-2 min-h-[44px] px-2 text-[15px] font-bold underline underline-offset-4 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="main-navigation"
          >
            {open ? 'Chiudi' : 'Menu'}
          </button>
        </div>

        {/* Un solo menu: al computer le voci di servizio e la ricerca stanno accanto al nome, le sezioni sotto.
            Sul telefono è una riga che scorre; «Menu» la apre per intero. */}
        <nav
          id="main-navigation"
          aria-label="Navigazione principale"
          className={`lg:contents ${open ? 'grid gap-x-6 pb-3 pt-1 min-[360px]:grid-cols-[auto_minmax(0,1fr)]' : 'scorre -mx-4 flex gap-x-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6'}`}
        >
          {open && cerca('cerca-menu', 'mt-2 flex min-[360px]:col-span-2 lg:hidden')}
          <ul className={`${elenco} text-[16px] font-bold lg:col-span-2 lg:row-start-2 lg:mt-2.5 lg:flex lg:flex-wrap lg:justify-between lg:gap-x-5 lg:border-t lg:border-white/45 lg:pt-1.5 xl:text-[17px]`}>
            {sezioniInOrdine.map((s) => (
              <li key={s.slug} className="shrink-0">
                <NavLink to={`/${s.slug}`} onClick={chiudi} className={voce}>{s.name}</NavLink>
              </li>
            ))}
          </ul>
          <div className="lg:col-start-2 lg:row-start-1 lg:justify-self-end">
            <ul className={`${elenco} text-[16px] font-semibold lg:flex lg:justify-end lg:gap-x-5 lg:text-[15px]`}>
              {servizio.map((v) => (
                <li key={v.to} className="shrink-0">
                  <NavLink to={v.to} end={v.to === '/'} onClick={chiudi} className={voce}>{v.nome}</NavLink>
                </li>
              ))}
            </ul>
            {cerca('cerca-testata', 'ml-auto mt-1 hidden w-[320px] lg:flex')}
          </div>
        </nav>
      </div>
    </header>
  )
}

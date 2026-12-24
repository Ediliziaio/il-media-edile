import { Link, NavLink, useNavigate } from 'react-router'
import { useState } from 'react'
import { sezioniInOrdine } from '@/lib/archivio'

/** Voci di servizio: stanno nello stesso indice delle sezioni, senza sigla. */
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
      className={`h-10 bg-white ${className}`}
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
    `flex min-h-[44px] items-baseline gap-2 whitespace-nowrap py-[11px] text-[15px] font-semibold leading-[22px] lg:min-h-0 lg:py-1.5 ${
      isActive ? 'underline decoration-2 underline-offset-[6px]' : 'hover:underline hover:decoration-2 hover:underline-offset-[6px]'
    }`

  return (
    <header className="bg-verde text-white [&_:focus-visible]:outline-white">
      <div className="pagina lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-x-10 lg:py-5 xl:gap-x-16">
        <div className="flex items-center justify-between gap-4 pt-2.5 lg:block lg:pt-0">
          <Link
            to="/"
            onClick={chiudi}
            aria-label="Il Media Edile — home page"
            className="block whitespace-nowrap text-[1.875rem] font-extrabold leading-none tracking-[-0.045em] lg:text-[2.75rem] xl:text-[3.25rem]"
          >
            Il Media Edile
          </Link>
          {cerca('cerca-testata', 'mt-3.5 hidden lg:flex')}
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

        {/* Indice della testata: sette sezioni con la sigla che apre i codici d'archivio, poi le voci di servizio.
            Sul telefono è una riga che scorre; «Menu» la apre per intero. */}
        <nav id="main-navigation" aria-label="Navigazione principale">
          {open && cerca('cerca-menu', 'mt-2 flex lg:hidden')}
          <ul
            className={`lg:grid lg:grid-flow-row lg:grid-cols-3 lg:gap-x-6 xl:grid-flow-col xl:grid-cols-none xl:grid-rows-3 xl:justify-between ${
              open ? 'grid justify-between gap-x-4 pb-3 pt-1 min-[360px]:grid-flow-col min-[360px]:grid-rows-7' : 'scorre -mx-4 flex gap-x-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0'
            }`}
          >
            {sezioniInOrdine.map((s) => (
              <li key={s.slug} className="shrink-0">
                <NavLink to={`/${s.slug}`} onClick={chiudi} className={voce}>
                  <span aria-hidden="true" className="font-mono text-[13px] font-normal">
                    {s.sigla}
                  </span>
                  {s.name}
                </NavLink>
              </li>
            ))}
            {servizio.map((v) => (
              <li key={v.to} className="shrink-0">
                <NavLink to={v.to} end={v.to === '/'} onClick={chiudi} className={voce}>
                  {v.nome}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

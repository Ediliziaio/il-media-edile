import { useEffect, useState } from 'react'

/** Indice dei contenuti: al computer resta di fianco e segna il paragrafo in lettura. */
export function IndiceArticolo({ voci }: { voci: { id: string; text: string }[] }) {
  const [attiva, setAttiva] = useState('')
  // Solo sul telefono: chiuso, per non spingere in basso l'inizio dell'articolo.
  const [aperto, setAperto] = useState(false)

  useEffect(() => {
    const titoli = voci.map((v) => document.getElementById(v.id)).filter((e): e is HTMLElement => e !== null)
    if (!titoli.length || !('IntersectionObserver' in window)) return
    const aggiorna = () => {
      const letti = titoli.filter((t) => t.getBoundingClientRect().top < window.innerHeight * 0.35)
      setAttiva(letti.at(-1)?.id ?? '')
    }
    const osserva = new IntersectionObserver(aggiorna, { rootMargin: '1000000px 0px -65% 0px' })
    titoli.forEach((t) => osserva.observe(t))
    return () => osserva.disconnect()
  }, [voci])

  return (
    <nav aria-label="Indice dell'articolo" className="xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto">
      <div className="relative flex items-center justify-between border-t-[3px] border-nero sm:block">
        <p className="py-2.5 text-[17px] font-extrabold tracking-[-0.01em] sm:pb-1.5">Indice dei contenuti</p>
        <button
          type="button"
          aria-expanded={aperto}
          aria-controls="voci-indice"
          onClick={() => setAperto(!aperto)}
          className="min-h-[44px] pl-6 text-[15px] font-bold text-verde underline underline-offset-4 after:absolute after:inset-0 sm:hidden"
        >
          {aperto ? 'Chiudi' : `Mostra ${voci.length} voci`}
        </button>
      </div>
      <ol id="voci-indice" className={`border-t border-linea text-[15px] leading-[1.3] ${aperto ? '' : 'max-sm:hidden'} sm:grid sm:grid-cols-2 sm:gap-x-8 xl:block xl:text-[14px]`}>
        {voci.map((v) => (
          <li key={v.id} className="border-b border-linea">
            <a
              href={`#${v.id}`}
              aria-current={attiva === v.id ? 'location' : undefined}
              className={`block py-[11px] hover:text-verde xl:py-2 ${attiva === v.id ? 'font-bold text-verde' : 'text-testo'}`}
            >
              {v.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

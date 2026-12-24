import { useState } from 'react'

/** Indice dei contenuti, prima del testo: due colonne al computer, chiuso sul telefono per arrivare prima all'articolo. */
export function IndiceArticolo({ voci }: { voci: { id: string; text: string }[] }) {
  const [aperto, setAperto] = useState(false)
  return (
    <nav aria-label="Indice dell'articolo" className="mb-8 bg-tavola px-4 py-2 sm:px-5 sm:py-4">
      <div className="relative flex items-center justify-between sm:block">
        <p className="py-2 text-[17px] font-extrabold tracking-[-0.01em] sm:py-0 sm:pb-2">Indice dei contenuti</p>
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
      <ol id="voci-indice" className={`text-[16px] leading-[1.3] ${aperto ? '' : 'max-sm:hidden'} sm:columns-2 sm:gap-x-8`}>
        {voci.map((v) => (
          <li key={v.id} className="break-inside-avoid">
            <a href={`#${v.id}`} className="block py-[10px] text-testo underline decoration-[#b9c3be] underline-offset-4 hover:text-verde hover:decoration-verde sm:py-[7px]">
              {v.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

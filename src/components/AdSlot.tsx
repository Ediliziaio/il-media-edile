interface AdSlotProps {
  /** Nome posizione, es. "leaderboard-top", "mpu-1", "in-article-2" */
  slot: string
  format: 'leaderboard' | 'rectangle' | 'halfpage' | 'infeed' | 'billboard'
  className?: string
}

/**
 * Interruttore generale della pubblicità.
 * Con creatività statiche interne (nessun cookie, nessuno script di terze parti)
 * resta true. Va rivalutato quando verranno collegati tag GPT/AdSense, che
 * invece richiedono il consenso pubblicitario dell'utente.
 */
const ADS_ENABLED = true

/** Destinazione della campagna. */
const AD_HREF = 'https://www.ediliziaincloud.com/'

const AD_ALT =
  'EdiliziaInCloud — il gestionale con AI per l’edilizia: controlla cantieri, margini e fatturazione. Prova gratuita di 31 giorni.'

/**
 * Creatività per formato, mai deformata. Gli spazi nel flusso della pagina sono
 * strisce; solo la colonna laterale usa riquadro e mezza pagina. Sotto i 768px
 * la striscia larga sarebbe alta 35px e illeggibile: tutti i formati passano al
 * ritaglio basso. Le misure esplicite riservano lo spazio prima del caricamento.
 */
const STRISCIA = { src: '/ads/eic-leaderboard.webp', width: 1600, height: 148 }
const TELEFONO = { src: '/ads/eic-striscia-telefono.webp', width: 900, height: 280 }
const CREATIVES: Record<AdSlotProps['format'], { src: string; width: number; height: number }> = {
  leaderboard: STRISCIA,
  billboard: STRISCIA,
  infeed: STRISCIA,
  rectangle: { src: '/ads/eic-rectangle.webp', width: 900, height: 750 },
  halfpage: { src: '/ads/eic-halfpage.webp', width: 300, height: 600 },
}

/**
 * Spazio pubblicitario.
 *
 * Mostra una creatività interna della campagna EdiliziaInCloud. Il link è
 * marcato rel="sponsored nofollow": è il requisito di Google per i link
 * promozionali e protegge il sito da segnalazioni di link scheme.
 * L'etichetta "Pubblicità" resta visibile per trasparenza, coerentemente con
 * quanto dichiarato nella pagina "Chi siamo".
 */
export function AdSlot({ slot, format, className = '' }: AdSlotProps) {
  if (!ADS_ENABLED) return null

  const c = CREATIVES[format]
  const colonna = format === 'rectangle' || format === 'halfpage'

  return (
    <div className={`${colonna ? 'lg:max-w-[300px]' : ''} ${className}`} role="complementary" aria-label="Spazio pubblicitario">
      <span className="mb-1 block text-[13px] leading-4 text-grigio">Pubblicità</span>
      <a
        href={AD_HREF}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        id={`ad-${slot}`}
        data-ad-slot={slot}
        data-ad-format={format}
        className="block border border-linea hover:border-nero"
      >
        {[
          { ...c, cls: colonna ? 'hidden lg:block' : 'hidden md:block' },
          { ...TELEFONO, cls: colonna ? 'lg:hidden md:max-w-[560px]' : 'md:hidden' },
        ].map((i) => (
          <img
            key={i.cls}
            src={i.src}
            alt={AD_ALT}
            width={i.width}
            height={i.height}
            loading="lazy"
            decoding="async"
            className={`h-auto w-full ${i.cls}`}
          />
        ))}
      </a>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const KEY = 'me-cookie-consent-v1'

export interface Consent {
  necessary: true
  analytics: boolean
  advertising: boolean
  ts: number
}

export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as Partial<Consent>) : null
    return parsed && typeof parsed.analytics === 'boolean' && typeof parsed.advertising === 'boolean' ? parsed as Consent : null
  } catch {
    return null
  }
}

function save(c: Omit<Consent, 'ts'>) {
  const state: Consent = { ...c, ts: Date.now() }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage non disponibile */
  }
  window.dispatchEvent(new CustomEvent('cookie-consent-changed', { detail: state }))
}

/**
 * Cookie banner GDPR: leggero (nessuna dipendenza), mobile-first (bottom sheet),
 * si mostra solo se manca il consenso e si riapre con l'evento "open-cookie-preferences".
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [customize, setCustomize] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [advertising, setAdvertising] = useState(false)

  useEffect(() => {
    if (!getConsent()) setVisible(true)
    const reopen = () => {
      const c = getConsent()
      setAnalytics(c?.analytics ?? false)
      setAdvertising(c?.advertising ?? false)
      setCustomize(true)
      setVisible(true)
    }
    window.addEventListener('open-cookie-preferences', reopen)
    return () => window.removeEventListener('open-cookie-preferences', reopen)
  }, [])

  if (!visible) return null

  const acceptAll = () => { save({ necessary: true, analytics: true, advertising: true }); setVisible(false) }
  const rejectAll = () => { save({ necessary: true, analytics: false, advertising: false }); setVisible(false) }
  const savePrefs = () => { save({ necessary: true, analytics, advertising }); setVisible(false) }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Preferenze cookie"
      className="fixed inset-x-0 bottom-0 z-[100] max-h-[100dvh] overflow-y-auto border-t-[3px] border-verde bg-white lg:inset-x-auto lg:bottom-5 lg:left-5 lg:max-w-[460px] lg:border lg:border-nero"
    >
      <div className="px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-2 lg:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[16px] font-extrabold leading-tight tracking-[-0.01em] lg:text-[19px]">Rispettiamo la tua privacy</p>
          <button
            type="button"
            onClick={rejectAll}
            aria-label="Chiudi e rifiuta"
            className="-mr-2.5 flex h-10 w-10 shrink-0 items-center justify-center hover:bg-tavola"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
        <p className="text-[14px] leading-[1.4] text-testo lg:mt-1 lg:text-[15px] lg:leading-[1.5]">
          Usiamo cookie tecnici necessari al funzionamento e, solo con il tuo consenso, cookie analitici
          e pubblicitari. Leggi la{' '}
          <Link to="/cookie-policy" className="link">cookie policy</Link>{' '}
          e la{' '}
          <Link to="/privacy" className="link">privacy policy</Link>.
        </p>

        {customize && (
          <div className="mt-3 divide-y divide-linea border-y border-linea">
            <ToggleRow label="Necessari" desc="Sempre attivi, indispensabili per il sito" checked disabled onChange={() => {}} />
            <ToggleRow label="Analitici" desc="Statistiche di utilizzo per migliorare contenuti e navigazione" checked={analytics} onChange={setAnalytics} />
            <ToggleRow label="Pubblicitari" desc="Annunci personalizzati negli spazi adv" checked={advertising} onChange={setAdvertising} />
          </div>
        )}

        <div className="mt-2.5 grid grid-cols-3 gap-2 lg:mt-4">
          <button type="button" onClick={acceptAll} className={`bottone ${pulsante}`}>
            Accetta tutti
          </button>
          {customize ? (
            <button type="button" onClick={savePrefs} className={`bottone-vuoto ${pulsante}`}>
              Salva preferenze
            </button>
          ) : (
            <button type="button" onClick={() => setCustomize(true)} className={`bottone-vuoto ${pulsante}`}>
              Personalizza
            </button>
          )}
          <button type="button" onClick={rejectAll} className={`bottone-vuoto ${pulsante}`}>
            Rifiuta
          </button>
        </div>
      </div>
    </div>
  )
}

const pulsante = '!px-1.5 !py-1 !text-[14px] leading-tight'

function ToggleRow({ label, desc, checked, disabled, onChange }: {
  label: string
  desc: string
  checked: boolean
  disabled?: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className={`flex items-center justify-between gap-3 py-2 ${disabled ? '' : 'cursor-pointer'}`}>
      <span>
        <span className="block text-[15px] font-bold">{label}</span>
        <span className="block text-[13px] leading-[1.35] text-grigio">{desc}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={(e) => { e.preventDefault(); if (!disabled) onChange(!checked) }}
        className={`relative h-7 w-12 shrink-0 border transition-colors ${checked ? 'border-verde bg-verde' : 'border-grigio bg-white'} ${disabled ? 'opacity-60' : ''}`}
      >
        <span
          className={`absolute left-[3px] top-[3px] h-5 w-5 transition-transform ${checked ? 'translate-x-5 bg-white' : 'bg-grigio'}`}
        />
      </button>
    </label>
  )
}

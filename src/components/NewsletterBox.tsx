import { useState, type FormEvent } from 'react'
import { CRM_FORM_ID } from '@/lib/articles'
import { inviaLead } from '@/lib/eicLead'

type Stato = 'idle' | 'invio' | 'errore'

export function NewsletterBox() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [stato, setStato] = useState<Stato>('idle')

  // L'iscrizione va al CRM di Edilizia in Cloud con la campagna di provenienza;
  // la conferma compare solo quando il CRM ha accettato.
  async function iscrivi(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (stato === 'invio' || !email.includes('@')) return
    setStato('invio')
    try {
      await inviaLead(CRM_FORM_ID, { email: email.trim(), tipo: 'newsletter' })
      setDone(true)
    } catch {
      // L'email resta nel campo: si può riprovare senza riscriverla.
      setStato('errore')
      return
    }
    setStato('idle')
  }

  return (
    <section aria-labelledby="newsletter-title" className="bg-tavola p-5 lg:p-6">
      <h2 id="newsletter-title" className="titolo-blocco">La newsletter del cantiere</h2>
      <p className="mb-4 mt-2 text-[16px] leading-[1.5] text-testo">
        Ogni mattina alle 7: le notizie che contano per imprese, professionisti e produttori dell'edilizia. Gratis.
      </p>
      {done ? (
        <p role="status" className="border-t-[3px] border-verde pt-3 text-[16px] font-bold text-verde">
          Iscrizione registrata. Grazie!
        </p>
      ) : (
        <>
          <form className="flex flex-col gap-2 sm:flex-row lg:flex-col" onSubmit={iscrivi}>
            <label htmlFor="nl-email" className="sr-only">Indirizzo email</label>
            <input
              id="nl-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="La tua email professionale"
              className="campo sm:flex-1 lg:flex-none"
            />
            <button type="submit" disabled={stato === 'invio'} className="bottone disabled:cursor-wait disabled:opacity-70">
              {stato === 'invio' ? 'Invio…' : 'Iscriviti'}
            </button>
          </form>
          {stato === 'errore' && (
            <p role="alert" className="mt-2 text-[15px] font-semibold text-[#a3161a]">
              Invio non riuscito. Riprova tra poco.
            </p>
          )}
        </>
      )}
      <p className="mt-3 text-[13px] leading-5 text-grigio">
        Iscrivendoti accetti la privacy policy. Niente spam, solo edilizia.
      </p>
    </section>
  )
}

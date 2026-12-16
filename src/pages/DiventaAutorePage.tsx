import PaginaAutore from '@/components/autore/PaginaAutore'
import { useSeo } from '@/lib/seo'
import { diventaAutoreSeo } from '@/lib/seoData'

export default function DiventaAutorePage() {
  useSeo(diventaAutoreSeo())
  return (
    <main className="mx-auto max-w-3xl px-4 pt-8 pb-4">
      <h1 className="mb-6 font-headline text-4xl font-extrabold border-b-4 border-double border-neutral-800 pb-3">
        Diventa autore
      </h1>
      <PaginaAutore />
    </main>
  )
}

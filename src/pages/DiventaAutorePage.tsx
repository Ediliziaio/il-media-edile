import PaginaAutore from '@/components/autore/PaginaAutore'
import { PaginaDiTesto } from '@/components/PaginaDiTesto'
import { useSeo } from '@/lib/seo'
import { diventaAutoreSeo } from '@/lib/seoData'

export default function DiventaAutorePage() {
  useSeo(diventaAutoreSeo())
  return (
    <PaginaDiTesto titolo="Diventa autore">
      <PaginaAutore />
    </PaginaDiTesto>
  )
}

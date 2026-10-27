import { getAllArticles } from '@/lib/field-notes'
import CinemaPage from '@/components/CinemaPage'

export default function HomePage() {
  const articles = getAllArticles().filter(a => !a.draft)
  return <CinemaPage articles={articles} />
}

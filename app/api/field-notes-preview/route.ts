import { NextResponse } from 'next/server'
import { getAllArticles } from '@/lib/field-notes'

// Revalidate every 5 minutes so newly published scheduled articles
// surface on TC Services without redeployment.
export const revalidate = 300

export function GET() {
  const articles = getAllArticles()
    .filter(a => !a.draft)
    .slice(0, 3)
    .map(a => ({
      slug:    a.slug,
      section: a.section ?? '',
      title:   a.title,
    }))
  return NextResponse.json(articles)
}

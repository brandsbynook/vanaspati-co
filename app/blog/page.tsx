import type { Metadata } from 'next'
import BlogPage from '@/components/blog-page'

export const metadata: Metadata = {
  title: 'The Vanaspati Journal | Horticulture & Orchard Insights',
  description: 'Field notes on horticulture, orchard planning, and wholesale market insights from The Vanaspati Co.'
}

export default function Page() {
  return <BlogPage />
}

import Link from 'next/link'
import { ArrowUpRight, Sprout } from 'lucide-react'
import { featuredJournalArticle } from '@/app/blog-data'
import ReactMarkdown from 'react-markdown'

export type BlogPost = {
  slug: string
  category: string
  title: string
  excerpt: string
  date: string
  readTime: string
  body: string[]
  markdownBody?: string
  featured?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: featuredJournalArticle.slug,
    category: featuredJournalArticle.category,
    title: featuredJournalArticle.title,
    excerpt: featuredJournalArticle.excerpt,
    date: featuredJournalArticle.date,
    readTime: featuredJournalArticle.readTime,
    body: [],
    markdownBody: featuredJournalArticle.body,
    featured: true,
  },
  {
    slug: 'commercial-mango-orchard-gujarat',
    category: 'Orchard Planning',
    title: 'Planning a Commercial Mango Orchard in Gujarat',
    excerpt: 'A practical framework for cultivar selection, spacing, irrigation, and dependable planting stock in Gujarat’s growing belts.',
    date: 'October 14, 2026',
    readTime: '6 min read',
    body: [
      'A commercial mango orchard begins long before the first pit is dug. In Gujarat, successful planning starts with matching cultivar choice to the farm’s soil, water profile, market access, and harvest window. Growers should map drainage and wind exposure first, then select grafted plants with a known mother block and consistent nursery provenance.',
      'Spacing is a commercial decision, not simply a field measurement. Traditional layouts can suit vigorous cultivars and lower-input farms, while high-density systems demand disciplined pruning, fertigation, and canopy management. The right system is the one your team can execute season after season.',
      'Irrigation infrastructure should be designed around uniformity. Drip lines, filtration, and fertigation points need to reach every tree without creating dry pockets at the edge of the block. A planting schedule that accounts for monsoon timing also reduces transplant stress and helps the orchard establish evenly.',
      'Finally, procurement should be treated as part of the orchard plan. Ask for cultivar identity, plant age, graft union quality, hardening practices, and dispatch standards. Verified grafted plants may cost more than untraceable stock, but uniformity at planting creates better visibility over future yield, labour, and market commitments.'
    ]
  },
  {
    slug: 'root-ball-packaging-long-distance-transport',
    category: 'Regional Supply',
    title: 'Understanding Root-Ball Packaging for Long-Distance Transport',
    excerpt: 'How professional packing protects live fruit plants from dispatch yard to farm gate across Indian road networks.',
    date: 'September 28, 2026',
    readTime: '5 min read',
    body: ['Placeholder editorial copy for wholesale buyers evaluating live-plant transit standards.', 'The right packaging balances root protection, moisture retention, ventilation, and handling speed.']
  },
  {
    slug: 'grafted-guava-commercial-yield',
    category: 'Cultivar Intelligence',
    title: 'Why Grafted Guava is Better for Commercial Yield',
    excerpt: 'The business case for uniform grafted guava plants when planning predictable harvests and a consistent fruit grade.',
    date: 'September 11, 2026',
    readTime: '4 min read',
    body: ['Placeholder editorial copy for wholesale growers comparing grafted and seedling guava stock.', 'Uniform planting material creates a clearer operating plan for pruning, nutrition, harvesting, and buyer commitments.']
  },
  {
    slug: 'sourcing-grafted-fruit-plants-rajasthan',
    category: 'Regional Supply',
    title: 'Sourcing Grafted Fruit Plants in Rajasthan',
    excerpt: 'A procurement checklist for Rajasthan growers balancing heat, water availability, cultivar fit, and freight planning.',
    date: 'August 22, 2026',
    readTime: '7 min read',
    body: ['Placeholder editorial copy for Rajasthan orchard operators sourcing commercial fruit plants.', 'Regional fit and dispatch readiness matter as much as the cultivar name on a quotation.']
  },
  {
    slug: 'dragon-fruit-commercial-estate-planning',
    category: 'Estate Planning',
    title: 'Commercial Dragon Fruit Estate Planning: From Cuttings to First Harvest',
    excerpt: 'Key infrastructure and plant-quality decisions for building a commercially managed dragon fruit block.',
    date: 'August 05, 2026',
    readTime: '6 min read',
    body: ['Placeholder editorial copy for commercial dragon fruit estate planning.', 'A reliable planting program connects support structures, irrigation, cuttings, labour, and market timing.']
  },
  {
    slug: 'nursery-procurement-bulk-orders',
    category: 'Wholesale Buying',
    title: 'A B2B Buyer’s Guide to Bulk Nursery Procurement',
    excerpt: 'What to confirm before placing a 10, 100, or 1,000-plant order with a commercial nursery network.',
    date: 'July 19, 2026',
    readTime: '5 min read',
    body: ['Placeholder editorial copy for procurement teams managing bulk nursery orders.', 'Clear specifications reduce substitutions and make dispatch windows easier to coordinate.']
  }
]

function FallbackImage({ label }: { label: string }) {
  return (
    <div role="img" aria-label={`${label} placeholder`} className="flex aspect-[16/10] items-center justify-center bg-[#A2AC73]">
      <div className="flex size-16 items-center justify-center rounded-full bg-[#F3F7F1] text-[#2C4A34]">
        <Sprout className="size-8" strokeWidth={1.5} aria-hidden="true" />
      </div>
    </div>
  )
}

export function JournalHeader() {
  return (
    <header className="border-b border-[#DDD9CD] bg-[#F6F3EA]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="The Vanaspati Co. home">
          <span className="font-serif text-xl font-semibold tracking-wide text-[#1F3625]">THE VANASPATI CO.</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-[#384C3D]">
          <Link href="/catalogue" className="hover:text-[#16271C]">300+ Varieties</Link>
          <Link href="/blog" className="text-[#16271C]">Journal</Link>
        </nav>
      </div>
    </header>
  )
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EA] text-[#1F3625]">
      <JournalHeader />
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-10 lg:pb-24 lg:pt-28">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#768C7A]">The Vanaspati Co. / Journal</p>
        <div className="max-w-4xl">
          <h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-[#1F3625] md:text-7xl">The Vanaspati Journal</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#526355]">Field notes on horticulture, orchard planning, and wholesale market insights for growers building the next generation of productive landscapes.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-x-7 gap-y-12 px-6 pb-24 md:grid-cols-3 lg:px-10" aria-label="Journal articles">
        {blogPosts.map((post) => (
          <article key={post.slug} className="group overflow-hidden border-t border-[#BFC8B8] pt-5">
            <FallbackImage label={post.title} />
            <div className="pt-5">
              <div className="flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#768C7A]">
                <span>{post.featured ? 'Featured · ' : ''}{post.category}</span><span>{post.readTime}</span>
              </div>
              <h2 className="mt-4 font-serif text-2xl leading-tight text-[#1F3625]">{post.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#526355]">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2C4A34] underline decoration-[#A2AC73] underline-offset-4 group-hover:text-[#16271C]">
                Read Article <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

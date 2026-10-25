import Link from 'next/link'
import { ArrowUpRight, Sprout } from 'lucide-react'
import { blogArticles } from '@/app/blog-data'

export type BlogPost = (typeof blogArticles)[number]
export const blogPosts = blogArticles

function FallbackImage({ label }: { label: string }) {
  return (
    <div role="img" aria-label={`${label} placeholder`} className="flex aspect-[16/10] items-center justify-center bg-[#A2AC73]">
      <div className="flex size-16 items-center justify-center rounded-full bg-[#F3F7F1] text-[#2C4A34]"><Sprout className="size-8" strokeWidth={1.5} aria-hidden="true" /></div>
    </div>
  )
}

export function JournalHeader() {
  return (
    <header className="border-b border-[#DDD9CD] bg-[#F6F3EA]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="The Vanaspati Co. home"><span className="font-serif text-xl font-semibold tracking-wide text-[#1F3625]">THE VANASPATI CO.</span></Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-[#384C3D]"><Link href="/catalogue" className="hover:text-[#16271C]">300+ Varieties</Link><Link href="/blog" className="text-[#16271C]">Journal</Link></nav>
      </div>
    </header>
  )
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EA] text-[#1F3625]"><JournalHeader />
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-10 lg:pb-24 lg:pt-28"><p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#768C7A]">The Vanaspati Co. / Journal</p><div className="max-w-4xl"><h1 className="font-serif text-5xl leading-[0.98] tracking-tight text-[#1F3625] md:text-7xl">The Vanaspati Journal</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-[#526355]">Field notes on horticulture, orchard planning, and wholesale market insights for growers building the next generation of productive landscapes.</p></div></section>
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-x-7 gap-y-12 px-6 pb-24 md:grid-cols-3 lg:px-10" aria-label="Journal articles">
        {blogPosts.map((post, index) => <article key={post.slug} className="group overflow-hidden border-t border-[#BFC8B8] pt-5"><FallbackImage label={post.title} /><div className="pt-5"><div className="flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#768C7A]"><span>{index === 0 ? 'Featured · ' : ''}{post.category}</span><span>{post.readTime}</span></div><h2 className="mt-4 font-serif text-2xl leading-tight text-[#1F3625]">{post.title}</h2><p className="mt-3 text-sm leading-6 text-[#526355]">{post.excerpt}</p><Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#2C4A34] underline decoration-[#A2AC73] underline-offset-4 group-hover:text-[#16271C]">Read Article <ArrowUpRight className="size-4" aria-hidden="true" /></Link></div></article>)}
      </section>
    </main>
  )
}

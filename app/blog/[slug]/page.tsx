import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Sprout } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { blogPosts, JournalHeader } from '@/components/blog-page'

type ArticlePageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)
  return post ? { title: `${post.title} | The Vanaspati Journal`, description: post.excerpt } : { title: 'The Vanaspati Journal' }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) notFound()

  return (
    <main className="min-h-screen bg-[#F6F3EA] text-[#1F3625]">
      <JournalHeader />
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-16 lg:pt-24">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#526355] hover:text-[#1F3625]"><ArrowLeft className="size-4" aria-hidden="true" /> Back to Journal</Link>
        <div className="mt-12 border-t border-[#BFC8B8] pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#768C7A]">{post.category} · {post.readTime}</p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight md:text-6xl">{post.title}</h1>
          <p className="mt-6 text-lg leading-8 text-[#526355]">{post.excerpt}</p>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#768C7A]">{post.date}</p>
        </div>
        <div className="my-12 flex aspect-[16/7] items-center justify-center bg-[#A2AC73]">
          <div className="flex size-20 items-center justify-center rounded-full bg-[#F3F7F1] text-[#2C4A34]"><Sprout className="size-10" strokeWidth={1.5} aria-hidden="true" /></div>
        </div>
        <div className="prose prose-lg max-w-none font-serif leading-8 text-[#384C3D] prose-headings:font-serif prose-headings:text-[#1F3625] prose-p:my-6 prose-li:my-2 prose-strong:text-[#1F3625]">
          {post.markdownBody ? <ReactMarkdown>{post.markdownBody}</ReactMarkdown> : post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>
    </main>
  )
}

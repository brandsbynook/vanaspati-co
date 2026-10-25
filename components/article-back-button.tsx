'use client'

import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ArticleBackButton() {
  const router = useRouter()

  return (
    <button
      type="button"
      onClick={() => router.push('/blog')}
      className="inline-flex items-center gap-2 text-sm font-semibold text-[#526355] transition-colors hover:text-[#1F3625]"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to Journal
    </button>
  )
}

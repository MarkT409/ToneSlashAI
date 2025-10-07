import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  await params
  return { title: 'Blog Post' }
}

export default async function BlogPost() {
  // Since there's no CMS, we'll show a not found page
  notFound()
}

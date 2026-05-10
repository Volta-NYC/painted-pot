import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ContentPageView from "@/lib/components/content-page"
import { getPageBySlug, pages } from "@/lib/content"

type RouteParams = Promise<{ slug: string[] }>

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug.split("/") }))
}

export async function generateMetadata({ params }: { params: RouteParams }): Promise<Metadata> {
  const { slug } = await params
  const page = getPageBySlug(slug)

  if (!page) {
    return {
      title: "Page not found | Painted Pot",
    }
  }

  return {
    title: `${page.title} | Painted Pot`,
    description: page.description,
  }
}

export default async function DynamicPage({ params }: { params: RouteParams }) {
  const { slug } = await params
  const page = getPageBySlug(slug)

  if (!page) {
    notFound()
  }

  return <ContentPageView page={page} />
}

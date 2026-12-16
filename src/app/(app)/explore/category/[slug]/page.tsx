import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ExploreCategoryPage } from "@/components/features/explore/category/explore-category-page"
import {
  exploreCategories,
  getExploreCategoryBySlug,
} from "@/lib/explore-categories"

type CategoryRouteProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return exploreCategories.map((category) => ({
    slug: category.slug,
  }))
}

export async function generateMetadata({
  params,
}: CategoryRouteProps): Promise<Metadata> {
  const { slug } = await params
  const category = getExploreCategoryBySlug(slug)

  if (!category) {
    return { title: "Category not found | ConnectHub" }
  }

  return {
    title: `${category.name} | Explore | ConnectHub`,
    description: category.description,
  }
}

export default async function CategoryRoute({ params }: CategoryRouteProps) {
  const { slug } = await params
  const category = getExploreCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  return <ExploreCategoryPage category={category} />
}

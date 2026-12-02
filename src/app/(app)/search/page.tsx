import type { Metadata } from "next"
import { Suspense } from "react"
import { SearchPage } from "@/components/features/search/search-page"

export const metadata: Metadata = { title: "Search" }

export default function SearchRoute() {
  return (
    <Suspense fallback={<div className="mx-auto h-40 max-w-[900px] animate-pulse rounded-2xl bg-white" />}>
      <SearchPage />
    </Suspense>
  )
}

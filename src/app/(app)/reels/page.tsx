import type { Metadata } from "next"
import { ReelsPage } from "@/components/features/reels/reels-page"

export const metadata: Metadata = { title: "Reels" }

export default function ReelsRoute() {
  return <ReelsPage />
}

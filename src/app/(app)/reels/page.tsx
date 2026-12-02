import type { Metadata } from "next"
import { MomentsPage } from "@/components/features/moments/moments-page"

export const metadata: Metadata = { title: "Reels" }

export default function ReelsRoute() {
  return <MomentsPage />
}

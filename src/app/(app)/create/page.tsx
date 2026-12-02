import type { Metadata } from "next"
import { CreatePostPage } from "@/components/features/create/create-post-page"

export const metadata: Metadata = { title: "Create post" }

export default function CreateRoute() {
  return <CreatePostPage />
}

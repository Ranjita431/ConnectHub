import { demoInterests, demoPeople } from "@/lib/demo-platform"

export type ExploreCategory = {
  name: string
  slug: string
  description: string
}

const categoryDescriptions: Record<string, string> = {
  "Art & making":
    "A space for artists, makers, experiments, and the joy of creating something by hand.",
  "Books & ideas":
    "Discover thoughtful reading lists, interesting perspectives, and conversations sparked by books.",
  "Outdoors & slow living":
    "Find inspiration in nature, quiet adventures, mindful routines, and slower days.",
  "Technology & design":
    "Explore the intersection of technology, thoughtful design, creative tools, and useful ideas.",
  Cooking:
    "Recipes, kitchen experiments, food traditions, and stories worth sharing around a table.",
  Music:
    "Discover sounds, instruments, listening sessions, creative performances, and music culture.",
  Books:
    "Reading recommendations, beautiful editions, literary discoveries, and bookish spaces.",
  Community:
    "Ideas and stories about bringing people together and building meaningful local connections.",
  "Creative tools":
    "Useful tools, materials, workflows, and resources for bringing creative ideas to life.",
  Design:
    "Explore visual systems, product thinking, typography, interiors, and everyday design.",
  Drawing:
    "Sketchbooks, drawing exercises, illustration techniques, and everyday visual inspiration.",
  Film: "Thoughtful films, visual storytelling, independent cinema, and behind-the-scenes discoveries.",
  "Food stories":
    "The memories, people, places, and traditions that make food meaningful.",
  Gardening:
    "Growing plants, caring for green spaces, balcony gardens, and learning from nature.",
  Hiking:
    "Trail inspiration, outdoor adventures, walking routes, and practical field notes.",
  Illustration:
    "Illustrated stories, visual experiments, creative styles, and artist discoveries.",
  "Independent art":
    "Independent artists, personal projects, small studios, and creative communities.",
  "Local history":
    "Discover the stories, places, architecture, and memories that shape local communities.",
  Nature:
    "Observe the natural world through landscapes, wildlife, seasons, and small discoveries.",
  "Photo walks":
    "Visual journals, neighbourhood explorations, and everyday moments captured on camera.",
  Photography:
    "Explore photographic techniques, visual storytelling, composition, and creative projects.",
  Printmaking:
    "Discover print studios, traditional techniques, experimental textures, and handmade editions.",
  Reading:
    "Reading habits, personal libraries, reading challenges, and recommendations from fellow readers.",
  "Slow living":
    "Gentler routines, intentional choices, mindful spaces, and finding beauty in ordinary moments.",
  "Sound art":
    "Experimental sound, field recordings, sonic installations, and listening as a creative practice.",
  Technology:
    "Explore emerging technologies, practical experiments, digital creativity, and thoughtful innovation.",
  Zines:
    "Independent publishing, handmade magazines, visual essays, and small creative publications.",
}

export function createCategorySlug(name: string) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

const categoryNames = [
  ...new Set([
    ...demoInterests,
    ...demoPeople.flatMap((person) => person.interests),
  ]),
].sort((a, b) => a.localeCompare(b))

export const exploreCategories: ExploreCategory[] = categoryNames.map(
  (name) => ({
    name,
    slug: createCategorySlug(name),
    description:
      categoryDescriptions[name] ??
      `Discover creative work, ideas, and community stories related to ${name.toLowerCase()}.`,
  }),
)

export function getExploreCategoryBySlug(slug: string) {
  return exploreCategories.find((category) => category.slug === slug)
}

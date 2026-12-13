import type { Community } from "@/types"

export const demoCommunities: Community[] = [
  {
    id: "open-studio",
    name: "The Open Studio",
    category: "Art & making",
    description:
      "A welcoming corner for sketches, experiments, and works in progress.",
    memberCount: 824,
    style: "studio",
    memberIds: ["maya-chen", "samira-patel", "noa-williams"],
  },
  {
    id: "margin-notes",
    name: "The Margin Notes",
    category: "Books & ideas",
    description: "Good reads, thoughtful notes, and conversations that linger.",
    memberCount: 1420,
    style: "reading",
    memberIds: ["noah-williams", "noa-williams", "maya-chen"],
  },
  {
    id: "field-notes",
    name: "Weekend Field Notes",
    category: "Outdoors & slow living",
    description: "Small discoveries and stories from the paths we take.",
    memberCount: 638,
    style: "outdoors",
    memberIds: ["camila-rocha", "jordan-lee", "avery-brooks"],
  },
  {
    id: "tiny-gardeners",
    name: "Tiny Gardeners Club",
    category: "Outdoors & slow living",
    description:
      "Share the wins, the bugs, and the tomatoes that almost made it.",
    memberCount: 512,
    style: "garden",
    memberIds: ["jordan-lee", "avery-brooks", "camila-rocha"],
  },
  {
    id: "slow-tech",
    name: "Slow Tech Society",
    category: "Technology & design",
    description:
      "A thoughtful space for making technology more human and more useful.",
    memberCount: 967,
    style: "technology",
    memberIds: ["eli-navarro", "noa-williams", "maya-chen"],
  },
]

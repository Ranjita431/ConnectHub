import { demoPeople } from "@/lib/demo-platform"
import { exploreCategories } from "@/lib/explore-categories"

export type ExploreCategoryItem = {
  id: string
  categorySlug: string
  title: string
  description: string
  imageUrl: string
  contentType: "Inspiration" | "Guide" | "Community story"
  creatorId: string
  creatorName: string
}

const categoryContent: Record<
  string,
  {
    titles: [string, string, string]
    descriptions: [string, string, string]
    images: [string, string, string]
  }
> = {
  "Art & making": {
    titles: [
      "Inside the creative process",
      "Making something by hand",
      "A collection of little experiments",
    ],
    descriptions: [
      "A look at the ideas, materials, and small discoveries behind creative work.",
      "Finding inspiration in handmade objects, textures, and everyday materials.",
      "An invitation to experiment, make mistakes, and enjoy the process.",
    ],
    images: [
      "photo-1513364776144-60967b0f800f",
      "photo-1452860606245-08befc0ff44b",
      "photo-1460661419201-fd4cecdf8a8b",
    ],
  },
  "Books & ideas": {
    titles: [
      "Books that stay with you",
      "Ideas worth discussing",
      "A quiet corner for curious minds",
    ],
    descriptions: [
      "Reading discoveries and stories that leave you thinking long after the last page.",
      "Interesting perspectives, thoughtful questions, and ideas to share.",
      "A little inspiration for your next reading session.",
    ],
    images: [
      "photo-1512820790803-83ca734da794",
      "photo-1495446815901-a7297e633e8d",
      "photo-1507842217343-583bb7270b66",
    ],
  },
  "Outdoors & slow living": {
    titles: [
      "Finding beauty outdoors",
      "A slower kind of weekend",
      "Small moments in nature",
    ],
    descriptions: [
      "Fresh-air inspiration and reminders to notice the world around you.",
      "Simple ways to make room for rest, exploration, and unhurried days.",
      "Little discoveries from walks, trails, and quiet outdoor spaces.",
    ],
    images: [
      "photo-1470770841072-f978cf4d019e",
      "photo-1441974231531-c6227db76b6e",
      "photo-1470252649378-9c29740c9fa8",
    ],
  },
  "Technology & design": {
    titles: [
      "Designing useful experiences",
      "Tools for curious creators",
      "Where technology meets creativity",
    ],
    descriptions: [
      "Thoughtful interfaces and small design decisions that make a difference.",
      "Exploring digital tools, workflows, and ways to bring ideas to life.",
      "A closer look at the creative possibilities of technology.",
    ],
    images: [
      "photo-1498050108023-c5249f4df085",
      "photo-1519389950473-47ba0277781c",
      "photo-1558655146-d09347e92766",
    ],
  },
  Cooking: {
    titles: [
      "A little inspiration for the kitchen",
      "Recipes worth passing around",
      "The joy of making food",
    ],
    descriptions: [
      "Fresh ideas for everyday meals and small kitchen adventures.",
      "Food, memories, and recipes that bring people together.",
      "Discover new ingredients, techniques, and comforting favourites.",
    ],
    images: [
      "photo-1556911220-bff31c812dba",
      "photo-1498837167922-ddd27525d352",
      "photo-1504674900247-0877df9cc836",
    ],
  },
  Music: {
    titles: [
      "Sounds that inspire",
      "Behind the music",
      "A space for listening",
    ],
    descriptions: [
      "Discover sounds, artists, and musical moments worth sharing.",
      "Creative processes, instruments, rehearsals, and musical experiments.",
      "A collection of listening ideas for curious ears.",
    ],
    images: [
      "photo-1516280440614-37939bbacd81",
      "photo-1511379938547-c1f69419868d",
      "photo-1510915361894-db8b60106cb1",
    ],
  },
  Books: {
    titles: [
      "Your next great read",
      "Inside a reader's bookshelf",
      "Beautiful books and editions",
    ],
    descriptions: [
      "Reading recommendations for your ever-growing list.",
      "A glimpse into personal libraries and favourite discoveries.",
      "Celebrating the design, stories, and details of printed books.",
    ],
    images: [
      "photo-1526243741027-444d633d7365",
      "photo-1512820790803-83ca734da794",
      "photo-1495446815901-a7297e633e8d",
    ],
  },
  Community: {
    titles: [
      "Little ways to bring people together",
      "Stories from local communities",
      "Building something together",
    ],
    descriptions: [
      "Ideas for creating welcoming spaces and meaningful connections.",
      "Meet the people and projects making a difference around them.",
      "Shared interests can become the beginning of something bigger.",
    ],
    images: [
      "photo-1529156069898-49953e39b3ac",
      "photo-1511632765486-a01980e01a18",
      "photo-1528605248644-14dd04022da1",
    ],
  },
  "Creative tools": {
    titles: [
      "Tools for your next idea",
      "A creative desk setup",
      "Finding your favourite workflow",
    ],
    descriptions: [
      "Discover materials and tools that help turn ideas into real projects.",
      "A look at the spaces and objects that support creative work.",
      "Small workflow discoveries for a more enjoyable creative practice.",
    ],
    images: [
      "photo-1455390582262-044cdead277a",
      "photo-1498050108023-c5249f4df085",
      "photo-1513364776144-60967b0f800f",
    ],
  },
  Design: {
    titles: [
      "Everyday design details",
      "A study in visual balance",
      "Design that feels thoughtful",
    ],
    descriptions: [
      "Noticing the shapes, colours, and systems behind everyday objects.",
      "Exploring composition, typography, and visual language.",
      "A collection of ideas about making things clearer and more useful.",
    ],
    images: [
      "photo-1558655146-d09347e92766",
      "photo-1507238691740-187a5b1d37b8",
      "photo-1497366754035-f200968a6e72",
    ],
  },
  Drawing: {
    titles: [
      "Pages from a sketchbook",
      "A daily drawing practice",
      "Learning through little sketches",
    ],
    descriptions: [
      "Sketchbook inspiration, unfinished ideas, and drawings in progress.",
      "Simple prompts to make drawing part of your everyday routine.",
      "Explore lines, shapes, observation, and creative expression.",
    ],
    images: [
      "photo-1513364776144-60967b0f800f",
      "photo-1513475382585-d06e58bcb0e0",
      "photo-1455390582262-044cdead277a",
    ],
  },
  Film: {
    titles: [
      "Stories told through film",
      "Independent cinema discoveries",
      "The art of visual storytelling",
    ],
    descriptions: [
      "Films and scenes that make you see familiar things differently.",
      "Discover independent filmmakers and distinctive cinematic voices.",
      "Explore the images, sounds, and choices behind memorable stories.",
    ],
    images: [
      "photo-1485846234645-a62644f84728",
      "photo-1440404653325-ab127d49abc1",
      "photo-1489599849927-2ee91cede3ba",
    ],
  },
  "Food stories": {
    titles: [
      "The stories behind a meal",
      "Food, family, and memory",
      "A taste of somewhere new",
    ],
    descriptions: [
      "The people, places, and memories that make food meaningful.",
      "Discover traditions and personal stories shared around a table.",
      "Explore the connection between food, culture, and place.",
    ],
    images: [
      "photo-1498837167922-ddd27525d352",
      "photo-1504674900247-0877df9cc836",
      "photo-1547592180-85f173990554",
    ],
  },
  Gardening: {
    titles: [
      "A little green corner",
      "Growing things at home",
      "Notes from the garden",
    ],
    descriptions: [
      "Ideas for bringing plants and greenery into everyday spaces.",
      "Discover practical inspiration for growing herbs, flowers, and vegetables.",
      "Small lessons and observations from spending time with plants.",
    ],
    images: [
      "photo-1416879595882-3373a0480b5b",
      "photo-1485955900006-10f4d324d411",
      "photo-1466692476868-aef1dfb1e735",
    ],
  },
  Hiking: {
    titles: [
      "A trail worth exploring",
      "Notes from the mountains",
      "Planning your next walk",
    ],
    descriptions: [
      "Discover outdoor routes, scenic views, and new places to explore.",
      "Field notes and inspiration from time spent on the trail.",
      "Ideas for preparing for a more enjoyable outdoor adventure.",
    ],
    images: [
      "photo-1551632811-561732d1e306",
      "photo-1464822759023-fed622ff2c3b",
      "photo-1470770841072-f978cf4d019e",
    ],
  },
  Illustration: {
    titles: [
      "Illustrated worlds",
      "Finding your visual style",
      "A page full of ideas",
    ],
    descriptions: [
      "Discover distinctive illustration styles and visual storytelling.",
      "Explore colour, shape, character, and personal creative expression.",
      "A collection of illustrated ideas and works in progress.",
    ],
    images: [
      "photo-1513364776144-60967b0f800f",
      "photo-1455390582262-044cdead277a",
      "photo-1460661419201-fd4cecdf8a8b",
    ],
  },
  "Independent art": {
    titles: [
      "Meet independent makers",
      "Small studios, big ideas",
      "Art beyond the usual spaces",
    ],
    descriptions: [
      "Discover artists building their own creative paths.",
      "A closer look at personal projects and independent studios.",
      "Explore fresh perspectives from artists and creative communities.",
    ],
    images: [
      "photo-1547891654-e66ed7ebb968",
      "photo-1460661419201-fd4cecdf8a8b",
      "photo-1513364776144-60967b0f800f",
    ],
  },
  "Local history": {
    titles: [
      "Stories hidden in familiar streets",
      "A window into the past",
      "Places with a story to tell",
    ],
    descriptions: [
      "Discover the history and memories held by everyday places.",
      "Explore old photographs, architecture, and local discoveries.",
      "Learn how communities and neighbourhoods have changed over time.",
    ],
    images: [
      "photo-1519608487953-e999c86e7455",
      "photo-1511818966892-d7d671e672a2",
      "photo-1477959858617-67f85cf4f1df",
    ],
  },
  Nature: {
    titles: [
      "Small wonders in the natural world",
      "A moment in the wild",
      "Observing the changing seasons",
    ],
    descriptions: [
      "Discover landscapes, wildlife, and details that are easy to overlook.",
      "A collection of quiet moments and outdoor discoveries.",
      "Notice how nature changes through light, weather, and seasons.",
    ],
    images: [
      "photo-1441974231531-c6227db76b6e",
      "photo-1470252649378-9c29740c9fa8",
      "photo-1470770841072-f978cf4d019e",
    ],
  },
  "Photo walks": {
    titles: [
      "A neighbourhood through the lens",
      "Looking closer on a walk",
      "Everyday moments, captured",
    ],
    descriptions: [
      "Visual journals from streets, corners, and familiar neighbourhoods.",
      "Find interesting light, textures, and stories on an ordinary walk.",
      "A little inspiration for seeing your surroundings differently.",
    ],
    images: [
      "photo-1477959858617-67f85cf4f1df",
      "photo-1519608487953-e999c86e7455",
      "photo-1500530855697-b586d89ba3ee",
    ],
  },
  Photography: {
    titles: [
      "Learning to see differently",
      "A study in light and composition",
      "Photographs with a story",
    ],
    descriptions: [
      "Explore creative approaches to capturing the world around you.",
      "Discover how light, framing, and perspective shape an image.",
      "Photography inspiration from everyday life and new places.",
    ],
    images: [
      "photo-1500530855697-b586d89ba3ee",
      "photo-1519608487953-e999c86e7455",
      "photo-1470252649378-9c29740c9fa8",
    ],
  },
  Printmaking: {
    titles: [
      "Inside the print studio",
      "Textures made by hand",
      "From sketch to printed edition",
    ],
    descriptions: [
      "Discover the tools, techniques, and process behind printmaking.",
      "Explore layers, ink, texture, and the beauty of handmade work.",
      "Follow an idea as it becomes a finished print.",
    ],
    images: [
      "photo-1547891654-e66ed7ebb968",
      "photo-1513364776144-60967b0f800f",
      "photo-1452860606245-08befc0ff44b",
    ],
  },
  Reading: {
    titles: [
      "Making time for reading",
      "A reader's little rituals",
      "What are you reading lately?",
    ],
    descriptions: [
      "Simple ways to make more room for books in a busy day.",
      "Explore reading habits, favourite places, and personal libraries.",
      "Find recommendations and new perspectives from fellow readers.",
    ],
    images: [
      "photo-1526243741027-444d633d7365",
      "photo-1507842217343-583bb7270b66",
      "photo-1495446815901-a7297e633e8d",
    ],
  },
  "Slow living": {
    titles: [
      "Finding a gentler rhythm",
      "Small rituals for ordinary days",
      "A little more room to breathe",
    ],
    descriptions: [
      "Ideas for making everyday routines feel more intentional.",
      "Discover simple rituals that bring calm and meaning to a day.",
      "A collection of reminders to pause and notice the little things.",
    ],
    images: [
      "photo-1449247709967-d4461a6a6103",
      "photo-1490750967868-88aa4486c946",
      "photo-1470252649378-9c29740c9fa8",
    ],
  },
  "Sound art": {
    titles: [
      "Listening to the world",
      "Experiments in sound",
      "Field recordings and sonic stories",
    ],
    descriptions: [
      "Discover the sounds and small details of everyday environments.",
      "Explore experimental audio, unusual instruments, and creative listening.",
      "A closer look at recording, arranging, and sharing sound.",
    ],
    images: [
      "photo-1511379938547-c1f69419868d",
      "photo-1516280440614-37939bbacd81",
      "photo-1510915361894-db8b60106cb1",
    ],
  },
  Technology: {
    titles: [
      "Curiosity in the digital world",
      "Small experiments with technology",
      "Ideas shaping what comes next",
    ],
    descriptions: [
      "Discover practical experiments and thoughtful uses of technology.",
      "Explore tools, projects, and new ways to solve everyday problems.",
      "A space for sharing discoveries and learning together.",
    ],
    images: [
      "photo-1518770660439-4636190af475",
      "photo-1519389950473-47ba0277781c",
      "photo-1498050108023-c5249f4df085",
    ],
  },
  Zines: {
    titles: [
      "Inside the world of zines",
      "A little independent publication",
      "Stories made by hand",
    ],
    descriptions: [
      "Discover independent publishing, handmade pages, and personal ideas.",
      "Explore layouts, collage, printing, and small-run publications.",
      "A celebration of creative voices and stories in print.",
    ],
    images: [
      "photo-1547891654-e66ed7ebb968",
      "photo-1455390582262-044cdead277a",
      "photo-1513364776144-60967b0f800f",
    ],
  },
}

const contentTypes: ExploreCategoryItem["contentType"][] = [
  "Inspiration",
  "Guide",
  "Community story",
]

export const exploreCategoryItems: ExploreCategoryItem[] =
  exploreCategories.flatMap((category) => {
    const content = categoryContent[category.name]
    const matchingPeople = demoPeople.filter((person) =>
      person.interests.some(
        (interest) => interest.toLowerCase() === category.name.toLowerCase(),
      ),
    )
    const creator = matchingPeople[0] ?? demoPeople[0]

    return [0, 1, 2].map((index) => ({
      id: `${category.slug}-${index + 1}`,
      categorySlug: category.slug,
      title: content?.titles[index] ?? `Discover more about ${category.name}`,
      description:
        content?.descriptions[index] ??
        `Explore ideas, inspiration, and community stories related to ${category.name}.`,
      imageUrl: `https://images.unsplash.com/${content?.images[index] ?? "photo-1513364776144-60967b0f800f"}?auto=format&fit=crop&w=1000&q=85`,
      contentType: contentTypes[index],
      creatorId: creator.id,
      creatorName: creator.name,
    }))
  })

export function getExploreCategoryItems(slug: string) {
  return exploreCategoryItems.filter((item) => item.categorySlug === slug)
}

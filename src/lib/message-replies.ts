
import type { DemoConversation, DemoPerson } from "./demo-platform"

function containsAny(text: string, phrases: string[]) {
  return phrases.some((phrase) => text.includes(phrase))
}

function pick(options: string[], seed: number) {
  return options[Math.abs(seed) % options.length]
}

export function generateContactReply(
  person: DemoPerson,
  conversation: DemoConversation,
  userMessage: string,
): string {
  const text = userMessage.trim().toLowerCase()
  const history = conversation.messages
  const previousContactMessages = history.filter(
    (message) => message.senderId === person.id,
  )
  const previousUserMessages = history.filter(
    (message) => message.senderId === "alex",
  )

  const seed = text.length + history.length + person.id.length

  // Greetings
  if (
    /^(hi|hii+|hello|helo|hlo|hey|heyy+|yo|good morning|good evening)[!. ]*$/.test(
      text,
    )
  ) {
    return pick(
      [
        `Hey! 😊 How have you been?`,
        `Hii! So nice to hear from you. How's your day going?`,
        `Hey there! What have you been up to lately?`,
      ],
      seed,
    )
  }

  // Asking how the contact is doing
  if (
    containsAny(text, [
      "how are you",
      "how r u",
      "how are u",
      "how's it going",
      "how have you been",
    ])
  ) {
    const replies: Record<string, string[]> = {
      "jordan-lee": [
        "I'm doing well! Just checking on my little balcony garden. How about you?",
        "Pretty good! Had a busy day, but I got some time with my plants. How are things with you?",
      ],
      "maya-chen": [
        "I'm good! I've been experimenting with some new creative ideas lately. How about you?",
        "Doing well, thank you! A little caught up in a project, but in a good way. How are you?",
      ],
      "samira-patel": [
        "I'm doing lovely, actually! Been collecting ideas for a new zine. How about you?",
      ],
      "noa-williams": [
        "Pretty good! I've been working on a few design ideas. How's your day going?",
      ],
      "noah-williams": [
        "Doing well! I've been surrounded by books, which is never a bad thing. How about you?",
      ],
      "avery-brooks": [
        "I'm good! Thinking about what to cook next. How are you doing?",
      ],
      "eli-navarro": [
        "Not bad at all! I've been playing around with some interesting sounds lately. How about you?",
      ],
      "camila-rocha": [
        "I'm doing great! Been thinking about getting outside for a walk. How are things with you?",
      ],
    }

    return pick(
      replies[person.id] ?? ["I'm doing well! How about you?"],
      seed,
    )
  }

  // User shares how they feel
  if (
    containsAny(text, [
      "i'm tired",
      "im tired",
      "feeling tired",
      "so tired",
      "exhausted",
      "stressed",
      "overwhelmed",
    ])
  ) {
    return pick(
      [
        "Oh, I hope you get some time to rest. Has it been a particularly busy day?",
        "That sounds like a lot. Remember to take a little break when you can. What's been keeping you busy?",
        "I understand. Some days can be exhausting. Have you had a chance to relax today?",
      ],
      seed,
    )
  }

  if (
    containsAny(text, [
      "i'm happy",
      "im happy",
      "feeling happy",
      "excited",
      "good news",
      "i did it",
    ])
  ) {
    return pick(
      [
        "That's wonderful! I'm happy for you! What happened?",
        "Aww, that's lovely to hear! Tell me more!",
        "That's exciting! What made your day so good?",
      ],
      seed,
    )
  }

  // Study and work
  if (
    containsAny(text, [
      "exam",
      "exams",
      "study",
      "studying",
      "assignment",
      "university",
      "college",
      "class",
      "lecture",
    ])
  ) {
    return pick(
      [
        "That sounds like a busy schedule! How is everything going so far?",
        "I hope it's going well. What's the most challenging part at the moment?",
        "Student life can get pretty busy! Are you managing to get enough breaks?",
      ],
      seed,
    )
  }

  // Contact-specific interests
  if (
    containsAny(text, ["garden", "plant", "plants", "flower", "flowers", "tomato"])
  ) {
    if (person.id === "jordan-lee") {
      return "You know I love talking about plants! My little balcony garden keeps me busy. Do you grow anything yourself?"
    }
    if (person.id === "avery-brooks") {
      return "Fresh ingredients make such a difference! Do you enjoy cooking too?"
    }
    return "That sounds lovely! Is gardening something you're interested in?"
  }

  if (
    containsAny(text, ["art", "draw", "drawing", "paint", "painting", "creative"])
  ) {
    if (person.id === "maya-chen" || person.id === "samira-patel") {
      return "I love that! There's always something new to experiment with creatively. Have you been making anything lately?"
    }
    return "That sounds interesting! What kind of creative things do you enjoy?"
  }

  if (
    containsAny(text, ["book", "books", "reading", "read"])
  ) {
    return "I love a good book conversation! What have you been reading lately?"
  }

  if (
    containsAny(text, ["hike", "hiking", "mountain", "trail", "nature"])
  ) {
    return "That sounds refreshing! Spending time outdoors can be such a nice reset. Do you have a favorite place to visit?"
  }

  if (
    containsAny(text, ["music", "song", "songs", "listen"])
  ) {
    return "Music makes ordinary days better! What kind of music do you usually listen to?"
  }

  // Questions
  if (text.includes("?")) {
    return pick(
      [
        "That's an interesting question! I'd love to hear what you think about it too.",
        "Hmm, good question! What made you curious about that?",
        "I think there's a lot to explore there. What's your take on it?",
      ],
      seed,
    )
  }

  // First-time and continuing conversation fallbacks
  if (previousContactMessages.length === 0) {
    return pick(
      [
        `That's nice to hear! I'd love to know more. What else have you been up to?`,
        `Interesting! Tell me a little more about that.`,
        `I see! How did you get interested in that?`,
      ],
      seed,
    )
  }

  if (previousUserMessages.length > 3) {
    return pick(
      [
        "I always enjoy our conversations! What else has been happening lately?",
        "That's interesting. Is there anything new you've been looking forward to?",
        "It's nice catching up with you. What are you planning for the rest of the day?",
      ],
      seed,
    )
  }

  return pick(
    [
      "That sounds interesting! Tell me more about it.",
      "I see what you mean. How did that go?",
      "Oh, really? What happened next?",
      "That's nice! What else has been on your mind lately?",
      `By the way, have you been exploring anything related to ${person.interests[0]?.toLowerCase() ?? "your interests"} lately?`,
    ],
    seed,
  )
}

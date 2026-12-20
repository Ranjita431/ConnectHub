import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto"

export type DemoUser = {
  id: string
  fullName: string
  email: string
  salt: string
  passwordHash: string
}

const globalForDemoUsers = globalThis as typeof globalThis & {
  demoUsers?: Map<string, DemoUser>
}

const users =
  globalForDemoUsers.demoUsers ??
  new Map<string, DemoUser>()

globalForDemoUsers.demoUsers = users

function hashPassword(password: string, salt: string) {
  return scryptSync(password, salt, 64).toString("hex")
}

// Keep the existing demo account available.
if (!users.has("alex@example.com")) {
  const salt = randomBytes(16).toString("hex")

  users.set("alex@example.com", {
    id: "alex",
    fullName: "Alex Morgan",
    email: "alex@example.com",
    salt,
    passwordHash: hashPassword("securepass123", salt),
  })
}

export function registerUser(fullName: string, email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase()

  if (users.has(normalizedEmail)) {
    return null
  }

  const salt = randomBytes(16).toString("hex")

  const user: DemoUser = {
    id: randomBytes(8).toString("hex"),
    fullName: fullName.trim(),
    email: normalizedEmail,
    salt,
    passwordHash: hashPassword(password, salt),
  }

  users.set(normalizedEmail, user)

  return user
}

export function findUser(email: string) {
  return users.get(email.trim().toLowerCase()) ?? null
}

export function verifyPassword(user: DemoUser, password: string) {
  const suppliedHash = Buffer.from(hashPassword(password, user.salt), "hex")
  const storedHash = Buffer.from(user.passwordHash, "hex")

  return timingSafeEqual(suppliedHash, storedHash)
}
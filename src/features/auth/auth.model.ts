import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"

export async function retrieveUserFromDatabase(email: string) {
  const [row] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1)
  return row ?? null
}

export async function saveUserToDatabase(data: {
  email: string
  name: string
  passwordHash: string
}) {
  const [user] = await db.insert(users).values(data).returning()
  return user
}

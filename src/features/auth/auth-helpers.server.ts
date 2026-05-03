import bcrypt from "bcryptjs"
import {
  retrieveUserFromDatabase,
  saveUserToDatabase,
} from "@/features/auth/auth.model"

export async function verifyUserCredentials(input: {
  email: string
  password: string
}) {
  const user = await retrieveUserFromDatabase(input.email)
  if (!user?.passwordHash) return null
  const isValid = await bcrypt.compare(input.password, user.passwordHash)
  if (!isValid) return null
  return { id: user.id, email: user.email, name: user.name }
}

export async function registerUserInDatabase(input: {
  email: string
  name: string
  password: string
}): Promise<{ error?: string }> {
  const existing = await retrieveUserFromDatabase(input.email)
  if (existing) {
    return { error: "Email already in use" }
  }
  const passwordHash = await bcrypt.hash(input.password, 10)
  await saveUserToDatabase({
    email: input.email,
    name: input.name,
    passwordHash,
  })
  return {}
}

"use server"

import { redirect } from "next/navigation"
import { signIn, signOut } from "@/lib/auth"
import type { ActionResult } from "@/utils/types"
import { authServerSchema } from "@/features/auth/auth-schema.server"
import { registerUserInDatabase } from "@/features/auth/auth-helpers.server"

function isCredentialsSignInFailure(redirectUrl: string) {
  return (
    redirectUrl.includes("error=CredentialsSignin") ||
    redirectUrl.includes("error%3DCredentialsSignin")
  )
}

function formDataToAuthPayload(formData: FormData) {
  return {
    intent: String(formData.get("intent") ?? ""),
    email: String(formData.get("email") ?? ""),
    name: String(formData.get("name") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/login" })
}

export async function authFormAction(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = formDataToAuthPayload(formData)
  const parsed = authServerSchema.safeParse(raw)

  if (!parsed.success) {
    return { error: "Invalid submission" }
  }

  const data = parsed.data

  if (data.intent === "sign-out") {
    await signOut({ redirectTo: "/login" })
    return {}
  }

  if (data.intent === "sign-up") {
    if (data.password !== data.confirmPassword) {
      return { error: "Passwords do not match" }
    }
    const result = await registerUserInDatabase({
      email: data.email,
      name: data.name,
      password: data.password,
    })
    if (result.error) {
      return { error: result.error }
    }
    const redirectUrl = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirectTo: "/dashboard",
      redirect: false,
    })
    if (
      typeof redirectUrl === "string" &&
      isCredentialsSignInFailure(redirectUrl)
    ) {
      return {
        error:
          "Account created. Please sign in with your email and password to continue.",
      }
    }
    redirect("/dashboard")
  }

  if (data.intent === "sign-in") {
    const redirectUrl = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirectTo: "/dashboard",
      redirect: false,
    })
    if (
      typeof redirectUrl === "string" &&
      isCredentialsSignInFailure(redirectUrl)
    ) {
      return { error: "Invalid email or password" }
    }
    if (typeof redirectUrl === "string") {
      try {
        const path = redirectUrl.startsWith("http")
          ? new URL(redirectUrl).pathname + new URL(redirectUrl).search
          : redirectUrl
        redirect(path)
      } catch {
        redirect("/dashboard")
      }
    }
    redirect("/dashboard")
  }

  return { error: "Invalid submission" }
}

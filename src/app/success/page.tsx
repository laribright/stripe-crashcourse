import Link from "next/link"
import { CircleCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function SuccessPage() {
  // TODO: Verify session_id from query params and confirm subscription is active

  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center space-y-4">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
            <CircleCheck
              className="size-8 text-primary"
              aria-hidden
            />
          </div>
          <CardTitle className="text-2xl">Payment successful!</CardTitle>
          <CardDescription className="text-base">
            Your Pro plan is now active.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full">
            <Link href="/dashboard">Back to dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}

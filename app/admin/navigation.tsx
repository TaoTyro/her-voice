import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

export function AdminNavigation() {
  return (
    <Link href="/admin">
      <Button variant="ghost" size="icon" title="Admin Dashboard">
        <Settings className="h-5 w-5" />
      </Button>
    </Link>
  )
}

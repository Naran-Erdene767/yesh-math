"use client"

import Link from "next/link"
import { GraduationCap, LogOut, User } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"

export function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-tight text-foreground">ЭЕШ Математик</span>
            <span className="text-xs text-muted-foreground">Mongolian Math Exam</span>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Нүүр
          </Link>
          <Link
            href="/tests"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Тест
          </Link>
          {user ? (
            <div className="flex items-center gap-3 border-l border-border pl-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{user.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2 border-l border-border pl-4">
              <Link href="/login">
                <Button variant="ghost" size="sm">Нэвтрэх</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Бүртгүүлэх</Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

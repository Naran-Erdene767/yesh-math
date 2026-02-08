import React from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface TestCardProps {
  title: string
  description: string
  questionCount: number
  href: string
  icon: React.ReactNode
  badge?: string
}

export function TestCard({ title, description, questionCount, href, icon, badge }: TestCardProps) {
  return (
    <Card className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
      <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <CardHeader className="relative">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <div className="flex items-center gap-2">
          <CardTitle className="text-xl text-card-foreground">{title}</CardTitle>
          {badge && (
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
              {badge}
            </span>
          )}
        </div>
        <CardDescription className="text-muted-foreground">{description}</CardDescription>
      </CardHeader>
      <CardContent className="relative">
        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            {questionCount} Асуулт
          </span>
        </div>
        <Button asChild className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href={href}>
            Тест Эхлүүлэх
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

"use client"

import { useMemo } from "react"
import { Header } from "@/components/header"
import { Quiz } from "@/components/quiz"
import { getQuestionsByTopic } from "@/lib/questions"

export default function MixedTestPage() {
  const questions = useMemo(() => getQuestionsByTopic("mixed"), [])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Quiz questions={questions} title="Холимог - ЭЕШ Математик" />
    </div>
  )
}

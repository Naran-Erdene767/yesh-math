import { Header } from "@/components/header"
import { Quiz } from "@/components/quiz"
import { getQuestionsByTopic } from "@/lib/questions"

export default function FunctionsTestPage() {
  const questions = getQuestionsByTopic("functions")

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Quiz questions={questions} title="Функц - ЭЕШ Математик" />
    </div>
  )
}

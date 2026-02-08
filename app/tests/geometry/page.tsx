import { Header } from "@/components/header"
import { Quiz } from "@/components/quiz"
import { getQuestionsByTopic } from "@/lib/questions"

export default function GeometryTestPage() {
  const questions = getQuestionsByTopic("geometry")

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Quiz questions={questions} title="Геометр - ЭЕШ Математик" />
    </div>
  )
}

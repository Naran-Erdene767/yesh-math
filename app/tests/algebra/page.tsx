import { Header } from "@/components/header"
import { Quiz } from "@/components/quiz"
import { getQuestionsByTopic } from "@/lib/questions"

export default function AlgebraTestPage() {
  const questions = getQuestionsByTopic("algebra")

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Quiz questions={questions} title="Алгебр - ЭЕШ Математик" />
    </div>
  )
}

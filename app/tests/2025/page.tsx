import { Quiz } from "@/components/quiz"
import { getQuestionsByYear } from "@/lib/questions"

export default function Test2025Page() {
  const questions = getQuestionsByYear(2025)

  return <Quiz questions={questions} title="2025 оны ЭЕШ Математик" />
}

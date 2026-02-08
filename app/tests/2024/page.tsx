import { Quiz } from "@/components/quiz"
import { getQuestionsByYear } from "@/lib/questions"

export default function Test2024Page() {
  const questions = getQuestionsByYear(2024)

  return <Quiz questions={questions} title="2024 оны ЭЕШ Математик" />
}

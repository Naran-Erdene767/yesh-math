import { Quiz } from "@/components/quiz"
import { getQuestionsByYear } from "@/lib/questions"

export default function Test2023Page() {
  const questions = getQuestionsByYear(2023)

  return <Quiz questions={questions} title="2023 оны ЭЕШ Математик" />
}

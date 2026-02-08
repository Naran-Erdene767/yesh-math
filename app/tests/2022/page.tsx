import { Quiz } from "@/components/quiz"
import { getQuestionsByYear } from "@/lib/questions"

export default function Test2022Page() {
  const questions = getQuestionsByYear(2022)

  return <Quiz questions={questions} title="2022 оны ЭЕШ Математик" />
}

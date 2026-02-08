"use client"

import { useState } from "react"
import { Question } from "@/lib/questions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Home } from "lucide-react"
import Link from "next/link"

interface QuizProps {
  questions: Question[]
  title: string
}

interface Answer {
  questionId: number
  selectedAnswer: number
  isCorrect: boolean
}

export function Quiz({ questions, title }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isFinished, setIsFinished] = useState(false)

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100

  const handleSelectOption = (optionIndex: number) => {
    if (showResult) return
    setSelectedOption(optionIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return

    const isCorrect = selectedOption === currentQuestion.correctAnswer
    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        selectedAnswer: selectedOption,
        isCorrect,
      },
    ])
    setShowResult(true)
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedOption(null)
      setShowResult(false)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setAnswers([])
    setSelectedOption(null)
    setShowResult(false)
    setIsFinished(false)
  }

  const correctCount = answers.filter((a) => a.isCorrect).length
  const percentage = Math.round((correctCount / questions.length) * 100)

  if (isFinished) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <Card className="border-border bg-card">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-card-foreground">Тест Дууслаа!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Score Display */}
            <div className="flex flex-col items-center gap-4">
              <div
                className={cn(
                  "flex h-32 w-32 items-center justify-center rounded-full text-4xl font-bold",
                  percentage >= 70
                    ? "bg-primary/10 text-primary"
                    : percentage >= 50
                      ? "bg-accent/10 text-accent-foreground"
                      : "bg-destructive/10 text-destructive"
                )}
              >
                {percentage}%
              </div>
              <p className="text-lg text-muted-foreground">
                Та <span className="font-semibold text-foreground">{questions.length}</span> асуултаас{" "}
                <span className="font-semibold text-foreground">{correctCount}</span>-г зөв хариуллаа
              </p>
            </div>

            {/* Results Review */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-card-foreground">Хариултуудаа Шалгах</h3>
              {questions.map((question, index) => {
                const answer = answers[index]
                const isCorrect = answer?.isCorrect

                return (
                  <Card
                    key={question.id}
                    className={cn(
                      "border-l-4",
                      isCorrect ? "border-l-primary bg-primary/5" : "border-l-destructive bg-destructive/5"
                    )}
                  >
                    <CardContent className="p-4">
                      <div className="mb-2 flex items-start gap-3">
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        ) : (
                          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-card-foreground">
                            {index + 1}. {question.question}
                          </p>
                          <div className="mt-2 space-y-1 text-sm">
                            <p className="text-muted-foreground">
                              Таны хариулт:{" "}
                              <span
                                className={cn("font-medium", isCorrect ? "text-primary" : "text-destructive")}
                              >
                                {question.options[answer?.selectedAnswer ?? 0]}
                              </span>
                            </p>
                            {!isCorrect && (
                              <p className="text-muted-foreground">
                                Зөв хариулт:{" "}
                                <span className="font-medium text-primary">
                                  {question.options[question.correctAnswer]}
                                </span>
                              </p>
                            )}
                          </div>
                          <div className="mt-3 rounded-lg bg-secondary/50 p-3">
                            <p className="text-sm font-medium text-secondary-foreground">Тайлбар:</p>
                            <p className="mt-1 text-sm text-muted-foreground">{question.explanation}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleRestart}
                variant="outline"
                className="flex-1 gap-2 border-border text-foreground hover:bg-secondary bg-transparent"
              >
                <RotateCcw className="h-4 w-4" />
                Дахин Оролдох
              </Button>
              <Button asChild className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/tests">
<Home className="h-4 w-4" />
                Тест Рүү Буцах
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          <span className="text-sm text-muted-foreground">
            Асуулт {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-xl font-medium leading-relaxed text-card-foreground">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === index
            const isCorrectAnswer = index === currentQuestion.correctAnswer
            const showCorrect = showResult && isCorrectAnswer
            const showWrong = showResult && isSelected && !isCorrectAnswer

            return (
              <button
                key={index}
                onClick={() => handleSelectOption(index)}
                disabled={showResult}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border-2 p-4 text-left transition-all",
                  !showResult && !isSelected && "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
                  !showResult && isSelected && "border-primary bg-primary/10",
                  showCorrect && "border-primary bg-primary/10",
                  showWrong && "border-destructive bg-destructive/10",
                  showResult && !showCorrect && !showWrong && "border-border bg-card opacity-50"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium",
                    !showResult && !isSelected && "border-border text-muted-foreground",
                    !showResult && isSelected && "border-primary bg-primary text-primary-foreground",
                    showCorrect && "border-primary bg-primary text-primary-foreground",
                    showWrong && "border-destructive bg-destructive text-destructive-foreground",
                    showResult && !showCorrect && !showWrong && "border-border text-muted-foreground"
                  )}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span
                  className={cn(
                    "flex-1 font-medium",
                    showCorrect && "text-primary",
                    showWrong && "text-destructive",
                    !showCorrect && !showWrong && "text-card-foreground"
                  )}
                >
                  {option}
                </span>
                {showCorrect && <CheckCircle2 className="h-5 w-5 text-primary" />}
                {showWrong && <XCircle className="h-5 w-5 text-destructive" />}
              </button>
            )
          })}

          {/* Explanation */}
          {showResult && (
            <div className="mt-4 rounded-xl bg-secondary/50 p-4">
              <p className="mb-1 text-sm font-semibold text-secondary-foreground">Тайлбар</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-4">
            {!showResult ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Хариулт Илгээх
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {currentIndex < questions.length - 1 ? "Дараагийн Асуулт" : "Үр Дүн Харах"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

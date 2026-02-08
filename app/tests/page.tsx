import { Header } from "@/components/header"
import { TestCard } from "@/components/test-card"
import { Calendar } from "lucide-react"

export default function TestsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-3xl font-bold text-foreground">Тест Сонгох</h1>
          <p className="text-muted-foreground">
            Өмнөх жилүүдийн ЭЕШ математикийн шалгалтууд
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <TestCard
            title="2025 оны ЭЕШ"
            description="2025 оны Элсэлтийн Ерөнхий Шалгалтын математикийн тест"
            questionCount={10}
            href="/tests/2025"
            icon={<Calendar className="h-6 w-6" />}
            badge="Шинэ"
          />
          <TestCard
            title="2024 оны ЭЕШ"
            description="2024 оны Элсэлтийн Ерөнхий Шалгалтын математикийн тест"
            questionCount={10}
            href="/tests/2024"
            icon={<Calendar className="h-6 w-6" />}
          />
          <TestCard
            title="2023 оны ЭЕШ"
            description="2023 оны Элсэлтийн Ерөнхий Шалгалтын математикийн тест"
            questionCount={10}
            href="/tests/2023"
            icon={<Calendar className="h-6 w-6" />}
          />
          <TestCard
            title="2022 оны ЭЕШ"
            description="2022 оны Элсэлтийн Ерөнхий Шалгалтын математикийн тест"
            questionCount={10}
            href="/tests/2022"
            icon={<Calendar className="h-6 w-6" />}
          />
        </div>

        {/* Info Section */}
        <div className="mt-16 rounded-2xl border border-border bg-card p-8">
          <h2 className="mb-6 text-center text-xl font-semibold text-card-foreground">Хэрхэн Ажилладаг вэ?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                1
              </div>
              <h3 className="mb-1 font-medium text-card-foreground">Тест Сонго</h3>
              <p className="text-sm text-muted-foreground">Жилээр тест сонгоорой</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                2
              </div>
              <h3 className="mb-1 font-medium text-card-foreground">Асуултад Хариул</h3>
              <p className="text-sm text-muted-foreground">Өөрийн хурдаар бодоод хариулаарай</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                3
              </div>
              <h3 className="mb-1 font-medium text-card-foreground">Тайлбар Унш</h3>
              <p className="text-sm text-muted-foreground">Асуулт бүрийн дэлгэрэнгүй тайлбар унш</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

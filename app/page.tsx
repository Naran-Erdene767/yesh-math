import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Trophy, Lightbulb, CheckCircle, GraduationCap } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-5xl px-4 py-24 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <GraduationCap className="h-4 w-4" />
            Элсэлтийн Ерөнхий Шалгалт
          </div>
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            ЭЕШ Математикийн
            <span className="text-primary"> Бэлтгэл Тест</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground">
            Монголын Элсэлтийн Ерөнхий Шалгалтын математикийн хэсэгт бэлтгэх интерактив тестүүд.
            Шууд хариу авч, дэлгэрэнгүй тайлбар уншаарай.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/tests">
                Тест Өгөх
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-card-foreground">
            Яагаад ЭЕШ Математик?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <CheckCircle className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">Шууд Хариу</h3>
              <p className="text-muted-foreground">
                Хариултаа шалгаад шууд зөв эсэхийг мэдэх боломжтой.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                <Lightbulb className="h-7 w-7 text-accent-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">Дэлгэрэнгүй Тайлбар</h3>
              <p className="text-muted-foreground">
                Асуулт бүрт алхам алхмаар бодолтын тайлбар өгнө.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <Trophy className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">Үнэлгээ Хар</h3>
              <p className="text-muted-foreground">Өөрийн оноо, алдсан асуултуудаа хар.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Year Tests Section */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold text-foreground">Өмнөх Жилүүдийн Тест</h2>
          <p className="mb-12 text-center text-muted-foreground">
            2022-2025 оны ЭЕШ шалгалтын жишиг тестүүд
          </p>
          <div className="grid gap-4 md:grid-cols-4">
            {[2025, 2024, 2023, 2022].map((year) => (
              <Link
                key={year}
                href={`/tests/${year}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
              >
                <span className="mb-2 text-3xl font-bold text-card-foreground group-hover:text-primary">
                  {year}
                </span>
                <span className="text-sm text-muted-foreground">оны ЭЕШ</span>
                {year === 2025 && (
                  <span className="mt-2 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                    Шинэ
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Preview */}
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold text-card-foreground">Хамрагдах Сэдвүүд</h2>
          <p className="mb-12 text-center text-muted-foreground">
            ЭЕШ-д орох үндсэн сэдвүүдийг бүрэн хамарсан
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-card-foreground">Алгебр</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Тэгшитгэл ба тэнцэтгэл биш
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Квадрат тэгшитгэл
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Зэрэгт ба олон гишүүнт
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Модуль бүхий тэгшитгэл
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-card-foreground">Геометр</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Талбай ба периметр
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Пифагорын теорем
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Өнцөг ба олон өнцөгт
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Эзлэхүүн ба гадаргуу
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-card-foreground">Функц</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Функцийн утга олох
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Парабол ба орой
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Логарифм
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  Тригонометр
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-primary/5 py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">ЭЕШ-д Бэлтгэхэд Бэлэн үү?</h2>
          <p className="mb-8 text-muted-foreground">Одоо тест өгч өөрийн түвшинг шалгаарай.</p>
          <Button
            asChild
            size="lg"
            className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90"
          >
            <Link href="/tests">
              Тест Эхлүүлэх
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-sm text-muted-foreground">
          <p>ЭЕШ Математик - Монгол сурагчдад зориулсан математикийн бэлтгэл платформ.</p>
        </div>
      </footer>
    </div>
  )
}

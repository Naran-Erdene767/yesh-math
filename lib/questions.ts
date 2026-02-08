export interface Question {
  id: number
  topic: "algebra" | "geometry" | "functions"
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface YearTest {
  year: number
  questions: Question[]
}

// 2025 ЭЕШ Questions
const questions2025: Question[] = [
  {
    id: 1,
    topic: "algebra",
    question: "5x - 3 = 2x + 12 тэгшитгэлийг бод.",
    options: ["x = 3", "x = 5", "x = 7", "x = 9"],
    correctAnswer: 1,
    explanation: "5x - 3 = 2x + 12 → 5x - 2x = 12 + 3 → 3x = 15 → x = 5.",
  },
  {
    id: 2,
    topic: "algebra",
    question: "x² - 25 илэрхийллийг үржигдэхүүн болгон задал.",
    options: ["(x - 5)²", "(x + 5)(x - 5)", "(x + 5)²", "(x - 25)(x + 1)"],
    correctAnswer: 1,
    explanation: "x² - 25 = x² - 5² нь квадратуудын ялгавар. a² - b² = (a+b)(a-b) томьёогоор (x+5)(x-5).",
  },
  {
    id: 3,
    topic: "algebra",
    question: "2x² + 5x - 3 = 0 тэгшитгэлийн шийдүүдийн нийлбэр ямар вэ?",
    options: ["-5/2", "5/2", "-3/2", "3/2"],
    correctAnswer: 0,
    explanation: "Виетийн теоремоор x₁ + x₂ = -b/a = -5/2.",
  },
  {
    id: 4,
    topic: "geometry",
    question: "Тойргийн радиус 7 см бол түүний талбай ямар вэ?",
    options: ["14π см²", "49π см²", "21π см²", "28π см²"],
    correctAnswer: 1,
    explanation: "Тойргийн талбай S = πr² = π × 7² = 49π см².",
  },
  {
    id: 5,
    topic: "geometry",
    question: "Гурвалжны талууд 6, 8, 10 бол энэ ямар төрлийн гурвалжин вэ?",
    options: ["Хурц өнцөгт", "Тэгш өнцөгт", "Мохоо өнцөгт", "Тэнцүү талт"],
    correctAnswer: 1,
    explanation: "6² + 8² = 36 + 64 = 100 = 10². Пифагорын теорем биелж байгаа тул тэгш өнцөгт гурвалжин.",
  },
  {
    id: 6,
    topic: "geometry",
    question: "Зургаан өнцөгтийн дотоод өнцгүүдийн нийлбэр хэд вэ?",
    options: ["540°", "720°", "900°", "1080°"],
    correctAnswer: 1,
    explanation: "(n-2) × 180° = (6-2) × 180° = 4 × 180° = 720°.",
  },
  {
    id: 7,
    topic: "functions",
    question: "f(x) = 3x² - 2x + 1 бол f(-1) = ?",
    options: ["2", "4", "6", "8"],
    correctAnswer: 2,
    explanation: "f(-1) = 3(-1)² - 2(-1) + 1 = 3(1) + 2 + 1 = 3 + 2 + 1 = 6.",
  },
  {
    id: 8,
    topic: "functions",
    question: "log₃(81) = ?",
    options: ["2", "3", "4", "5"],
    correctAnswer: 2,
    explanation: "3⁴ = 81 тул log₃(81) = 4.",
  },
  {
    id: 9,
    topic: "functions",
    question: "y = x² + 6x + 5 параболын оройн координат ямар вэ?",
    options: ["(-3, -4)", "(-3, 4)", "(3, -4)", "(3, 4)"],
    correctAnswer: 0,
    explanation: "x = -b/2a = -6/2 = -3. y = (-3)² + 6(-3) + 5 = 9 - 18 + 5 = -4. Орой: (-3, -4).",
  },
  {
    id: 10,
    topic: "algebra",
    question: "√48 илэрхийллийг хялбарчил.",
    options: ["4√3", "6√2", "2√12", "3√4"],
    correctAnswer: 0,
    explanation: "√48 = √(16 × 3) = √16 × √3 = 4√3.",
  },
]

// 2024 ЭЕШ Questions
const questions2024: Question[] = [
  {
    id: 1,
    topic: "algebra",
    question: "3(x + 4) = 2x + 17 тэгшитгэлийг бод.",
    options: ["x = 5", "x = 7", "x = 3", "x = 9"],
    correctAnswer: 0,
    explanation: "3x + 12 = 2x + 17 → 3x - 2x = 17 - 12 → x = 5.",
  },
  {
    id: 2,
    topic: "algebra",
    question: "x² - 9x + 20 = 0 тэгшитгэлийн шийдүүд ямар вэ?",
    options: ["x = 4, x = 5", "x = -4, x = -5", "x = 2, x = 10", "x = -2, x = -10"],
    correctAnswer: 0,
    explanation: "x² - 9x + 20 = (x-4)(x-5) = 0. Шийдүүд: x = 4 ба x = 5.",
  },
  {
    id: 3,
    topic: "algebra",
    question: "(2x³)² илэрхийллийг хялбарчил.",
    options: ["2x⁶", "4x⁵", "4x⁶", "2x⁵"],
    correctAnswer: 2,
    explanation: "(2x³)² = 2² × (x³)² = 4x⁶.",
  },
  {
    id: 4,
    topic: "geometry",
    question: "Диаметр нь 10 см байх тойргийн тойрог ямар вэ?",
    options: ["5π см", "10π см", "25π см", "100π см"],
    correctAnswer: 1,
    explanation: "Тойргийн тойрог C = πd = π × 10 = 10π см.",
  },
  {
    id: 5,
    topic: "geometry",
    question: "Тэгш өнцөгт гурвалжны катетүүд 9 ба 12. Гипотенуз ямар вэ?",
    options: ["13", "15", "17", "21"],
    correctAnswer: 1,
    explanation: "c² = 9² + 12² = 81 + 144 = 225. c = √225 = 15.",
  },
  {
    id: 6,
    topic: "geometry",
    question: "Параллелограммын талбай ямар томьёогоор олдох вэ?",
    options: ["S = a × b", "S = a × h", "S = (a + b) / 2", "S = πr²"],
    correctAnswer: 1,
    explanation: "Параллелограммын талбай S = суурь × өндөр = a × h.",
  },
  {
    id: 7,
    topic: "functions",
    question: "f(x) = 2x + 5 функцийн урвуу функц f⁻¹(x) = ?",
    options: ["(x - 5)/2", "(x + 5)/2", "2x - 5", "(5 - x)/2"],
    correctAnswer: 0,
    explanation: "y = 2x + 5 → y - 5 = 2x → x = (y-5)/2. Тэгэхээр f⁻¹(x) = (x-5)/2.",
  },
  {
    id: 8,
    topic: "functions",
    question: "cos(60°) = ?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    correctAnswer: 0,
    explanation: "cos(60°) = 1/2 бол тригонометрийн үндсэн утга.",
  },
  {
    id: 9,
    topic: "functions",
    question: "y = 3ˣ функцийн x = 2 дахь утга ямар вэ?",
    options: ["6", "8", "9", "12"],
    correctAnswer: 2,
    explanation: "y = 3² = 9.",
  },
  {
    id: 10,
    topic: "algebra",
    question: "|3x - 6| = 12 тэгшитгэлийн шийдүүд ямар вэ?",
    options: ["x = 6, x = -2", "x = 6, x = 2", "x = -6, x = 2", "x = -6, x = -2"],
    correctAnswer: 0,
    explanation: "3x - 6 = 12 → x = 6. 3x - 6 = -12 → x = -2. Шийдүүд: x = 6, x = -2.",
  },
]

// 2023 ЭЕШ Questions
const questions2023: Question[] = [
  {
    id: 1,
    topic: "algebra",
    question: "4x + 8 = 2(x + 7) тэгшитгэлийг бод.",
    options: ["x = 3", "x = 4", "x = 5", "x = 6"],
    correctAnswer: 0,
    explanation: "4x + 8 = 2x + 14 → 4x - 2x = 14 - 8 → 2x = 6 → x = 3.",
  },
  {
    id: 2,
    topic: "algebra",
    question: "x² + 7x + 12 илэрхийллийг үржигдэхүүн болгон задал.",
    options: ["(x + 3)(x + 4)", "(x + 2)(x + 6)", "(x + 1)(x + 12)", "(x - 3)(x - 4)"],
    correctAnswer: 0,
    explanation: "3 + 4 = 7 (дунд гишүүний коэффициент) ба 3 × 4 = 12. Тэгэхээр (x+3)(x+4).",
  },
  {
    id: 3,
    topic: "algebra",
    question: "a = 3, b = -2 бол 2a² - 3b = ?",
    options: ["12", "18", "24", "30"],
    correctAnswer: 2,
    explanation: "2(3)² - 3(-2) = 2(9) + 6 = 18 + 6 = 24.",
  },
  {
    id: 4,
    topic: "geometry",
    question: "Тэгш өнцөгтийн урт 12 см, өргөн 5 см бол талбай нь ямар вэ?",
    options: ["34 см²", "60 см²", "17 см²", "120 см²"],
    correctAnswer: 1,
    explanation: "S = урт × өргөн = 12 × 5 = 60 см².",
  },
  {
    id: 5,
    topic: "geometry",
    question: "Трапецын параллель талууд 6 см ба 10 см, өндөр 4 см бол талбай нь ямар вэ?",
    options: ["24 см²", "32 см²", "40 см²", "64 см²"],
    correctAnswer: 1,
    explanation: "S = (a + b) × h / 2 = (6 + 10) × 4 / 2 = 16 × 4 / 2 = 32 см².",
  },
  {
    id: 6,
    topic: "geometry",
    question: "Бөмбөрцгийн радиус 3 см бол эзлэхүүн нь ямар вэ?",
    options: ["36π см³", "27π см³", "18π см³", "12π см³"],
    correctAnswer: 0,
    explanation: "V = 4/3 × π × r³ = 4/3 × π × 27 = 36π см³.",
  },
  {
    id: 7,
    topic: "functions",
    question: "f(x) = x² - 4x + 3 функцийн хамгийн бага утга ямар вэ?",
    options: ["-1", "0", "1", "3"],
    correctAnswer: 0,
    explanation: "Орой x = 4/2 = 2. f(2) = 4 - 8 + 3 = -1. Хамгийн бага утга: -1.",
  },
  {
    id: 8,
    topic: "functions",
    question: "sin(45°) = ?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    correctAnswer: 1,
    explanation: "sin(45°) = √2/2 бол тригонометрийн үндсэн утга.",
  },
  {
    id: 9,
    topic: "functions",
    question: "log₁₀(1000) = ?",
    options: ["2", "3", "4", "10"],
    correctAnswer: 1,
    explanation: "10³ = 1000 тул log₁₀(1000) = 3.",
  },
  {
    id: 10,
    topic: "algebra",
    question: "Арифметик прогрессын эхний гишүүн 2, ялгавар 3 бол 10-р гишүүн ямар вэ?",
    options: ["27", "29", "31", "32"],
    correctAnswer: 1,
    explanation: "aₙ = a₁ + (n-1)d = 2 + (10-1)×3 = 2 + 27 = 29.",
  },
]

// 2022 ЭЕШ Questions
const questions2022: Question[] = [
  {
    id: 1,
    topic: "algebra",
    question: "2(3x - 4) = 4x + 6 тэгшитгэлийг бод.",
    options: ["x = 5", "x = 7", "x = 9", "x = 11"],
    correctAnswer: 1,
    explanation: "6x - 8 = 4x + 6 → 6x - 4x = 6 + 8 → 2x = 14 → x = 7.",
  },
  {
    id: 2,
    topic: "algebra",
    question: "x² - 5x - 14 = 0 тэгшитгэлийн шийдүүдийн үржвэр ямар вэ?",
    options: ["-14", "14", "-5", "5"],
    correctAnswer: 0,
    explanation: "Виетийн теоремоор x₁ × x₂ = c/a = -14/1 = -14.",
  },
  {
    id: 3,
    topic: "algebra",
    question: "3⁴ × 3² / 3³ = ?",
    options: ["3²", "3³", "3⁴", "3⁵"],
    correctAnswer: 1,
    explanation: "3⁴⁺² / 3³ = 3⁶ / 3³ = 3⁶⁻³ = 3³.",
  },
  {
    id: 4,
    topic: "geometry",
    question: "Тэнцүү талт гурвалжны тал 8 см бол талбай нь ямар вэ?",
    options: ["16√3 см²", "32√3 см²", "8√3 см²", "64√3 см²"],
    correctAnswer: 0,
    explanation: "S = (√3/4) × a² = (√3/4) × 64 = 16√3 см².",
  },
  {
    id: 5,
    topic: "geometry",
    question: "Цилиндрийн радиус 4 см, өндөр 5 см бол эзлэхүүн нь ямар вэ?",
    options: ["40π см³", "60π см³", "80π см³", "100π см³"],
    correctAnswer: 2,
    explanation: "V = πr²h = π × 16 × 5 = 80π см³.",
  },
  {
    id: 6,
    topic: "geometry",
    question: "Конусын радиус 3 см, өндөр 4 см бол эзлэхүүн нь ямар вэ?",
    options: ["12π см³", "36π см³", "9π см³", "27π см³"],
    correctAnswer: 0,
    explanation: "V = (1/3)πr²h = (1/3) × π × 9 × 4 = 12π см³.",
  },
  {
    id: 7,
    topic: "functions",
    question: "f(x) = |x - 3| + 2 функцийн хамгийн бага утга ямар вэ?",
    options: ["0", "2", "3", "5"],
    correctAnswer: 1,
    explanation: "|x - 3| ≥ 0 тул хамгийн бага утга x = 3 үед 0 + 2 = 2.",
  },
  {
    id: 8,
    topic: "functions",
    question: "tan(45°) = ?",
    options: ["0", "1", "√3", "тодорхойгүй"],
    correctAnswer: 1,
    explanation: "tan(45°) = sin(45°)/cos(45°) = (√2/2)/(√2/2) = 1.",
  },
  {
    id: 9,
    topic: "functions",
    question: "f(x) = 2ˣ ба g(x) = log₂(x) функцүүд хоорондоо ямар хамааралтай вэ?",
    options: ["Ижил функц", "Урвуу функц", "Хамааралгүй", "Тэгш функц"],
    correctAnswer: 1,
    explanation: "Экспоненциал ба логарифм функцүүд нь хоорондоо урвуу функцүүд юм.",
  },
  {
    id: 10,
    topic: "algebra",
    question: "Геометр прогрессын эхний гишүүн 2, хуваарь 3 бол 4-р гишүүн ямар вэ?",
    options: ["18", "27", "54", "81"],
    correctAnswer: 2,
    explanation: "bₙ = b₁ × qⁿ⁻¹ = 2 × 3³ = 2 × 27 = 54.",
  },
]

export const yearTests: YearTest[] = [
  { year: 2025, questions: questions2025 },
  { year: 2024, questions: questions2024 },
  { year: 2023, questions: questions2023 },
  { year: 2022, questions: questions2022 },
]

export function getQuestionsByYear(year: number): Question[] {
  const yearTest = yearTests.find((t) => t.year === year)
  return yearTest ? yearTest.questions : []
}

export function getQuestionsByTopic(topic: "algebra" | "geometry" | "functions" | "mixed"): Question[] {
  const allQuestions = yearTests.flatMap((t) => t.questions)
  if (topic === "mixed") {
    return [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 12)
  }
  return allQuestions.filter((q) => q.topic === topic).slice(0, 10)
}

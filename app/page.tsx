"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Download,
  FileText,
  Github,
  Gauge,
  Layers3,
  Linkedin,
  Mail,
  MessageCircle,
  MessagesSquare,
  Network,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const publicAsset = (path: `/${string}`) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const navItems = [
  { label: "Обо мне", href: "#about" },
  { label: "Навыки", href: "#skills" },
  { label: "Кейсы", href: "#cases" },
  { label: "Процесс", href: "#process" },
  { label: "Контакты", href: "#contact" },
];

const heroStats = [
  { value: "80%", label: "меньше ручной обработки" },
  { value: "24/7", label: "AI-ассистенты в работе" },
  { value: "MVP", label: "проверка гипотезы быстро" },
];

const aboutSkills = [
  "Python",
  "Django",
  "Django REST Framework",
  "SQL",
  "API Integration",
  "LLM",
  "Automation",
  "AI Agents",
  "RAG",
  "Prompt Engineering",
];

const focusAreas = [
  {
    title: "Разбор процесса",
    text: "Нахожу повторяемые операции, узкие места, источники данных и точки контроля.",
    icon: Search,
  },
  {
    title: "AI-архитектура",
    text: "Собираю ассистентов, RAG, промпты, инструменты и цепочки принятия решений.",
    icon: BrainCircuit,
  },
  {
    title: "Интеграция",
    text: "Подключаю API, CRM, базы данных, ботов, очереди и внутренние сервисы.",
    icon: Network,
  },
  {
    title: "Оценка эффекта",
    text: "Фиксирую метрики: время обработки, качество ответов, экономию часов и SLA.",
    icon: Gauge,
  },
];

const skillGroups = [
  {
    title: "AI",
    icon: Sparkles,
    description: "LLM-сценарии, ассистенты, поиск по знаниям и устойчивые промпты.",
    skills: ["OpenAI", "Claude", "Gemini", "LangChain", "RAG", "Prompt Engineering"],
  },
  {
    title: "Backend",
    icon: Database,
    description: "API, админки, базы данных, очереди задач и сервисная логика для production.",
    skills: [
      "Python",
      "Django",
      "DRF",
      "FastAPI",
      "Django ORM",
      "PostgreSQL",
      "Redis",
      "Celery",
    ],
  },
  {
    title: "Automation",
    icon: Workflow,
    description: "Интеграции между SaaS-инструментами, CRM, ботами и операционкой.",
    skills: ["n8n", "Make", "Zapier", "Telegram Bots", "CRM integrations"],
  },
];

const cases = [
  {
    title: "AI-ассистент для обработки документов",
    icon: FileText,
    problem: "Ручная обработка счетов и договоров.",
    solution: "LLM + OCR + FastAPI.",
    result: "Сокращение времени обработки на 80%.",
    metric: "80%",
  },
  {
    title: "Поиск по базе знаний",
    icon: Search,
    problem: "Сотрудники долго ищут информацию.",
    solution: "RAG + Vector Database.",
    result: "Ответы за секунды.",
    metric: "<5 сек",
  },
  {
    title: "Автоматическая генерация отчетов",
    icon: BarChart3,
    problem: "Ручные еженедельные отчеты.",
    solution: "Python + LLM + BI.",
    result: "Экономия нескольких часов в неделю.",
    metric: "часы",
  },
];

const processSteps = [
  {
    title: "Анализ процесса",
    text: "Карта текущего workflow, роли, документы, интеграции и ручные операции.",
  },
  {
    title: "Поиск точек автоматизации",
    text: "Оценка задач по эффекту, риску, сложности и доступности данных.",
  },
  {
    title: "Создание MVP",
    text: "Быстрый прототип AI-сценария с измеримым результатом.",
  },
  {
    title: "Интеграция",
    text: "API, базы, CRM, Telegram, внутренние панели и фоновые задачи.",
  },
  {
    title: "Оценка эффекта",
    text: "Метрики качества, времени, экономии и план следующей итерации.",
  },
];

const resumeExamples = [
  {
    title: "Внутренние AI-ассистенты",
    text: "Чат-боты и мини-инструменты для команд: ответы по регламентам, генерация шаблонов, помощь с документами и быстрые справки.",
    stack: "OpenAI / Claude, Telegram Bots, Django, DRF",
    icon: Bot,
  },
  {
    title: "Обработка документов",
    text: "Пайплайн для счетов, договоров и накладных: OCR, извлечение полей, проверка условий, передача данных во внутренние системы.",
    stack: "LLM, OCR, Django Admin, Celery, PostgreSQL",
    icon: FileText,
  },
  {
    title: "Поиск по базе знаний",
    text: "RAG-поиск по внутренним документам, инструкциям и FAQ с быстрыми ответами и ссылками на источник.",
    stack: "RAG, Vector DB, LangChain, Django API",
    icon: Search,
  },
  {
    title: "Отчеты и дайджесты",
    text: "Автоматические еженедельные отчеты, аналитические сводки и регулярные уведомления для команд и руководителей.",
    stack: "Python, SQL, BI, Celery, Telegram",
    icon: BarChart3,
  },
];

const stack = [
  { name: "OpenAI", meta: "LLM API", icon: Sparkles },
  { name: "Claude", meta: "Reasoning", icon: BrainCircuit },
  { name: "LangChain", meta: "AI orchestration", icon: Network },
  { name: "Django", meta: "Internal tools", icon: Code2 },
  { name: "DRF", meta: "REST API", icon: Network },
  { name: "Django ORM", meta: "Data models", icon: Database },
  { name: "FastAPI", meta: "Backend API", icon: Code2 },
  { name: "PostgreSQL", meta: "Relational data", icon: Database },
  { name: "Redis", meta: "Cache & queues", icon: Zap },
  { name: "Celery", meta: "Background jobs", icon: Cpu },
  { name: "Django Admin", meta: "Operations UI", icon: Layers3 },
  { name: "n8n", meta: "Automation", icon: Workflow },
  { name: "Telegram Bots", meta: "Interfaces", icon: Send },
  { name: "Vector DB", meta: "RAG retrieval", icon: Layers3 },
  { name: "BI", meta: "Reporting", icon: BarChart3 },
  { name: "CRM API", meta: "Integrations", icon: MessagesSquare },
];

const contacts = [
  {
    label: "Telegram",
    href: "https://t.me/l1ket",
    icon: MessageCircle,
  },
  {
    label: "GitHub",
    href: "https://github.com/l1ket",
    icon: Github,
  },
  {
    label: "Email",
    href: "mailto:danilizmestev124@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/данил-изместьев-b61020412",
    icon: Linkedin,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Badge variant="accent" className="mb-4">
        {eyebrow}
      </Badge>
      <h2 className="text-balance text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function GradientBorder({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-[linear-gradient(135deg,hsl(166_67%_52%/.45),hsl(214_95%_60%/.26),hsl(266_85%_66%/.36))] p-px">
      <div className="rounded-lg bg-background/92 backdrop-blur-xl">{children}</div>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.01 : 0.48 },
    },
  };
  const containerVariants: Variants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reduceMotion ? 0 : 0.07 },
    },
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-background px-4 py-2 text-sm font-medium text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Перейти к содержимому
      </a>

      <header className="fixed inset-x-0 top-3 z-50">
        <div className="container">
          <nav
            className="flex h-14 items-center justify-between gap-3 rounded-lg border bg-background/76 px-3 shadow-soft backdrop-blur-xl"
            aria-label="Основная навигация"
          >
            <Link href="#" className="flex min-w-0 items-center gap-2 font-semibold tracking-normal">
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
                <Bot className="size-4" aria-hidden="true" />
              </span>
              <span className="truncate">AI Automation</span>
            </Link>

            <div className="hidden items-center gap-1 rounded-md bg-muted/70 p-1 md:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <Button className="hidden sm:inline-flex" variant="outline" size="sm" asChild>
                <Link href="#contact">
                  Обсудить
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="relative isolate overflow-hidden border-b pt-28">
          <Image
            src={publicAsset("/images/ai-automation-hero.png")}
            alt=""
            fill
            priority
            sizes="100vw"
            aria-hidden="true"
            className="object-cover object-center opacity-60 dark:opacity-48"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(20,184,166,.22),transparent_28%),radial-gradient(circle_at_58%_65%,rgba(96,165,250,.16),transparent_24%),linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/.95)_36%,hsl(var(--background)/.62)_70%,hsl(var(--background)/.42)_100%)]" />
          <div className="absolute inset-0 bg-grid-soft opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_86%)]" />

          <div className="container relative z-10 grid min-h-[78svh] gap-12 pb-16 sm:pb-20 lg:grid-cols-[1.03fr_0.97fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.65 }}
              className="max-w-3xl"
            >
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <Badge variant="accent">AI Automation / RAG / Agents</Badge>
                <Badge variant="outline" className="bg-background/64">
                  Open to automation projects
                </Badge>
              </div>
              <h1 className="text-balance text-4xl font-semibold tracking-normal text-foreground sm:text-6xl lg:text-7xl">
                AI Automation Specialist | AI Generalist
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Автоматизирую бизнес-процессы с помощью ИИ, создаю AI-ассистентов,
                RAG-системы, интеграции и внутренние инструменты.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="#cases">
                    Посмотреть проекты
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="bg-background/72" asChild>
                  <a href={publicAsset("/Python-разработчик.doc")} download>
                    Скачать резюме
                    <Download aria-hidden="true" />
                  </a>
                </Button>
              </div>

              <motion.div
                className="mt-10 grid gap-3 sm:grid-cols-3"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                {heroStats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={itemVariants}
                    className="rounded-lg border bg-background/72 p-4 shadow-soft backdrop-blur"
                  >
                    <div className="text-2xl font-semibold">{stat.value}</div>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.7 }}
              className="relative hidden lg:block"
              aria-hidden="true"
            >
              <GradientBorder>
                <div className="p-5">
                  <div className="flex items-center justify-between border-b pb-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Automation map</p>
                      <h2 className="mt-1 text-xl font-semibold">Document-to-action pipeline</h2>
                    </div>
                    <span className="flex items-center gap-2 rounded-md border bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                      <span className="size-2 rounded-full bg-emerald-500" />
                      Live
                    </span>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {[
                      ["OCR intake", "docs, invoices, contracts", FileText],
                      ["LLM reasoning", "classification, extraction, checks", BrainCircuit],
                      ["API actions", "CRM, database, notifications", Network],
                    ].map(([title, text, Icon], index) => (
                      <div
                        key={title as string}
                        className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 rounded-lg border bg-card/80 p-3"
                      >
                        <span className="grid size-10 place-items-center rounded-md bg-secondary text-secondary-foreground">
                          <Icon className="size-5" />
                        </span>
                        <span>
                          <span className="block font-medium">{title as string}</span>
                          <span className="text-sm text-muted-foreground">{text as string}</span>
                        </span>
                        <span className="text-sm font-medium text-muted-foreground">
                          0{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-lg border bg-primary p-4 text-primary-foreground">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <ShieldCheck className="size-4" />
                      Production-ready loop
                    </div>
                    <p className="mt-2 text-sm leading-6 text-primary-foreground/76">
                      Логи, валидация, retries, human-in-the-loop и понятная метрика эффекта.
                    </p>
                  </div>
                </div>
              </GradientBorder>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-muted-foreground sm:block">
            <ArrowDown className="size-5" aria-hidden="true" />
          </div>
        </section>

        <section id="about" className="py-20 sm:py-24">
          <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
            >
              <SectionHeading
                eyebrow="Обо мне"
                title="Собираю AI-инструменты там, где бизнес теряет время на повторениях."
                description="Работаю на стыке backend, автоматизации и LLM: от анализа процесса до MVP, интеграции и оценки эффекта. Умею связывать данные, API, промпты и интерфейсы в одну рабочую систему."
              />

              <div className="mt-8 flex flex-wrap gap-2">
                {aboutSkills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid gap-3 sm:grid-cols-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              {focusAreas.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={itemVariants}
                    className="rounded-lg border bg-card p-5 shadow-soft"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-md bg-accent text-accent-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <CheckCircle2 className="size-5 text-emerald-500" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section id="skills" className="border-y bg-muted/36 py-20 sm:py-24">
          <div className="container">
            <SectionHeading
              eyebrow="Ключевые навыки"
              title="AI, backend и automation без разрыва между прототипом и внедрением."
              description="Фокус на инструментах, которые дают быстрый результат и не ломаются при реальной эксплуатации."
              align="center"
            />

            <motion.div
              className="mt-12 grid gap-4 md:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <motion.div key={group.title} variants={itemVariants}>
                    <Card className="h-full overflow-hidden bg-background/82 backdrop-blur">
                      <div className="h-1 bg-[linear-gradient(90deg,hsl(166_67%_52%),hsl(214_95%_60%),hsl(266_85%_66%))]" />
                      <CardHeader>
                        <div className="mb-5 grid size-11 place-items-center rounded-md bg-primary text-primary-foreground">
                          <Icon className="size-5" aria-hidden="true" />
                        </div>
                        <CardTitle>{group.title}</CardTitle>
                        <CardDescription>{group.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section id="cases" className="py-20 sm:py-24">
          <div className="container">
            <SectionHeading
              eyebrow="Кейсы"
              title="Прикладные AI-решения для документов, знаний и отчетности."
              description="Структура простая: проблема, техническое решение и измеримый результат."
            />

            <motion.div
              className="mt-12 grid gap-4 lg:grid-cols-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              {cases.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    variants={itemVariants}
                    className="group flex min-h-[29rem] flex-col rounded-lg border bg-card shadow-soft transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-start justify-between gap-4 border-b p-5">
                      <div className="grid size-11 place-items-center rounded-md bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-medium text-muted-foreground">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-xl font-semibold leading-7">{item.title}</h3>
                      <dl className="mt-6 space-y-5 text-sm">
                        <div>
                          <dt className="font-medium text-foreground">Проблема</dt>
                          <dd className="mt-1 leading-6 text-muted-foreground">{item.problem}</dd>
                        </div>
                        <div>
                          <dt className="font-medium text-foreground">Решение</dt>
                          <dd className="mt-1 leading-6 text-muted-foreground">{item.solution}</dd>
                        </div>
                      </dl>
                      <div className="mt-auto pt-7">
                        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
                          <div className="text-2xl font-semibold text-emerald-700 dark:text-emerald-300">
                            {item.metric}
                          </div>
                          <p className="mt-1 text-sm leading-6 text-emerald-800 dark:text-emerald-200">
                            {item.result}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section
          id="process"
          className="border-y border-zinc-800 bg-zinc-950 py-20 text-zinc-50 sm:py-24"
        >
          <div className="container">
            <SectionHeading
              eyebrow="Процесс работы"
              title="Короткий цикл: понять процесс, собрать MVP, встроить и измерить."
              description="Так снижается риск: каждая итерация показывает, где AI действительно экономит время, а где лучше оставить контроль человеку."
              align="center"
              className="[&_h2]:text-zinc-50 [&_p]:text-zinc-300"
            />

            <motion.ol
              className="mt-14 grid gap-4 lg:grid-cols-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              {processSteps.map((step, index) => (
                <motion.li
                  key={step.title}
                  variants={itemVariants}
                  className="relative rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-[0_18px_55px_-38px_rgb(0_0_0/.8)] backdrop-blur"
                >
                  {index < processSteps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-10 top-full h-4 w-px bg-white/20 lg:left-auto lg:right-[-1rem] lg:top-8 lg:h-px lg:w-4"
                    />
                  ) : null}
                  <span className="grid size-9 place-items-center rounded-md bg-zinc-50 text-zinc-950">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 font-semibold leading-6">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">
                    {step.text}
                  </p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </section>

        <section id="role-fit" className="border-b bg-muted/36 py-20 sm:py-24">
          <div className="container">
            <SectionHeading
              eyebrow="Под задачи вакансии"
              title="Примеры опыта, которые можно вынести в резюме и обсудить на интервью."
              description="Формулировки заточены под роль, где нужно внедрять ИИ во внутренние бизнес-процессы, делать ботов, RAG, обработку документов, отчеты и интеграции через API."
            />

            <motion.div
              className="mt-12 grid gap-4 md:grid-cols-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              {resumeExamples.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    variants={itemVariants}
                    className="rounded-lg border bg-background p-5 shadow-soft"
                  >
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <span className="grid size-11 place-items-center rounded-md bg-primary text-primary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <Badge variant="outline" className="bg-background">
                        resume-ready
                      </Badge>
                    </div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
                    <p className="mt-5 rounded-md border bg-muted/60 px-3 py-2 text-sm font-medium text-foreground">
                      {item.stack}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section id="stack" className="py-20 sm:py-24">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
              <SectionHeading
                eyebrow="Технологический стек"
                title="Инструменты для прототипов, интеграций и стабильной эксплуатации."
                description="Стек подобран под задачи AI automation: быстрый backend, надежные очереди, векторный поиск, боты и BI-отчетность."
              />

              <motion.div
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
              >
                {stack.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.name}
                      variants={itemVariants}
                      className="group rounded-lg border bg-card p-4 shadow-soft transition-colors hover:border-primary/40"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-md bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-semibold">{item.name}</span>
                          <span className="text-sm text-muted-foreground">{item.meta}</span>
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t bg-muted/36 py-20 sm:py-24">
          <div className="container">
            <GradientBorder>
              <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:p-10">
                <SectionHeading
                  eyebrow="Контакты"
                  title="Готов обсудить процесс, который стоит автоматизировать."
                  description="Лучший старт - коротко описать повторяющуюся задачу, источники данных и желаемый результат."
                />

                <motion.div
                  className="grid gap-3 sm:grid-cols-2"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={containerVariants}
                >
                  {contacts.map((contact) => {
                    const Icon = contact.icon;
                    const isMail = contact.href.startsWith("mailto:");
                    return (
                      <motion.a
                        key={contact.label}
                        href={contact.href}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noreferrer"}
                        variants={itemVariants}
                        className="group flex min-h-20 items-center justify-between gap-4 rounded-lg border bg-background/76 p-4 shadow-soft transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label={`Открыть ${contact.label}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="grid size-10 place-items-center rounded-md bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span className="font-medium">{contact.label}</span>
                        </span>
                        <ArrowRight
                          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </motion.a>
                    );
                  })}
                </motion.div>
              </div>
            </GradientBorder>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AI Automation Specialist.</p>
          <p>LLM, automation, backend, integrations.</p>
        </div>
      </footer>
    </>
  );
}

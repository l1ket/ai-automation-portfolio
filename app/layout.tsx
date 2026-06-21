import type { Metadata, Viewport } from "next";

import { ThemeProvider } from "@/components/theme-provider";

import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ai-automation-specialist.dev";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Automation Specialist | AI Generalist",
    template: "%s | AI Automation Specialist",
  },
  description:
    "Портфолио AI Automation Specialist: AI-ассистенты, RAG-системы, интеграции, внутренние инструменты и автоматизация бизнес-процессов.",
  keywords: [
    "AI Automation Specialist",
    "AI Generalist",
    "RAG",
    "LLM",
    "AI Agents",
    "FastAPI",
    "n8n",
    "Prompt Engineering",
    "автоматизация бизнес-процессов",
  ],
  authors: [{ name: "AI Automation Specialist" }],
  creator: "AI Automation Specialist",
  icons: {
    icon: [{ url: `${basePath}/favicon.ico`, type: "image/svg+xml" }],
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AI Automation Specialist | AI Generalist",
    description:
      "Автоматизация бизнес-процессов с помощью ИИ, AI-ассистентов, RAG-систем и интеграций.",
    url: "/",
    siteName: "AI Automation Specialist Portfolio",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/ai-automation-hero.png",
        width: 1536,
        height: 864,
        alt: "AI automation workspace visual",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Specialist | AI Generalist",
    description:
      "AI-ассистенты, RAG-системы, интеграции и внутренние инструменты для бизнеса.",
    images: ["/images/ai-automation-hero.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

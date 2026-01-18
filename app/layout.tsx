import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { QueryProvider } from "@/components/providers/QueryProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Controle Financeiro",
  description: "Gerenciamento inteligente das suas finanças",
};

import Link from "next/link";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <QueryProvider>
            <div className="flex min-h-screen flex-col">
              <header className="sticky top-0 z-50 w-full border-b bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors">
                <div className="flex h-16 items-center px-4 md:px-6 container mx-auto">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                       <span className="text-white font-bold text-lg">F</span>
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
                      FinanceiroApp
                    </span>
                  </Link>
                  <nav className="ml-auto flex items-center gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" href="/">
                      Dashboard
                    </Link>
                    <Link className="text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" href="/spreadsheet">
                      Planilha
                    </Link>
                    <Link className="text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" href="/analytics">
                      Analytics
                    </Link>
                    <Link className="text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" href="/transactions">
                      Transações
                    </Link>
                    <Link className="text-sm font-medium hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors" href="/audit">
                      Auditoria
                    </Link>
                    <div className="pl-4 border-l border-slate-200 dark:border-slate-800">
                        <ThemeToggle />
                    </div>
                  </nav>
                </div>
              </header>
              <main className="flex-1 bg-slate-50 dark:bg-slate-950 transition-colors">
                {children}
              </main>
            </div>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

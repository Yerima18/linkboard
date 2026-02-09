import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/components/providers/auth-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkBoard — Your visual bookmark manager",
  description: "Save, organize, and discover your links beautifully. A visual bookmark manager with drag-and-drop collections.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-sand-50 dark:bg-ink-950 text-ink-900 dark:text-ink-100">
        <AuthProvider>
          <ThemeProvider>
            {children}
            <Toaster position="bottom-right" toastOptions={{ className: "!bg-white dark:!bg-ink-800 !text-ink-900 dark:!text-ink-100 !border !border-ink-200 dark:!border-ink-700 !shadow-md !text-sm !font-body", duration: 3000 }} />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

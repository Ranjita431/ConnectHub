import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ConnectHubCursor } from "@/components/layout/connecthub-cursor"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "ConnectHub",
    template: "%s | ConnectHub",
  },
  description:
    "ConnectHub is a place to connect with people, discover communities, and explore shared interests.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            {children}
            <Toaster position="top-right" />
            <ConnectHubCursor />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

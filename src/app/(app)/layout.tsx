import { Suspense } from "react"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { AppHeader } from "@/components/layout/app-header"
import { MobileNavigation } from "@/components/layout/mobile-navigation"
import { DemoPlatformProvider } from "@/lib/demo-platform-state"

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <DemoPlatformProvider>
      <div className="bg-hub-canvas text-hub-body relative isolate min-h-screen">
        <div className="relative z-10 flex min-h-screen">
          <Suspense
            fallback={<div className="hidden w-64 shrink-0 lg:block" />}
          >
            <AppSidebar />
          </Suspense>

          <div className="flex min-w-0 flex-1 flex-col">
            <AppHeader />

            <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-8 lg:pb-8">
              {children}
            </main>
          </div>

          <Suspense fallback={null}>
            <MobileNavigation />
          </Suspense>
        </div>

        {/* Visible pastel gradient along the bottom of dashboard screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-24"
          style={{
            background:
              "linear-gradient(90deg, rgba(153, 239, 222, 0.75) 0%, rgba(190, 224, 255, 0.72) 50%, rgba(195, 160, 255, 0.78) 100%)",
            maskImage:
              "linear-gradient(to top, black 0%, rgba(0,0,0,0.8) 35%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, black 0%, rgba(0,0,0,0.8) 35%, transparent 100%)",
          }}
        />
      </div>
    </DemoPlatformProvider>
  )
}

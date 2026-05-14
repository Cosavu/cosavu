import { DocsSidebar } from "@/components/docs-sidebar"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full bg-background">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-16 pt-24 pb-20 lg:pb-32">
          <DocsSidebar />
          <main className="min-w-0 max-w-3xl">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

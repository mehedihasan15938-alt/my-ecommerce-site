
import { AdminSidebar } from '@/components/layout/AdminSidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <AdminSidebar />
      <main className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14 flex-1">
        {children}
      </main>
    </div>
  )
}

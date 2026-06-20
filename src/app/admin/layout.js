import AdminSidebar from '@/components/layout/AdminSidebar'

export const metadata = {
  title: 'Admin Dashboard | Aarshadhaatu',
}

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <AdminSidebar />
      <main className="lg:pl-64 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-10">
          {children}
        </div>
      </main>
    </div>
  )
}
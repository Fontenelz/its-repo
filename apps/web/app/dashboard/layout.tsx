import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Monitor, 
  Eye, 
  Settings, 
  Menu as MenuIcon,
  LogOut
} from 'lucide-react'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="bg-white w-16 flex flex-col items-center py-4 space-y-4">
        <button className="p-2 hover:bg-gray-700 rounded transition-colors">
          <MenuIcon className="w-6 h-6 text-black" />
        </button>
        <div className="flex flex-col items-center space-y-4 flex-1">
          <Link href="/dashboard/telas" className="p-2 hover:bg-gray-700 rounded">
            <Monitor className="w-6 h-6 text-black" />
          </Link>
          <Link href="/dashboard/telas" className="p-2 hover:bg-gray-700 rounded">
            <Eye className="w-6 h-6 text-black" />
          </Link>
          <Link href="/dashboard/configuracoes" className="p-2 hover:bg-gray-700 rounded">
            <Settings className="w-6 h-6 text-black" />
          </Link>
        </div>

        <div className="flex flex-col items-center space-y-4">
          <form action="/api/auth/signout" method="GET">
            <Button type="submit" variant="destructive" size="sm" className="bg-red-500 hover:bg-red-600 text-white">
              <LogOut className="w-6 h-6" />
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-purple-600 text-white px-6 py-3 flex items-center justify-between border-b border-purple-700">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold">ITS</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-sm font-semibold">
                {session.user?.name?.charAt(0).toUpperCase() || session.user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="text-sm font-medium">{session.user?.name || session.user?.email}</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          <div className="">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t px-6 py-4 flex justify-between items-center text-sm text-gray-600">
          <div>
            Copyright © {new Date().getFullYear()} Grupo Mirante. Todos os direitos reservados.
          </div>
          <div>
            ITS - Interactive TouchScreen
          </div>
        </footer>
      </div>
    </div>
  )
}

// frontend/src/components/layout.tsx
import Link from 'next/link';
import { Home, Package, BarChart2, Settings, LogOut } from 'lucide-react'; // For icons

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 text-2xl font-bold text-indigo-600 border-b">
          InfoTracker
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-200">
            <Home className="w-5 h-5 mr-3" />
            Dashboard
          </Link>
          <Link href="/suppliers" className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-200">
            <Package className="w-5 h-5 mr-3" />
            Suppliers
          </Link>
          {/* This is a placeholder for a future feature, showing what's missing */}
          <Link href="#" className="flex items-center px-4 py-2 text-gray-400 rounded-lg cursor-not-allowed">
            <BarChart2 className="w-5 h-5 mr-3" />
            Analytics
          </Link>
        </nav>
        <div className="p-4 border-t">
           <Link href="#" className="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-200">
            <Settings className="w-5 h-5 mr-3" />
            Settings
          </Link>
          <button onClick={() => { localStorage.removeItem('accessToken'); window.location.href = '/'; }} className="w-full flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-200 mt-2">
            <LogOut className="w-5 h-5 mr-3" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}9
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
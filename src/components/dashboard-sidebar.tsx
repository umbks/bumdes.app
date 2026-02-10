'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Wallet,
  BarChart3,
  Users,
  Settings,
  LogOut,
  Building2,
  Receipt
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: BookOpen, label: 'Chart of Accounts', href: '/coa' },
  { icon: Receipt, label: 'Jurnal Transaksi', href: '/jurnal' },
  { icon: Wallet, label: 'Buku Kas', href: '/buku-kas' },
  { icon: BarChart3, label: 'Laporan Keuangan', href: '/laporan' },
  { icon: Users, label: 'Manajemen Admin', href: '/admin' },
  { icon: Settings, label: 'Pengaturan', href: '/pengaturan' },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <Building2 className="h-8 w-8 text-emerald-400" />
          <div>
            <h1 className="font-bold text-lg">BUMDes</h1>
            <p className="text-xs text-slate-400">Sistem Keuangan</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                isActive
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-all">
          <LogOut className="h-5 w-5" />
          <span className="text-sm font-medium">Keluar</span>
        </button>
      </div>
    </aside>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Calculator,
  TrendingUp,
  DollarSign,
  Users,
  Settings,
  LogOut,
  Plus,
  Download,
  Upload,
  Edit,
  Trash2,
  FileSpreadsheet,
  Printer,
  Building2,
  Wallet,
  Banknote,
  PiggyBank,
  UtensilsCrossed,
  Truck,
  FileSignature,
  Scale,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Filter
} from 'lucide-react'

// Types
type UserRole = 'SUPER_ADMIN' | 'ADMIN'

interface User {
  id: string
  email: string
  name: string | null
  role: UserRole
}

interface ChartOfAccount {
  id: string
  kode: string
  nama: string
  kategori: string
  subKategori?: string | null
  tipe: string
  level: number
  saldo?: number
}

interface Jurnal {
  id: string
  nomor: string
  tanggal: string
  keterangan: string
  unitUsaha: string
  totalDebit: number
  totalKredit: number
  status: string
  items: JurnalItem[]
}

interface JurnalItem {
  id: string
  akunId: string
  akunKode?: string
  akunNama?: string
  debit: number
  kredit: number
  keterangan?: string
}

interface CashTransaction {
  id: string
  tanggal: string
  keterangan: string
  debit: number
  kredit: number
  saldo: number
  nomorBukti?: string
}

interface Pengurus {
  id: string
  jabatan: string
  nama: string
  nip?: string
  periodeMulai?: string
  periodeSelesai?: string
}

interface Legalitas {
  id: string
  jenis: string
  nomor: string
  tanggalTerbit?: string
  tanggalBerlaku?: string
}

// Mock Data
const mockUser: User = {
  id: '1',
  email: 'admin@bumdes.id',
  name: 'Administrator BUMDes',
  role: 'SUPER_ADMIN'
}

const mockCOA: ChartOfAccount[] = [
  // ASET
  { id: '1', kode: '1-1001', nama: 'Kas Tunai', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 50000000 },
  { id: '2', kode: '1-1002', nama: 'Kas di Bank', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 150000000 },
  { id: '3', kode: '1-1003', nama: 'Kas Kecil', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 5000000 },
  { id: '4', kode: '1-1101', nama: 'Piutang Usaha', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 25000000 },
  { id: '5', kode: '1-1102', nama: 'Piutang Lain-lain', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 10000000 },
  { id: '6', kode: '1-1201', nama: 'Persediaan Barang', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 30000000 },
  { id: '7', kode: '1-1301', nama: 'Tanah', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 200000000 },
  { id: '8', kode: '1-1302', nama: 'Bangunan', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 350000000 },
  { id: '9', kode: '1-1303', nama: 'Peralatan', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: 75000000 },
  { id: '10', kode: '1-1401', nama: 'Akumulasi Penyusutan Bangunan', kategori: 'ASET', tipe: 'DETAIL', level: 2, saldo: -50000000 },

  // KEWAJIBAN
  { id: '11', kode: '2-1001', nama: 'Hutang Usaha', kategori: 'KEWAJIBAN', tipe: 'DETAIL', level: 2, saldo: 45000000 },
  { id: '12', kode: '2-1002', nama: 'Hutang Bank', kategori: 'KEWAJIBAN', tipe: 'DETAIL', level: 2, saldo: 100000000 },
  { id: '13', kode: '2-1101', nama: 'Utang Gaji', kategori: 'KEWAJIBAN', tipe: 'DETAIL', level: 2, saldo: 15000000 },

  // EKUITAS
  { id: '14', kode: '3-1001', nama: 'Modal Desa', kategori: 'EKUITAS', tipe: 'DETAIL', level: 2, saldo: 500000000 },
  { id: '15', kode: '3-1101', nama: 'Laba Ditahan', kategori: 'EKUITAS', tipe: 'DETAIL', level: 2, saldo: 125000000 },
  { id: '16', kode: '3-1201', nama: 'Laba/Rugi Berjalan', kategori: 'EKUITAS', tipe: 'DETAIL', level: 2, saldo: 10000000 },

  // PENDAPATAN
  { id: '17', kode: '4-1001', nama: 'Pendapatan Usaha Ternak', kategori: 'PENDAPATAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '18', kode: '4-1002', nama: 'Pendapatan Usaha Katering', kategori: 'PENDAPATAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '19', kode: '4-1003', nama: 'Pendapatan Sewa Molen', kategori: 'PENDAPATAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '20', kode: '4-2001', nama: 'Pendapatan Jasa', kategori: 'PENDAPATAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '21', kode: '4-3001', nama: 'Pendapatan Lain-lain', kategori: 'PENDAPATAN', tipe: 'DETAIL', level: 2, saldo: 0 },

  // BEBAN
  { id: '22', kode: '5-1001', nama: 'Beban Pembelian', kategori: 'BEBAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '23', kode: '5-1002', nama: 'Beban Tenaga Kerja', kategori: 'BEBAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '24', kode: '5-1003', nama: 'Beban Operasional', kategori: 'BEBAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '25', kode: '5-2001', nama: 'Beban Penyusutan', kategori: 'BEBAN', tipe: 'DETAIL', level: 2, saldo: 0 },
  { id: '26', kode: '5-3001', nama: 'Beban Lain-lain', kategori: 'BEBAN', tipe: 'DETAIL', level: 2, saldo: 0 },
]

const mockJurnals: Jurnal[] = [
  {
    id: '1',
    nomor: 'JUR-2024-001',
    tanggal: '2024-01-05',
    keterangan: 'Penjualan Hasil Ternak',
    unitUsaha: 'TERNAK',
    totalDebit: 25000000,
    totalKredit: 25000000,
    status: 'POSTED',
    items: [
      { id: '1-1', akunId: '2', akunKode: '1-1002', akunNama: 'Kas di Bank', debit: 25000000, kredit: 0 },
      { id: '1-2', akunId: '17', akunKode: '4-1001', akunNama: 'Pendapatan Usaha Ternak', debit: 0, kredit: 25000000 }
    ]
  },
  {
    id: '2',
    nomor: 'JUR-2024-002',
    tanggal: '2024-01-10',
    keterangan: 'Pembelian Pakan Ternak',
    unitUsaha: 'TERNAK',
    totalDebit: 15000000,
    totalKredit: 15000000,
    status: 'POSTED',
    items: [
      { id: '2-1', akunId: '6', akunKode: '1-1201', akunNama: 'Persediaan Barang', debit: 15000000, kredit: 0 },
      { id: '2-2', akunId: '11', akunKode: '2-1001', akunNama: 'Hutang Usaha', debit: 0, kredit: 15000000 }
    ]
  },
  {
    id: '3',
    nomor: 'JUR-2024-003',
    tanggal: '2024-01-15',
    keterangan: 'Pembayaran Gaji Karyawan',
    unitUsaha: 'INDUK',
    totalDebit: 20000000,
    totalKredit: 20000000,
    status: 'POSTED',
    items: [
      { id: '3-1', akunId: '23', akunKode: '5-1002', akunNama: 'Beban Tenaga Kerja', debit: 20000000, kredit: 0 },
      { id: '3-2', akunId: '1', akunKode: '1-1001', akunNama: 'Kas Tunai', debit: 0, kredit: 20000000 }
    ]
  }
]

const mockCashTransactions: Record<string, CashTransaction[]> = {
  INDUK: [
    { id: '1', tanggal: '2024-01-01', keterangan: 'Saldo Awal', debit: 50000000, kredit: 0, saldo: 50000000, nomorBukti: 'SA-001' },
    { id: '2', tanggal: '2024-01-15', keterangan: 'Pembayaran Gaji', debit: 0, kredit: 20000000, saldo: 30000000, nomorBukti: 'BG-001' },
    { id: '3', tanggal: '2024-01-20', keterangan: 'Penerimaan Dividen', debit: 10000000, kredit: 0, saldo: 40000000, nomorBukti: 'DV-001' }
  ],
  TERNAK: [
    { id: '1', tanggal: '2024-01-01', keterangan: 'Saldo Awal', debit: 30000000, kredit: 0, saldo: 30000000, nomorBukti: 'SA-002' },
    { id: '2', tanggal: '2024-01-10', keterangan: 'Pembelian Pakan', debit: 0, kredit: 5000000, saldo: 25000000, nomorBukti: 'PP-001' },
    { id: '3', tanggal: '2024-01-25', keterangan: 'Penjualan Hasil', debit: 15000000, kredit: 0, saldo: 40000000, nomorBukti: 'PH-001' }
  ],
  MOLEN: [
    { id: '1', tanggal: '2024-01-01', keterangan: 'Saldo Awal', debit: 20000000, kredit: 0, saldo: 20000000, nomorBukti: 'SA-003' },
    { id: '2', tanggal: '2024-01-12', keterangan: 'Sewa Molen', debit: 3000000, kredit: 0, saldo: 23000000, nomorBukti: 'SM-001' }
  ],
  KATERING: [
    { id: '1', tanggal: '2024-01-01', keterangan: 'Saldo Awal', debit: 25000000, kredit: 0, saldo: 25000000, nomorBukti: 'SA-004' },
    { id: '2', tanggal: '2024-01-18', keterangan: 'Pembelian Bahan', debit: 0, kredit: 8000000, saldo: 17000000, nomorBukti: 'PB-001' },
    { id: '3', tanggal: '2024-01-22', keterangan: 'Pendapatan Katering', debit: 12000000, kredit: 0, saldo: 29000000, nomorBukti: 'PK-001' }
  ],
  BANK: [
    { id: '1', tanggal: '2024-01-01', keterangan: 'Saldo Awal', debit: 150000000, kredit: 0, saldo: 150000000, nomorBukti: 'SA-005' },
    { id: '2', tanggal: '2024-01-05', keterangan: 'Setoran Tunai', debit: 25000000, kredit: 0, saldo: 175000000, nomorBukti: 'ST-001' },
    { id: '3', tanggal: '2024-01-30', keterangan: 'Biaya Admin Bank', debit: 0, kredit: 50000, saldo: 174950000, nomorBukti: 'BA-001' }
  ]
}

const mockPengurus: Pengurus[] = [
  { id: '1', jabatan: 'DIREKTUR', nama: 'Ahmad Fauzi', nip: '198505152010011001', periodeMulai: '2023-01', periodeSelesai: '2028-01' },
  { id: '2', jabatan: 'BENDAHARA', nama: 'Siti Rahayu', nip: '199002202015022002', periodeMulai: '2023-01', periodeSelesai: '2028-01' },
  { id: '3', jabatan: 'SEKRETARIS', nama: 'Budi Santoso', nip: '198812122012011003', periodeMulai: '2023-01', periodeSelesai: '2028-01' }
]

const mockLegalitas: Legalitas[] = [
  { id: '1', jenis: 'NPWP', nomor: '01.234.567.8-901.000', tanggalTerbit: '2023-03-15', tanggalBerlaku: 'Seumur Hidup' },
  { id: '2', jenis: 'REGISTRASI', nomor: 'REG/2023/001/BUMDES', tanggalTerbit: '2023-04-01', tanggalBerlaku: '2028-04-01' },
  { id: '3', jenis: 'SIUP', nomor: '503/12345/SIUP/2023', tanggalTerbit: '2023-05-10', tanggalBerlaku: '2028-05-10' }
]

export default function BUMDesFinancialApp() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [user, setUser] = useState<User>(mockUser)
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [selectedUnit, setSelectedUnit] = useState<string>('INDUK')
  const [selectedPeriod, setSelectedPeriod] = useState<string>('2024-01')

  // Dashboard Stats
  const totalAset = mockCOA.filter(a => a.kategori === 'ASET').reduce((sum, a) => sum + (a.saldo || 0), 0)
  const totalKewajiban = mockCOA.filter(a => a.kategori === 'KEWAJIBAN').reduce((sum, a) => sum + (a.saldo || 0), 0)
  const totalEkuitas = mockCOA.filter(a => a.kategori === 'EKUITAS').reduce((sum, a) => sum + (a.saldo || 0), 0)
  const currentCash = mockCOA.find(a => a.kode === '1-1001')?.saldo || 0

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  const handleLogin = (email: string, password: string) => {
    // Mock login
    setIsLoggedIn(true)
    setShowLoginDialog(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setShowLoginDialog(true)
  }

  // Export functions
  const exportBukuKasExcel = async () => {
    try {
      const response = await fetch(
        `/api/export/buku-kas/excel?unitUsaha=${selectedUnit}&periode=${selectedPeriod}`
      )
      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Buku-Kas-${selectedUnit}-${selectedPeriod}.xlsx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Export error:', error)
      alert('Gagal mengekspor data')
    }
  }

  const exportLaporanLabaRugiExcel = async () => {
    try {
      const response = await fetch(`/api/export/laporan/labarugi/excel?periode=${selectedPeriod}`)
      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Laporan-Laba-Rugi-${selectedPeriod}.xlsx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Export error:', error)
      alert('Gagal mengekspor data')
    }
  }

  const exportLaporanLabaRugiPDF = async () => {
    try {
      const response = await fetch(`/api/export/laporan/labarugi/pdf?periode=${selectedPeriod}`)
      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Laporan-Laba-Rugi-${selectedPeriod}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Export error:', error)
      alert('Gagal mengekspor PDF')
    }
  }

  const exportLaporanNeracaExcel = async () => {
    try {
      const response = await fetch(`/api/export/laporan/neraca/excel?periode=${selectedPeriod}`)
      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Neraca-${selectedPeriod}.xlsx`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Export error:', error)
      alert('Gagal mengekspor data')
    }
  }

  const exportLaporanNeracaPDF = async () => {
    try {
      const response = await fetch(`/api/export/laporan/neraca/pdf?periode=${selectedPeriod}`)
      if (!response.ok) throw new Error('Export failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Neraca-${selectedPeriod}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Export error:', error)
      alert('Gagal mengekspor PDF')
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Sistem Keuangan BUMDes</CardTitle>
            <CardDescription>Silakan masuk untuk melanjutkan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@bumdes.id"
                defaultValue="admin@bumdes.id"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                defaultValue="password"
              />
            </div>
            <Button
              className="w-full"
              onClick={() => handleLogin('admin@bumdes.id', 'password')}
            >
              Masuk
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              <p>Demo: admin@bumdes.id / password</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Sistem Keuangan BUMDes</h1>
              <p className="text-xs text-muted-foreground">Badan Usaha Milik Desa</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Admin'}</p>
            </div>
            <Button variant="outline" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r bg-card min-h-[calc(100vh-73px)] hidden lg:block sticky top-[73px]">
          <nav className="p-4 space-y-1">
            <Button
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Button
              variant={activeTab === 'coa' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('coa')}
            >
              <BookOpen className="mr-2 h-4 w-4" />
              Chart of Accounts
            </Button>
            <Button
              variant={activeTab === 'jurnal' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('jurnal')}
            >
              <FileText className="mr-2 h-4 w-4" />
              Jurnal Transaksi
            </Button>
            <Button
              variant={activeTab === 'buku-kas' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('buku-kas')}
            >
              <Calculator className="mr-2 h-4 w-4" />
              Buku Kas
            </Button>
            <Button
              variant={activeTab === 'laporan' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('laporan')}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Laporan Keuangan
            </Button>
            <Separator className="my-2" />
            <Button
              variant={activeTab === 'admin' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('admin')}
            >
              <Users className="mr-2 h-4 w-4" />
              Manajemen Admin
            </Button>
            <Button
              variant={activeTab === 'pengaturan' ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setActiveTab('pengaturan')}
            >
              <Settings className="mr-2 h-4 w-4" />
              Pengaturan
            </Button>
          </nav>
        </aside>

        {/* Mobile Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 border-t bg-card z-50">
          <nav className="flex justify-around p-2">
            <Button
              variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard className="h-4 w-4" />
            </Button>
            <Button
              variant={activeTab === 'coa' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('coa')}
            >
              <BookOpen className="h-4 w-4" />
            </Button>
            <Button
              variant={activeTab === 'jurnal' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('jurnal')}
            >
              <FileText className="h-4 w-4" />
            </Button>
            <Button
              variant={activeTab === 'buku-kas' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('buku-kas')}
            >
              <Calculator className="h-4 w-4" />
            </Button>
            <Button
              variant={activeTab === 'laporan' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab('laporan')}
            >
              <TrendingUp className="h-4 w-4" />
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-muted-foreground">Ringkasan keuangan BUMDes</p>
              </div>

              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Aset</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(totalAset)}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      <ArrowUpRight className="inline h-3 w-3" /> +5.2% dari bulan lalu
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Kewajiban</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">{formatCurrency(totalKewajiban)}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      <ArrowDownRight className="inline h-3 w-3" /> -2.1% dari bulan lalu
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Ekuitas</CardTitle>
                    <Scale className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalEkuitas)}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      <ArrowUpRight className="inline h-3 w-3" /> +8.5% dari bulan lalu
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Kas Tunai</CardTitle>
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(currentCash)}</div>
                    <p className="text-xs text-muted-foreground mt-1">Saldo per {formatDate(new Date().toISOString())}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Cash by Business Unit */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Saldo per Unit Usaha</CardTitle>
                    <CardDescription>Posisi kas masing-masing unit usaha</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <Building2 className="h-5 w-5 text-blue-600" />
                        </div>
                        <span className="font-medium">Unit Induk</span>
                      </div>
                      <span className="font-bold text-green-600">{formatCurrency(40000000)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-orange-100 flex items-center justify-center">
                          <PiggyBank className="h-5 w-5 text-orange-600" />
                        </div>
                        <span className="font-medium">Unit Ternak</span>
                      </div>
                      <span className="font-bold text-green-600">{formatCurrency(40000000)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                          <Truck className="h-5 w-5 text-purple-600" />
                        </div>
                        <span className="font-medium">Unit Molen</span>
                      </div>
                      <span className="font-bold text-green-600">{formatCurrency(23000000)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-pink-100 flex items-center justify-center">
                          <UtensilsCrossed className="h-5 w-5 text-pink-600" />
                        </div>
                        <span className="font-medium">Unit Katering</span>
                      </div>
                      <span className="font-bold text-green-600">{formatCurrency(29000000)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <Banknote className="h-5 w-5 text-green-600" />
                        </div>
                        <span className="font-medium">Bank</span>
                      </div>
                      <span className="font-bold text-green-600">{formatCurrency(174950000)}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Transaksi Terbaru</CardTitle>
                    <CardDescription>5 transaksi jurnal terakhir</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockJurnals.slice(0, 5).map((jurnal) => (
                        <div key={jurnal.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="space-y-1">
                            <p className="text-sm font-medium">{jurnal.keterangan}</p>
                            <p className="text-xs text-muted-foreground">{jurnal.nomor} • {formatDate(jurnal.tanggal)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold">{formatCurrency(jurnal.totalDebit)}</p>
                            <Badge variant={jurnal.status === 'POSTED' ? 'default' : 'secondary'} className="text-xs">
                              {jurnal.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* COA Tab */}
          {activeTab === 'coa' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Chart of Accounts</h2>
                  <p className="text-muted-foreground">Kelola akun-akun keuangan BUMDes</p>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Import
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Import Chart of Accounts</DialogTitle>
                        <DialogDescription>
                          Import daftar akun dari file Excel
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="border-2 border-dashed rounded-lg p-8 text-center">
                          <FileSpreadsheet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mb-2">
                            Drag & drop file Excel atau klik untuk memilih
                          </p>
                          <Button variant="outline" size="sm">
                            Pilih File
                          </Button>
                        </div>
                        <Button className="w-full" variant="secondary">
                          <Download className="mr-2 h-4 w-4" />
                          Download Template
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah Akun
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Tambah Akun Baru</DialogTitle>
                        <DialogDescription>
                          Tambah akun baru ke Chart of Accounts
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="kode">Kode Akun</Label>
                            <Input id="kode" placeholder="Contoh: 1-1004" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="kategori">Kategori</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih kategori" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="ASET">ASET</SelectItem>
                                <SelectItem value="KEWAJIBAN">KEWAJIBAN</SelectItem>
                                <SelectItem value="EKUITAS">EKUITAS</SelectItem>
                                <SelectItem value="PENDAPATAN">PENDAPATAN</SelectItem>
                                <SelectItem value="BEBAN">BEBAN</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="nama">Nama Akun</Label>
                          <Input id="nama" placeholder="Contoh: Piutang Usaha" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="saldo">Saldo Awal</Label>
                          <Input id="saldo" type="number" placeholder="0" />
                        </div>
                        <Button className="w-full">Simpan Akun</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Card>
                <CardContent className="p-0">
                  <ScrollArea className="h-[600px]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-24">Kode</TableHead>
                          <TableHead>Nama Akun</TableHead>
                          <TableHead className="w-32">Kategori</TableHead>
                          <TableHead className="w-28">Tipe</TableHead>
                          <TableHead className="w-40 text-right">Saldo</TableHead>
                          <TableHead className="w-24">Aksi</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockCOA.map((akun) => (
                          <TableRow key={akun.id}>
                            <TableCell className="font-mono text-sm">{akun.kode}</TableCell>
                            <TableCell>
                              <span className={akun.tipe === 'HEADER' ? 'font-semibold' : ''}>
                                {akun.nama}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  akun.kategori === 'ASET' ? 'default' :
                                  akun.kategori === 'KEWAJIBAN' ? 'destructive' :
                                  akun.kategori === 'EKUITAS' ? 'secondary' :
                                  akun.kategori === 'PENDAPATAN' ? 'outline' : 'secondary'
                                }
                              >
                                {akun.kategori}
                              </Badge>
                            </TableCell>
                            <TableCell>{akun.tipe}</TableCell>
                            <TableCell className="text-right font-medium">
                              {akun.saldo !== undefined ? formatCurrency(akun.saldo) : '-'}
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Jurnal Tab */}
          {activeTab === 'jurnal' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Jurnal Transaksi</h2>
                  <p className="text-muted-foreground">Input dan kelola jurnal transaksi</p>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Import Excel
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Import Jurnal dari Excel</DialogTitle>
                        <DialogDescription>
                          Import transaksi jurnal dari file Excel
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="border-2 border-dashed rounded-lg p-8 text-center">
                          <FileSpreadsheet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mb-2">
                            Drag & drop file Excel atau klik untuk memilih
                          </p>
                          <Button variant="outline" size="sm">
                            Pilih File
                          </Button>
                        </div>
                        <Button className="w-full" variant="secondary">
                          <Download className="mr-2 h-4 w-4" />
                          Download Template
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Buat Jurnal
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Buat Jurnal Transaksi Baru</DialogTitle>
                        <DialogDescription>
                          Input transaksi dengan multiple debit/kredit
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="nomor">Nomor Jurnal</Label>
                            <Input id="nomor" placeholder="JUR-2024-XXX" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="tanggal">Tanggal</Label>
                            <Input id="tanggal" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="unitUsaha">Unit Usaha</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih unit usaha" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="INDUK">Unit Induk</SelectItem>
                              <SelectItem value="TERNAK">Unit Ternak</SelectItem>
                              <SelectItem value="MOLEN">Unit Molen</SelectItem>
                              <SelectItem value="KATERING">Unit Katering</SelectItem>
                              <SelectItem value="BANK">Bank</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="keterangan">Keterangan</Label>
                          <Textarea id="keterangan" placeholder="Jelaskan transaksi ini..." rows={2} />
                        </div>

                        <Separator />

                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <Label>Detail Jurnal</Label>
                            <Button variant="outline" size="sm">
                              <Plus className="mr-2 h-4 w-4" />
                              Tambah Baris
                            </Button>
                          </div>
                          <div className="border rounded-lg p-4 space-y-3">
                            <div className="grid grid-cols-12 gap-2 text-sm text-muted-foreground">
                              <div className="col-span-4">Akun</div>
                              <div className="col-span-3 text-right">Debit</div>
                              <div className="col-span-3 text-right">Kredit</div>
                              <div className="col-span-2"></div>
                            </div>
                            <div className="grid grid-cols-12 gap-2 items-center">
                              <div className="col-span-4">
                                <Select>
                                  <SelectTrigger className="h-9">
                                    <SelectValue placeholder="Pilih akun" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {mockCOA.filter(a => a.tipe === 'DETAIL').map(akun => (
                                      <SelectItem key={akun.id} value={akun.id}>
                                        {akun.kode} - {akun.nama}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="col-span-3">
                                <Input type="number" placeholder="0" className="text-right" />
                              </div>
                              <div className="col-span-3">
                                <Input type="number" placeholder="0" className="text-right" />
                              </div>
                              <div className="col-span-2">
                                <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                          <div className="space-y-1">
                            <p className="text-sm font-medium">Total Debit</p>
                            <p className="text-2xl font-bold text-green-600">Rp 0</p>
                          </div>
                          <div className="space-y-1 text-right">
                            <p className="text-sm font-medium">Total Kredit</p>
                            <p className="text-2xl font-bold text-red-600">Rp 0</p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1">Simpan Draft</Button>
                          <Button className="flex-1">Posting Jurnal</Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Card>
                <CardContent className="p-0">
                  <ScrollArea className="h-[600px]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-32">Nomor</TableHead>
                          <TableHead className="w-28">Tanggal</TableHead>
                          <TableHead>Keterangan</TableHead>
                          <TableHead className="w-28">Unit Usaha</TableHead>
                          <TableHead className="w-32 text-right">Debit</TableHead>
                          <TableHead className="w-32 text-right">Kredit</TableHead>
                          <TableHead className="w-24">Status</TableHead>
                          <TableHead className="w-24">Aksi</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockJurnals.map((jurnal) => (
                          <TableRow key={jurnal.id}>
                            <TableCell className="font-mono text-sm">{jurnal.nomor}</TableCell>
                            <TableCell>{formatDate(jurnal.tanggal)}</TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium">{jurnal.keterangan}</p>
                                <p className="text-xs text-muted-foreground">
                                  {jurnal.items.length} item transaksi
                                </p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{jurnal.unitUsaha}</Badge>
                            </TableCell>
                            <TableCell className="text-right font-medium text-green-600">
                              {formatCurrency(jurnal.totalDebit)}
                            </TableCell>
                            <TableCell className="text-right font-medium text-red-600">
                              {formatCurrency(jurnal.totalKredit)}
                            </TableCell>
                            <TableCell>
                              <Badge variant={jurnal.status === 'POSTED' ? 'default' : 'secondary'}>
                                {jurnal.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Buku Kas Tab */}
          {activeTab === 'buku-kas' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Buku Kas</h2>
                  <p className="text-muted-foreground">Catat semua transaksi kas</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={exportBukuKasExcel}>
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export Excel
                  </Button>
                  <Button variant="outline" onClick={() => alert('Export PDF untuk Buku Kas akan segera tersedia')}>
                    <Printer className="mr-2 h-4 w-4" />
                    Export PDF
                  </Button>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle>Filter Laporan</CardTitle>
                      <CardDescription>Pilih unit usaha dan periode laporan</CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <div className="flex-1">
                      <Label>Unit Usaha</Label>
                      <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="INDUK">Buku Kas Tunai (Induk)</SelectItem>
                          <SelectItem value="TERNAK">Buku Kas Ternak</SelectItem>
                          <SelectItem value="MOLEN">Buku Kas Molen</SelectItem>
                          <SelectItem value="KATERING">Buku Kas Katering</SelectItem>
                          <SelectItem value="BANK">Buku Pembantu Bank</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="sm:w-48">
                      <Label>Periode</Label>
                      <Input
                        type="month"
                        value={selectedPeriod}
                        onChange={(e) => setSelectedPeriod(e.target.value)}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-2">
                      {selectedUnit === 'INDUK' && 'Buku Kas Tunai'}
                      {selectedUnit === 'TERNAK' && 'Buku Kas Ternak'}
                      {selectedUnit === 'MOLEN' && 'Buku Kas Molen'}
                      {selectedUnit === 'KATERING' && 'Buku Kas Katering'}
                      {selectedUnit === 'BANK' && 'Buku Pembantu Bank'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Periode: {new Date(selectedPeriod).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                    </p>
                  </div>

                  <ScrollArea className="h-[500px]">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-24">Tanggal</TableHead>
                          <TableHead className="w-28">No. Bukti</TableHead>
                          <TableHead>Keterangan</TableHead>
                          <TableHead className="w-40 text-right">Debit</TableHead>
                          <TableHead className="w-40 text-right">Kredit</TableHead>
                          <TableHead className="w-40 text-right">Saldo</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockCashTransactions[selectedUnit]?.map((trx, index) => (
                          <TableRow key={trx.id}>
                            <TableCell>{formatDate(trx.tanggal)}</TableCell>
                            <TableCell className="font-mono text-sm">{trx.nomorBukti}</TableCell>
                            <TableCell>
                              <span className={trx.keterangan.includes('Saldo Awal') ? 'font-semibold' : ''}>
                                {trx.keterangan}
                              </span>
                            </TableCell>
                            <TableCell className="text-right font-medium text-green-600">
                              {trx.debit > 0 ? formatCurrency(trx.debit) : '-'}
                            </TableCell>
                            <TableCell className="text-right font-medium text-red-600">
                              {trx.kredit > 0 ? formatCurrency(trx.kredit) : '-'}
                            </TableCell>
                            <TableCell className="text-right font-bold">
                              {formatCurrency(trx.saldo)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>

                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Debit</p>
                        <p className="text-xl font-bold text-green-600">
                          {formatCurrency(
                            mockCashTransactions[selectedUnit]?.reduce((sum, t) => sum + t.debit, 0) || 0
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Kredit</p>
                        <p className="text-xl font-bold text-red-600">
                          {formatCurrency(
                            mockCashTransactions[selectedUnit]?.reduce((sum, t) => sum + t.kredit, 0) || 0
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Saldo Akhir</p>
                        <p className="text-xl font-bold">
                          {formatCurrency(
                            mockCashTransactions[selectedUnit]?.[mockCashTransactions[selectedUnit]?.length - 1]?.saldo || 0
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Laporan Keuangan Tab */}
          {activeTab === 'laporan' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Laporan Keuangan</h2>
                <p className="text-muted-foreground">Generate laporan keuangan sesuai standar Kementerian Desa</p>
              </div>

              <Tabs defaultValue="labarugi" className="space-y-4">
                <TabsList className="grid w-full grid-cols-5 lg:w-auto">
                  <TabsTrigger value="labarugi">Laba Rugi</TabsTrigger>
                  <TabsTrigger value="neraca">Neraca</TabsTrigger>
                  <TabsTrigger value="aruskas">Arus Kas</TabsTrigger>
                  <TabsTrigger value="ekuitas">Ekuitas</TabsTrigger>
                  <TabsTrigger value="calk">CaLK</TabsTrigger>
                </TabsList>

                {/* Laporan Laba Rugi */}
                <TabsContent value="labarugi" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Laporan Laba Rugi</CardTitle>
                          <CardDescription>Untuk periode yang berakhir 31 Januari 2024</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={exportLaporanLabaRugiExcel}>
                            <FileSpreadsheet className="mr-2 h-4 w-4" />
                            Excel
                          </Button>
                          <Button variant="outline" size="sm" onClick={exportLaporanLabaRugiPDF}>
                            <Printer className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between p-2 bg-muted/50">
                          <span className="font-semibold">PENDAPATAN</span>
                          <span></span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Pendapatan Usaha Ternak</span>
                          <span>{formatCurrency(25000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Pendapatan Usaha Katering</span>
                          <span>{formatCurrency(12000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Pendapatan Sewa Molen</span>
                          <span>{formatCurrency(3000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Pendapatan Lain-lain</span>
                          <span>{formatCurrency(10000000)}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-muted font-semibold">
                          <span>Total Pendapatan</span>
                          <span>{formatCurrency(50000000)}</span>
                        </div>

                        <div className="flex justify-between p-2 bg-muted/50">
                          <span className="font-semibold">BEBAN</span>
                          <span></span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Beban Tenaga Kerja</span>
                          <span>{formatCurrency(20000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Beban Pembelian</span>
                          <span>{formatCurrency(13000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Beban Operasional</span>
                          <span>{formatCurrency(5000000)}</span>
                        </div>
                        <div className="flex justify-between p-2 bg-muted font-semibold">
                          <span>Total Beban</span>
                          <span>{formatCurrency(38000000)}</span>
                        </div>

                        <Separator />

                        <div className="flex justify-between p-4 bg-primary/10 font-bold text-lg">
                          <span>LABA/RUGI BERSIH</span>
                          <span className="text-green-600">{formatCurrency(12000000)}</span>
                        </div>
                      </div>

                      {/* Signatures */}
                      <div className="mt-8 grid grid-cols-2 gap-8 pt-8">
                        <div className="text-center">
                          <p className="text-sm mb-16">Mengetahui,</p>
                          <p className="font-semibold">Direktur BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'DIREKTUR')?.nama}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm mb-16">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <p className="font-semibold">Bendahara BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'BENDAHARA')?.nama}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Neraca */}
                <TabsContent value="neraca" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Neraca (Balance Sheet)</CardTitle>
                          <CardDescription>Per 31 Januari 2024</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={exportLaporanNeracaExcel}>
                            <FileSpreadsheet className="mr-2 h-4 w-4" />
                            Excel
                          </Button>
                          <Button variant="outline" size="sm" onClick={exportLaporanNeracaPDF}>
                            <Printer className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <div className="flex justify-between p-2 bg-primary/10 font-bold">
                            <span>ASET</span>
                            <span></span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Kas Tunai</span>
                            <span>{formatCurrency(40000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Kas di Bank</span>
                            <span>{formatCurrency(174950000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Kas Kecil</span>
                            <span>{formatCurrency(5000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Piutang Usaha</span>
                            <span>{formatCurrency(25000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Persediaan Barang</span>
                            <span>{formatCurrency(30000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Tanah</span>
                            <span>{formatCurrency(200000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Bangunan</span>
                            <span>{formatCurrency(350000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8 text-red-600">
                            <span>Akumulasi Penyusutan</span>
                            <span>({formatCurrency(50000000)})</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Peralatan</span>
                            <span>{formatCurrency(75000000)}</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted font-bold">
                            <span>Total Aset</span>
                            <span>{formatCurrency(880000000)}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between p-2 bg-red-100 font-bold">
                            <span>KEWAJIBAN</span>
                            <span></span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Hutang Usaha</span>
                            <span>{formatCurrency(45000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Hutang Bank</span>
                            <span>{formatCurrency(100000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Utang Gaji</span>
                            <span>{formatCurrency(15000000)}</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted font-bold">
                            <span>Total Kewajiban</span>
                            <span>{formatCurrency(160000000)}</span>
                          </div>

                          <Separator />

                          <div className="flex justify-between p-2 bg-blue-100 font-bold">
                            <span>EKUITAS</span>
                            <span></span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Modal Desa</span>
                            <span>{formatCurrency(500000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Laba Ditahan</span>
                            <span>{formatCurrency(125000000)}</span>
                          </div>
                          <div className="flex justify-between px-4 pl-8">
                            <span>Laba Berjalan</span>
                            <span>{formatCurrency(95000000)}</span>
                          </div>
                          <div className="flex justify-between p-2 bg-muted font-bold">
                            <span>Total Ekuitas</span>
                            <span>{formatCurrency(720000000)}</span>
                          </div>

                          <Separator />

                          <div className="flex justify-between p-2 bg-primary/10 font-bold text-lg">
                            <span>TOTAL KEWAJIBAN & EKUITAS</span>
                            <span>{formatCurrency(880000000)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Signatures */}
                      <div className="mt-8 grid grid-cols-2 gap-8 pt-8">
                        <div className="text-center">
                          <p className="text-sm mb-16">Mengetahui,</p>
                          <p className="font-semibold">Direktur BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'DIREKTUR')?.nama}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm mb-16">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <p className="font-semibold">Bendahara BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'BENDAHARA')?.nama}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Arus Kas */}
                <TabsContent value="aruskas" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Laporan Arus Kas</CardTitle>
                          <CardDescription>Untuk periode yang berakhir 31 Januari 2024</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => alert('Export Excel untuk Arus Kas akan segera tersedia')}>
                            <FileSpreadsheet className="mr-2 h-4 w-4" />
                            Excel
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => alert('Export PDF untuk Arus Kas akan segera tersedia')}>
                            <Printer className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between p-2 bg-green-50 font-semibold">
                          <span>ARUS KAS DARI AKTIVITAS OPERASI</span>
                          <span></span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Penerimaan dari Penjualan</span>
                          <span>{formatCurrency(50000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Penerimaan Pendapatan Lain-lain</span>
                          <span>{formatCurrency(10000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8 text-red-600">
                          <span>Pembayaran Beban Operasional</span>
                          <span>({formatCurrency(25000000)})</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8 text-red-600">
                          <span>Pembayaran Beban Tenaga Kerja</span>
                          <span>({formatCurrency(20000000)})</span>
                        </div>
                        <div className="flex justify-between p-2 bg-muted font-semibold">
                          <span>Arus Kas Bersih dari Aktivitas Operasi</span>
                          <span className="text-green-600">{formatCurrency(15000000)}</span>
                        </div>

                        <Separator />

                        <div className="flex justify-between p-2 bg-blue-50 font-semibold">
                          <span>ARUS KAS DARI AKTIVITAS INVESTASI</span>
                          <span></span>
                        </div>
                        <div className="flex justify-between px-4 pl-8 text-red-600">
                          <span>Pembelian Peralatan</span>
                          <span>({formatCurrency(5000000)})</span>
                        </div>
                        <div className="flex justify-between p-2 bg-muted font-semibold">
                          <span>Arus Kas Bersih dari Aktivitas Investasi</span>
                          <span className="text-red-600">{formatCurrency(-5000000)}</span>
                        </div>

                        <Separator />

                        <div className="flex justify-between p-2 bg-purple-50 font-semibold">
                          <span>ARUS KAS DARI AKTIVITAS PENDANAAN</span>
                          <span></span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Penambahan Modal Desa</span>
                          <span>{formatCurrency(0)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8 text-red-600">
                          <span>Pembayaran Hutang Bank</span>
                          <span>({formatCurrency(0)})</span>
                        </div>
                        <div className="flex justify-between p-2 bg-muted font-semibold">
                          <span>Arus Kas Bersih dari Aktivitas Pendanaan</span>
                          <span>{formatCurrency(0)}</span>
                        </div>

                        <Separator />

                        <div className="flex justify-between p-2 bg-primary/10 font-bold text-lg">
                          <span>KENAIKAN (PENURUNAN) KAS BERSIH</span>
                          <span className="text-green-600">{formatCurrency(10000000)}</span>
                        </div>
                        <div className="flex justify-between px-4 pl-8">
                          <span>Kas dan Setara Kas pada Awal Periode</span>
                          <span>{formatCurrency(205000000)}</span>
                        </div>
                        <div className="flex justify-between p-4 bg-primary/20 font-bold text-xl">
                          <span>KAS DAN SETARA KAS PADA AKHIR PERIODE</span>
                          <span>{formatCurrency(215000000)}</span>
                        </div>
                      </div>

                      {/* Signatures */}
                      <div className="mt-8 grid grid-cols-2 gap-8 pt-8">
                        <div className="text-center">
                          <p className="text-sm mb-16">Mengetahui,</p>
                          <p className="font-semibold">Direktur BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'DIREKTUR')?.nama}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm mb-16">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <p className="font-semibold">Bendahara BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'BENDAHARA')?.nama}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Perubahan Ekuitas */}
                <TabsContent value="ekuitas" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Laporan Perubahan Ekuitas</CardTitle>
                          <CardDescription>Untuk periode yang berakhir 31 Januari 2024</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => alert('Export Excel untuk Ekuitas akan segera tersedia')}>
                            <FileSpreadsheet className="mr-2 h-4 w-4" />
                            Excel
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => alert('Export PDF untuk Ekuitas akan segera tersedia')}>
                            <Printer className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Uraian</TableHead>
                              <TableHead className="text-right">Modal Desa</TableHead>
                              <TableHead className="text-right">Laba Ditahan</TableHead>
                              <TableHead className="text-right">Laba Berjalan</TableHead>
                              <TableHead className="text-right">Total Ekuitas</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow>
                              <TableCell className="font-medium">Saldo Awal (1 Jan 2024)</TableCell>
                              <TableCell className="text-right">{formatCurrency(500000000)}</TableCell>
                              <TableCell className="text-right">{formatCurrency(125000000)}</TableCell>
                              <TableCell className="text-right">{formatCurrency(0)}</TableCell>
                              <TableCell className="text-right font-bold">{formatCurrency(625000000)}</TableCell>
                            </TableRow>
                            <TableRow className="bg-muted/50">
                              <TableCell className="font-medium">Laba Bersih Periode Berjalan</TableCell>
                              <TableCell className="text-right">-</TableCell>
                              <TableCell className="text-right">-</TableCell>
                              <TableCell className="text-right text-green-600">{formatCurrency(12000000)}</TableCell>
                              <TableCell className="text-right text-green-600 font-bold">{formatCurrency(12000000)}</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell className="font-medium">Penarikan Laba</TableCell>
                              <TableCell className="text-right">-</TableCell>
                              <TableCell className="text-right text-red-600">({formatCurrency(0)})</TableCell>
                              <TableCell className="text-right">-</TableCell>
                              <TableCell className="text-right text-red-600 font-bold">({formatCurrency(0)})</TableCell>
                            </TableRow>
                            <TableRow className="bg-primary/10">
                              <TableCell className="font-bold">Saldo Akhir (31 Jan 2024)</TableCell>
                              <TableCell className="text-right font-bold">{formatCurrency(500000000)}</TableCell>
                              <TableCell className="text-right font-bold">{formatCurrency(125000000)}</TableCell>
                              <TableCell className="text-right font-bold text-green-600">{formatCurrency(12000000)}</TableCell>
                              <TableCell className="text-right font-bold">{formatCurrency(637000000)}</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>

                      {/* Signatures */}
                      <div className="mt-8 grid grid-cols-2 gap-8 pt-8">
                        <div className="text-center">
                          <p className="text-sm mb-16">Mengetahui,</p>
                          <p className="font-semibold">Direktur BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'DIREKTUR')?.nama}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm mb-16">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <p className="font-semibold">Bendahara BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'BENDAHARA')?.nama}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* CaLK */}
                <TabsContent value="calk" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Catatan atas Laporan Keuangan (CaLK)</CardTitle>
                          <CardDescription>Untuk periode yang berakhir 31 Januari 2024</CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => alert('Export Excel untuk CaLK akan segera tersedia')}>
                            <FileSpreadsheet className="mr-2 h-4 w-4" />
                            Excel
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => alert('Export PDF untuk CaLK akan segera tersedia')}>
                            <Printer className="mr-2 h-4 w-4" />
                            PDF
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-3">1. Kebijakan Akuntansi</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p><strong>1.1 Dasar Penyusunan</strong><br />
                          Laporan keuangan disusun berdasarkan Standar Akuntansi Keuangan Entitas Tanpa Akuntabilitas Publik (SAK ETAP) yang diterbitkan oleh Ikatan Akuntan Indonesia.</p>
                          <p><strong>1.2 Basis Pengakuan</strong><br />
                          Transaksi diakui berdasarkan basis akrual, kecuali untuk laporan arus kas yang disusun berdasarkan basis kas.</p>
                          <p><strong>1.3 Mata Uang</strong><br />
                          Laporan keuangan disajikan dalam Rupiah (IDR), merupakan mata uang legal di Republik Indonesia.</p>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="text-lg font-semibold mb-3">2. Penjelasan Pos-Pos Neraca</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p><strong>2.1 Kas dan Setara Kas</strong><br />
                          Kas dan setara kas terdiri dari kas di tangan, kas di bank, dan kas kecil. Kas di bank disajikan sebesar nilai bukunya.</p>
                          <p><strong>2.2 Piutang</strong><br />
                          Piutang diakui pada saat transaksi penjualan terjadi dan disajikan sebesar nilai realizable.</p>
                          <p><strong>2.3 Persediaan</strong><br />
                          Persediaan dinilai dengan metode biaya perolehan (FIFO).</p>
                          <p><strong>2.4 Aset Tetap</strong><br />
                          Aset tetap dicatat sebesar biaya perolehan dikurangi akumulasi penyusutan. Penyusutan menggunakan metode garis lurus dengan estimasi masa manfaat:</p>
                          <ul className="list-disc pl-6 space-y-1">
                            <li>Bangunan: 20 tahun</li>
                            <li>Peralatan: 5 tahun</li>
                          </ul>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="text-lg font-semibold mb-3">3. Penjelasan Pos-Pos Laba Rugi</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p><strong>3.1 Pendapatan Usaha</strong><br />
                          Pendapatan usaha terdiri dari pendapatan dari unit usaha ternak, katering, dan penyewaan molen.</p>
                          <p><strong>3.2 Beban Operasional</strong><br />
                          Beban operasional meliputi biaya tenaga kerja, pembelian bahan baku, dan biaya operasional lainnya.</p>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="text-lg font-semibold mb-3">4. Komitmen dan Kontinjensi</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>Per tanggal pelaporan, tidak terdapat komitmen atau kontinjensi material yang perlu diungkapkan.</p>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="text-lg font-semibold mb-3">5. Peristiwa Setelah Tanggal Neraca</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p>Tidak terdapat peristiwa material setelah tanggal neraca yang mempengaruhi penyajian laporan keuangan.</p>
                        </div>
                      </div>

                      {/* Signatures */}
                      <div className="mt-8 grid grid-cols-2 gap-8 pt-8">
                        <div className="text-center">
                          <p className="text-sm mb-16">Mengetahui,</p>
                          <p className="font-semibold">Direktur BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'DIREKTUR')?.nama}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm mb-16">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          <p className="font-semibold">Bendahara BUMDes</p>
                          <p className="text-sm text-muted-foreground">{mockPengurus.find(p => p.jabatan === 'BENDAHARA')?.nama}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {/* Admin Management Tab */}
          {activeTab === 'admin' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Manajemen Admin</h2>
                  <p className="text-muted-foreground">Kelola pengguna dan hak akses sistem</p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Tambah Admin
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Tambah Admin Baru</DialogTitle>
                      <DialogDescription>
                        Tambahkan pengguna admin baru ke sistem
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Input id="name" placeholder="Nama lengkap admin" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="email@contoh.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="Masukkan password" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ADMIN">Admin</SelectItem>
                            <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button className="w-full">Simpan Admin</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nama</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Dibuat</TableHead>
                        <TableHead className="w-32">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <span className="text-sm font-semibold">AD</span>
                            </div>
                            <div>
                              <p className="font-medium">Administrator BUMDes</p>
                              <p className="text-sm text-muted-foreground">Super Admin</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>admin@bumdes.id</TableCell>
                        <TableCell>
                          <Badge variant="default">Super Admin</Badge>
                        </TableCell>
                        <TableCell>1 Jan 2024</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" disabled>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                              <span className="text-sm font-semibold">SA</span>
                            </div>
                            <div>
                              <p className="font-medium">Siti Aminah</p>
                              <p className="text-sm text-muted-foreground">Admin Keuangan</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>siti@bumdes.id</TableCell>
                        <TableCell>
                          <Badge variant="secondary">Admin</Badge>
                        </TableCell>
                        <TableCell>15 Jan 2024</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Pengaturan Tab */}
          {activeTab === 'pengaturan' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Pengaturan</h2>
                <p className="text-muted-foreground">Kelola informasi BUMDes dan data legalitas</p>
              </div>

              <Tabs defaultValue="informasi" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="informasi">Informasi BUMDes</TabsTrigger>
                  <TabsTrigger value="pengurus">Data Pengurus</TabsTrigger>
                  <TabsTrigger value="legalitas">Legalitas</TabsTrigger>
                </TabsList>

                <TabsContent value="informasi" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Informasi BUMDes</CardTitle>
                      <CardDescription>Informasi dasar Badan Usaha Milik Desa</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="namaBUMDes">Nama BUMDes</Label>
                          <Input id="namaBUMDes" defaultValue="BUMDes Maju Sejahtera" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="namaDesa">Nama Desa</Label>
                          <Input id="namaDesa" defaultValue="Desa Suka Makmur" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="alamat">Alamat</Label>
                          <Textarea id="alamat" rows={2} defaultValue="Jl. Desa No. 1, Kec. Cibinong, Kab. Bogor, Jawa Barat" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="provinsi">Provinsi</Label>
                          <Input id="provinsi" defaultValue="Jawa Barat" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="kabupaten">Kabupaten/Kota</Label>
                          <Input id="kabupaten" defaultValue="Bogor" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="kecamatan">Kecamatan</Label>
                          <Input id="kecamatan" defaultValue="Cibinong" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="desa">Kelurahan/Desa</Label>
                          <Input id="desa" defaultValue="Suka Makmur" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="telepon">Telepon</Label>
                          <Input id="telepon" defaultValue="021-87654321" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" defaultValue="info@bumdesmajusejahtera.id" />
                        </div>
                      </div>
                      <Button>Simpan Perubahan</Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="pengurus" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Data Pengurus</CardTitle>
                          <CardDescription>Informasi pengurus BUMDes</CardDescription>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm">
                              <Plus className="mr-2 h-4 w-4" />
                              Tambah Pengurus
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Tambah Pengurus Baru</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label>Jabatan</Label>
                                <Select>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Pilih jabatan" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="DIREKTUR">Direktur</SelectItem>
                                    <SelectItem value="BENDAHARA">Bendahara</SelectItem>
                                    <SelectItem value="SEKRETARIS">Sekretaris</SelectItem>
                                    <SelectItem value="LAINNYA">Lainnya</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label>Nama Lengkap</Label>
                                <Input placeholder="Nama pengurus" />
                              </div>
                              <div className="space-y-2">
                                <Label>NIP (Opsional)</Label>
                                <Input placeholder="Nomor Induk Pegawai" />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Periode Mulai</Label>
                                  <Input type="month" />
                                </div>
                                <div className="space-y-2">
                                  <Label>Periode Selesai</Label>
                                  <Input type="month" />
                                </div>
                              </div>
                              <Button className="w-full">Simpan Pengurus</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockPengurus.map((pengurus) => (
                          <div key={pengurus.id} className="flex items-start justify-between p-4 border rounded-lg">
                            <div className="flex items-start gap-4">
                              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-sm font-semibold">
                                  {pengurus.nama.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold">{pengurus.nama}</h4>
                                  <Badge variant="outline">{pengurus.jabatan}</Badge>
                                </div>
                                {pengurus.nip && (
                                  <p className="text-sm text-muted-foreground">NIP: {pengurus.nip}</p>
                                )}
                                {pengurus.periodeMulai && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Periode: {formatDate(pengurus.periodeMulai + '-01')} - {pengurus.periodeSelesai ? formatDate(pengurus.periodeSelesai + '-01') : 'Sekarang'}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="legalitas" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Data Legalitas</CardTitle>
                          <CardDescription>Dokumen legalitas BUMDes</CardDescription>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm">
                              <Plus className="mr-2 h-4 w-4" />
                              Tambah Legalitas
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Tambah Dokumen Legalitas</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label>Jenis Dokumen</Label>
                                <Select>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Pilih jenis" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="NPWP">NPWP</SelectItem>
                                    <SelectItem value="REGISTRASI">Nomor Registrasi</SelectItem>
                                    <SelectItem value="SIUP">SIUP</SelectItem>
                                    <SelectItem value="NIB">NIB</SelectItem>
                                    <SelectItem value="LAINNYA">Lainnya</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label>Nomor Dokumen</Label>
                                <Input placeholder="Nomor dokumen" />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Tanggal Terbit</Label>
                                  <Input type="date" />
                                </div>
                                <div className="space-y-2">
                                  <Label>Tanggal Berlaku</Label>
                                  <Input type="date" />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label>Upload File (Opsional)</Label>
                                <Input type="file" />
                              </div>
                              <Button className="w-full">Simpan Legalitas</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockLegalitas.map((legal) => (
                          <div key={legal.id} className="flex items-start justify-between p-4 border rounded-lg">
                            <div className="flex items-start gap-4">
                              <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                <FileSignature className="h-6 w-6 text-blue-600" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold">{legal.jenis}</h4>
                                </div>
                                <p className="text-sm font-medium">{legal.nomor}</p>
                                {legal.tanggalTerbit && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    Terbit: {formatDate(legal.tanggalTerbit)}
                                  </p>
                                )}
                                {legal.tanggalBerlaku && (
                                  <p className="text-xs text-muted-foreground">
                                    Berlaku: {legal.tanggalBerlaku === 'Seumur Hidup' ? 'Seumur Hidup' : formatDate(legal.tanggalBerlaku)}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              © 2024 Sistem Keuangan BUMDes. Sesuai Standar Kementerian Desa.
            </p>
            <p className="text-sm text-muted-foreground">
              Version 1.0.0
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

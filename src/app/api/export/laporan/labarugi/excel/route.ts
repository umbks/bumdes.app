import { NextRequest, NextResponse } from 'next/server'
import * as XLSX from 'xlsx'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const periode = searchParams.get('periode') || '2024-01'

    // Mock data Laporan Laba Rugi
    const labaRugiData = [
      { uraian: 'PENDAPATAN', nilai: 0, isHeader: true },
      { uraian: '  Pendapatan Usaha Ternak', nilai: 25000000, isHeader: false },
      { uraian: '  Pendapatan Usaha Katering', nilai: 12000000, isHeader: false },
      { uraian: '  Pendapatan Sewa Molen', nilai: 3000000, isHeader: false },
      { uraian: '  Pendapatan Lain-lain', nilai: 10000000, isHeader: false },
      { uraian: 'Total Pendapatan', nilai: 50000000, isHeader: true, isBold: true },
      { uraian: '', nilai: 0, isHeader: false, isEmpty: true },
      { uraian: 'BEBAN', nilai: 0, isHeader: true },
      { uraian: '  Beban Tenaga Kerja', nilai: 20000000, isHeader: false },
      { uraian: '  Beban Pembelian', nilai: 13000000, isHeader: false },
      { uraian: '  Beban Operasional', nilai: 5000000, isHeader: false },
      { uraian: 'Total Beban', nilai: 38000000, isHeader: true, isBold: true },
      { uraian: '', nilai: 0, isHeader: false, isEmpty: true },
      { uraian: 'LABA/RUGI BERSIH', nilai: 12000000, isHeader: true, isBold: true, isTotal: true },
    ]

    // Format data untuk Excel
    const excelData = labaRugiData.map((item: any, index: number) => ({
      'No': item.isEmpty ? '' : index + 1,
      'Uraian': item.uraian,
      'Nilai (Rp)': item.nilai,
    }))

    // Buat workbook
    const wb = XLSX.utils.book_new()

    // Buat worksheet
    const ws = XLSX.utils.json_to_sheet(excelData)

    // Atur lebar kolom
    ws['!cols'] = [
      { wch: 5 },   // No
      { wch: 50 },  // Uraian
      { wch: 25 },  // Nilai
    ]

    // Tambahkan worksheet ke workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Laba Rugi')

    // Generate buffer
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' })

    // Nama file
    const fileName = `Laporan-Laba-Rugi-${periode}.xlsx`

    // Return response
    return new NextResponse(excelBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${fileName}"`,
      },
    })
  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json(
      { error: 'Gagal mengekspor data' },
      { status: 500 }
    )
  }
}

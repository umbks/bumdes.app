import { NextRequest, NextResponse } from 'next/server'
import * as XLSX from 'xlsx'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const periode = searchParams.get('periode') || '2024-01'

    // Mock data Neraca
    const asetData = [
      { uraian: 'ASET', nilai: 0, isHeader: true },
      { uraian: '  Kas Tunai', nilai: 40000000, isHeader: false },
      { uraian: '  Kas di Bank', nilai: 174950000, isHeader: false },
      { uraian: '  Kas Kecil', nilai: 5000000, isHeader: false },
      { uraian: '  Piutang Usaha', nilai: 25000000, isHeader: false },
      { uraian: '  Persediaan Barang', nilai: 30000000, isHeader: false },
      { uraian: '  Tanah', nilai: 200000000, isHeader: false },
      { uraian: '  Bangunan', nilai: 350000000, isHeader: false },
      { uraian: '  Akumulasi Penyusutan', nilai: -50000000, isHeader: false },
      { uraian: '  Peralatan', nilai: 75000000, isHeader: false },
      { uraian: 'TOTAL ASET', nilai: 880000000, isHeader: true, isBold: true },
    ]

    const kewajibanData = [
      { uraian: 'KEWAJIBAN', nilai: 0, isHeader: true },
      { uraian: '  Hutang Usaha', nilai: 45000000, isHeader: false },
      { uraian: '  Hutang Bank', nilai: 100000000, isHeader: false },
      { uraian: '  Utang Gaji', nilai: 15000000, isHeader: false },
      { uraian: 'TOTAL KEWAJIBAN', nilai: 160000000, isHeader: true, isBold: true },
    ]

    const ekuitasData = [
      { uraian: 'EKUITAS', nilai: 0, isHeader: true },
      { uraian: '  Modal Desa', nilai: 500000000, isHeader: false },
      { uraian: '  Laba Ditahan', nilai: 125000000, isHeader: false },
      { uraian: '  Laba Berjalan', nilai: 95000000, isHeader: false },
      { uraian: 'TOTAL EKUITAS', nilai: 720000000, isHeader: true, isBold: true },
      { uraian: 'TOTAL KEWAJIBAN & EKUITAS', nilai: 880000000, isHeader: true, isBold: true, isTotal: true },
    ]

    // Buat workbook
    const wb = XLSX.utils.book_new()

    // Buat worksheet untuk Aset
    const asetWs = XLSX.utils.json_to_sheet(asetData.map((item, index) => ({
      'No': index + 1,
      'Uraian': item.uraian,
      'Nilai (Rp)': item.nilai,
    })))
    asetWs['!cols'] = [{ wch: 5 }, { wch: 40 }, { wch: 25 }]
    XLSX.utils.book_append_sheet(wb, asetWs, 'Aset')

    // Buat worksheet untuk Kewajiban
    const kewajibanWs = XLSX.utils.json_to_sheet(kewajibanData.map((item, index) => ({
      'No': index + 1,
      'Uraian': item.uraian,
      'Nilai (Rp)': item.nilai,
    })))
    kewajibanWs['!cols'] = [{ wch: 5 }, { wch: 40 }, { wch: 25 }]
    XLSX.utils.book_append_sheet(wb, kewajibanWs, 'Kewajiban')

    // Buat worksheet untuk Ekuitas
    const ekuitasWs = XLSX.utils.json_to_sheet(ekuitasData.map((item, index) => ({
      'No': index + 1,
      'Uraian': item.uraian,
      'Nilai (Rp)': item.nilai,
    })))
    ekuitasWs['!cols'] = [{ wch: 5 }, { wch: 40 }, { wch: 25 }]
    XLSX.utils.book_append_sheet(wb, ekuitasWs, 'Ekuitas')

    // Generate buffer
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' })

    // Nama file
    const fileName = `Neraca-${periode}.xlsx`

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

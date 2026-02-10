import { NextRequest, NextResponse } from 'next/server'
import * as XLSX from 'xlsx'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const unitUsaha = searchParams.get('unitUsaha') || 'INDUK'
    const periode = searchParams.get('periode') || '2024-01'

    // Mock data - nanti akan diambil dari database
    const mockData: any = {
      INDUK: [
        { no: 1, tanggal: '01/01/2024', noBukti: 'SA-001', keterangan: 'Saldo Awal', debit: 50000000, kredit: 0, saldo: 50000000 },
        { no: 2, tanggal: '15/01/2024', noBukti: 'BG-001', keterangan: 'Pembayaran Gaji', debit: 0, kredit: 20000000, saldo: 30000000 },
        { no: 3, tanggal: '20/01/2024', noBukti: 'DV-001', keterangan: 'Penerimaan Dividen', debit: 10000000, kredit: 0, saldo: 40000000 },
      ],
      TERNAK: [
        { no: 1, tanggal: '01/01/2024', noBukti: 'SA-002', keterangan: 'Saldo Awal', debit: 30000000, kredit: 0, saldo: 30000000 },
        { no: 2, tanggal: '10/01/2024', noBukti: 'PP-001', keterangan: 'Pembelian Pakan', debit: 0, kredit: 5000000, saldo: 25000000 },
        { no: 3, tanggal: '25/01/2024', noBukti: 'PH-001', keterangan: 'Penjualan Hasil', debit: 15000000, kredit: 0, saldo: 40000000 },
      ],
      MOLEN: [
        { no: 1, tanggal: '01/01/2024', noBukti: 'SA-003', keterangan: 'Saldo Awal', debit: 20000000, kredit: 0, saldo: 20000000 },
        { no: 2, tanggal: '12/01/2024', noBukti: 'SM-001', keterangan: 'Sewa Molen', debit: 3000000, kredit: 0, saldo: 23000000 },
      ],
      KATERING: [
        { no: 1, tanggal: '01/01/2024', noBukti: 'SA-004', keterangan: 'Saldo Awal', debit: 25000000, kredit: 0, saldo: 25000000 },
        { no: 2, tanggal: '18/01/2024', noBukti: 'PB-001', keterangan: 'Pembelian Bahan', debit: 0, kredit: 8000000, saldo: 17000000 },
        { no: 3, tanggal: '22/01/2024', noBukti: 'PK-001', keterangan: 'Pendapatan Katering', debit: 12000000, kredit: 0, saldo: 29000000 },
      ],
      BANK: [
        { no: 1, tanggal: '01/01/2024', noBukti: 'SA-005', keterangan: 'Saldo Awal', debit: 150000000, kredit: 0, saldo: 150000000 },
        { no: 2, tanggal: '05/01/2024', noBukti: 'ST-001', keterangan: 'Setoran Tunai', debit: 25000000, kredit: 0, saldo: 175000000 },
        { no: 3, tanggal: '30/01/2024', noBukti: 'BA-001', keterangan: 'Biaya Admin Bank', debit: 0, kredit: 50000, saldo: 174950000 },
      ],
    }

    const transactions = mockData[unitUsaha] || []

    // Format data untuk Excel
    const excelData = transactions.map((item: any) => ({
      'No': item.no,
      'Tanggal': item.tanggal,
      'No. Bukti': item.noBukti,
      'Keterangan': item.keterangan,
      'Debit': item.debit,
      'Kredit': item.kredit,
      'Saldo': item.saldo,
    }))

    // Buat workbook
    const wb = XLSX.utils.book_new()

    // Buat worksheet
    const ws = XLSX.utils.json_to_sheet(excelData)

    // Atur lebar kolom
    ws['!cols'] = [
      { wch: 5 },   // No
      { wch: 15 },  // Tanggal
      { wch: 15 },  // No. Bukti
      { wch: 40 },  // Keterangan
      { wch: 20 },  // Debit
      { wch: 20 },  // Kredit
      { wch: 20 },  // Saldo
    ]

    // Tambahkan worksheet ke workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Buku Kas')

    // Generate buffer
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' })

    // Nama file
    const fileName = `Buku-Kas-${unitUsaha}-${periode}.xlsx`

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

import { NextRequest, NextResponse } from 'next/server'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const periode = searchParams.get('periode') || '2024-01'

    // Buat PDF
    const doc = new jsPDF()

    // Judul
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('BADAN USAHA MILIK DESA', 105, 20, { align: 'center' })
    doc.setFontSize(14)
    doc.text('BUMDes Maju Sejahtera', 105, 28, { align: 'center' })

    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text('Desa Suka Makmur, Kec. Cibinong, Kab. Bogor', 105, 36, { align: 'center' })

    // Judul Laporan
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('NERACA (BALANCE SHEET)', 105, 50, { align: 'center' })
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text(`Per 31 Januari 2024`, 105, 58, { align: 'center' })

    // Data Tabel Aset
    const asetData = [
      ['ASET', ''],
      ['  Kas Tunai', 'Rp 40.000.000'],
      ['  Kas di Bank', 'Rp 174.950.000'],
      ['  Kas Kecil', 'Rp 5.000.000'],
      ['  Piutang Usaha', 'Rp 25.000.000'],
      ['  Persediaan Barang', 'Rp 30.000.000'],
      ['  Tanah', 'Rp 200.000.000'],
      ['  Bangunan', 'Rp 350.000.000'],
      ['  Akumulasi Penyusutan', '(Rp 50.000.000)'],
      ['  Peralatan', 'Rp 75.000.000'],
      ['', ''],
      ['TOTAL ASET', 'Rp 880.000.000'],
    ]

    // Buat tabel Aset
    autoTable(doc, {
      startY: 70,
      head: [['Uraian', 'Nilai']],
      body: asetData,
      theme: 'grid',
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [59, 130, 246],
        textColor: 255,
        fontStyle: 'bold',
      },
      columnStyles: {
        0: { cellWidth: 100 },
        1: { cellWidth: 70, halign: 'right' },
      },
      didParseCell: function (data) {
        const text = data.cell.raw[0] as string
        if (text === 'ASET' || text === 'TOTAL ASET') {
          data.cell.styles.fontStyle = 'bold'
        }
        if (text === 'TOTAL ASET') {
          data.cell.styles.fillColor = [59, 130, 246]
          data.cell.styles.textColor = 255
        }
      },
    })

    // Data Tabel Kewajiban & Ekuitas
    const keData = [
      ['KEWAJIBAN', ''],
      ['  Hutang Usaha', 'Rp 45.000.000'],
      ['  Hutang Bank', 'Rp 100.000.000'],
      ['  Utang Gaji', 'Rp 15.000.000'],
      ['', ''],
      ['TOTAL KEWAJIBAN', 'Rp 160.000.000'],
      ['', ''],
      ['EKUITAS', ''],
      ['  Modal Desa', 'Rp 500.000.000'],
      ['  Laba Ditahan', 'Rp 125.000.000'],
      ['  Laba Berjalan', 'Rp 95.000.000'],
      ['', ''],
      ['TOTAL EKUITAS', 'Rp 720.000.000'],
      ['', ''],
      ['TOTAL KEWAJIBAN & EKUITAS', 'Rp 880.000.000'],
    ]

    // Buat tabel Kewajiban & Ekuitas
    const yPos = (doc as any).lastAutoTable.finalY + 10
    autoTable(doc, {
      startY: yPos,
      head: [['Uraian', 'Nilai']],
      body: keData,
      theme: 'grid',
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [59, 130, 246],
        textColor: 255,
        fontStyle: 'bold',
      },
      columnStyles: {
        0: { cellWidth: 100 },
        1: { cellWidth: 70, halign: 'right' },
      },
      didParseCell: function (data) {
        const text = data.cell.raw[0] as string
        if (text === 'KEWAJIBAN' ||
            text === 'EKUITAS' ||
            text === 'TOTAL KEWAJIBAN' ||
            text === 'TOTAL EKUITAS' ||
            text === 'TOTAL KEWAJIBAN & EKUITAS') {
          data.cell.styles.fontStyle = 'bold'
        }
        if (text === 'TOTAL KEWAJIBAN & EKUITAS') {
          data.cell.styles.fillColor = [59, 130, 246]
          data.cell.styles.textColor = 255
        }
      },
    })

    // Tanda tangan
    const finalY = (doc as any).lastAutoTable.finalY + 30
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')

    // Direktur
    doc.text('Mengetahui,', 35, finalY)
    doc.text('', 35, finalY + 50)
    doc.setFont('helvetica', 'bold')
    doc.text('Direktur BUMDes', 35, finalY + 55)
    doc.setFont('helvetica', 'normal')
    doc.text('Ahmad Fauzi', 35, finalY + 62)

    // Bendahara
    const date = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
    doc.text(date, 130, finalY)
    doc.text('', 130, finalY + 50)
    doc.setFont('helvetica', 'bold')
    doc.text('Bendahara BUMDes', 130, finalY + 55)
    doc.setFont('helvetica', 'normal')
    doc.text('Siti Rahayu', 130, finalY + 62)

    // Generate buffer
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'))

    // Nama file
    const fileName = `Neraca-${periode}.pdf`

    // Return response
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
      },
    })
  } catch (error) {
    console.error('Export PDF error:', error)
    return NextResponse.json(
      { error: 'Gagal mengekspor PDF' },
      { status: 500 }
    )
  }
}

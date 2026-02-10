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
    doc.text('LAPORAN LABA RUGI', 105, 50, { align: 'center' })
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text(`Untuk periode yang berakhir 31 Januari 2024`, 105, 58, { align: 'center' })

    // Data Tabel
    const tableData = [
      ['PENDAPATAN', ''],
      ['  Pendapatan Usaha Ternak', 'Rp 25.000.000'],
      ['  Pendapatan Usaha Katering', 'Rp 12.000.000'],
      ['  Pendapatan Sewa Molen', 'Rp 3.000.000'],
      ['  Pendapatan Lain-lain', 'Rp 10.000.000'],
      ['', ''],
      ['Total Pendapatan', 'Rp 50.000.000'],
      ['', ''],
      ['BEBAN', ''],
      ['  Beban Tenaga Kerja', 'Rp 20.000.000'],
      ['  Beban Pembelian', 'Rp 13.000.000'],
      ['  Beban Operasional', 'Rp 5.000.000'],
      ['', ''],
      ['Total Beban', 'Rp 38.000.000'],
      ['', ''],
      ['LABA/RUGI BERSIH', 'Rp 12.000.000'],
    ]

    // Buat tabel
    autoTable(doc, {
      startY: 70,
      head: [['Uraian', 'Nilai']],
      body: tableData,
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
        // Bold untuk header, total, dan laba/rugi bersih
        const text = data.cell.raw[0] as string
        if (text === 'PENDAPATAN' ||
            text === 'BEBAN' ||
            text === 'Total Pendapatan' ||
            text === 'Total Beban' ||
            text === 'LABA/RUGI BERSIH') {
          data.cell.styles.fontStyle = 'bold'
        }

        // Highlight laba/rugi bersih
        if (text === 'LABA/RUGI BERSIH') {
          data.cell.styles.fillColor = [34, 197, 94]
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
    const fileName = `Laporan-Laba-Rugi-${periode}.pdf`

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

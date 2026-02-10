import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Ambil semua COA
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const kategori = searchParams.get('kategori')
    const tipe = searchParams.get('tipe')

    const where: any = {}
    if (kategori) {
      where.kategori = kategori
    }
    if (tipe) {
      where.tipe = tipe
    }

    const coa = await db.chartOfAccount.findMany({
      where,
      orderBy: { kode: 'asc' },
      include: {
        saldoAwal: true
      }
    })

    return NextResponse.json(coa)
  } catch (error) {
    console.error('Error fetching COA:', error)
    return NextResponse.json(
      { error: 'Gagal mengambil data COA' },
      { status: 500 }
    )
  }
}

// POST - Tambah COA baru
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const coa = await db.chartOfAccount.create({
      data: {
        kode: body.kode,
        nama: body.nama,
        kategori: body.kategori,
        subKategori: body.subKategori || null,
        tipe: body.tipe || 'DETAIL',
        level: body.level || 1,
        kodeInduk: body.kodeInduk || null
      }
    })

    return NextResponse.json(coa, { status: 201 })
  } catch (error) {
    console.error('Error creating COA:', error)
    return NextResponse.json(
      { error: 'Gagal menambahkan COA baru' },
      { status: 500 }
    )
  }
}

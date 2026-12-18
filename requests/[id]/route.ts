import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

// 3) แสดงข้อมูลตาม id (GET /api/requests/[id])
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const query = 'SELECT * FROM university_requests WHERE id = ?';
    const results: any = await executeQuery(query, [id]);

    if (!Array.isArray(results) || results.length === 0) {
      return NextResponse.json({ message: 'ไม่พบข้อมูลคำร้องที่ระบุ' }, { status: 404 });
    }

    return NextResponse.json(results[0], { status: 200 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ message: 'Error fetching data' }, { status: 500 });
  }
}
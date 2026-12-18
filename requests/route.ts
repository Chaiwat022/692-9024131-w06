import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

// 2) แสดงข้อมูลทั้งหมด (GET /api/requests)
export async function GET() {
  try {
    const query = 'SELECT * FROM university_requests ORDER BY id DESC';
    const results = await executeQuery(query);
    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ message: 'Error fetching data' }, { status: 500 });
  }
}

// 1) บันทึกข้อมูล (POST /api/requests)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      student_id,
      full_name,
      faculty,
      major,
      phone,
      subject,
      detail,
      request_date,
    } = body;

    // ตรวจสอบข้อมูลที่จำเป็น
    if (!student_id || !full_name || !faculty || !major || !phone || !subject || !detail || !request_date) {
      return NextResponse.json(
        { message: 'กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน' },
        { status: 400 }
      );
    }

    const query = `
      INSERT INTO university_requests 
      (student_id, full_name, faculty, major, phone, subject, detail, request_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'รอดำเนินการ')
    `;

    const result: any = await executeQuery(query, [
      student_id,
      full_name,
      faculty,
      major,
      phone,
      subject,
      detail,
      request_date,
    ]);

    return NextResponse.json(
      {
        message: 'บันทึกคำร้องเรียบร้อยแล้ว',
        id: result.insertId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ message: 'Error saving data' }, { status: 500 });
  }
}
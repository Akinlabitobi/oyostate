import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer } from '@/lib/auth';

export async function POST(request: Request) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { attendanceRecords, markedBy } = body;
    // attendanceRecords: [{ userId, unitCommandId, date, status, time, remarks }]

    const attendance = await prisma.attendance.createMany({
      data: attendanceRecords.map((record: any) => ({
        ...record,
        date: new Date(record.date),
        markedBy,
      })),
    });

    return NextResponse.json(
      { message: 'Attendance marked successfully', count: attendance.count },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error marking attendance:', error);
    return NextResponse.json(
      { error: 'Failed to mark attendance' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const unitCommandId = searchParams.get('unitCommandId');
    const userId = searchParams.get('userId');

    const where: any = {};
    if (date) where.date = new Date(date);
    if (unitCommandId) where.unitCommandId = unitCommandId;
    if (userId) where.userId = userId;

    const attendance = await prisma.attendance.findMany({
      where,
      include: {
        user: {
          select: {
            fullName: true,
            membershipId: true,
            rank: true,
          },
        },
        unitCommand: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });

    return NextResponse.json({ attendance });
  } catch (error) {
    console.error('Error fetching attendance:', error);
    return NextResponse.json(
      { error: 'Failed to fetch attendance' },
      { status: 500 }
    );
  }
}

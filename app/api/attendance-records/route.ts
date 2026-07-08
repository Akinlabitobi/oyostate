import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch attendance records
export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const unitCommand = searchParams.get('unitCommand');
    const meetingType = searchParams.get('meetingType');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    
    const where: any = {};
    
    if (userId) where.userId = userId;
    if (unitCommand) where.unitCommand = unitCommand;
    if (meetingType) where.meetingType = meetingType;
    if (startDate || endDate) {
      where.meetingDate = {};
      if (startDate) where.meetingDate.gte = new Date(startDate);
      if (endDate) where.meetingDate.lte = new Date(endDate);
    }

    const attendanceRecords = await prisma.attendanceRecord.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            phone: true,
            rank: true,
            areaCommand: true,
            unitCommand: {
              select: {
                name: true
              }
            }
          }
        }
      },
      orderBy: {
        meetingDate: 'desc'
      }
    });

    return NextResponse.json(attendanceRecords);
  } catch (error: any) {
    console.error('Error fetching attendance records:', error);
    return NextResponse.json(
      { error: 'Failed to fetch attendance records' },
      { status: 500 }
    );
  }
}

// POST - Create new attendance record
export async function POST(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const {
      userId,
      memberName,
      areaCommand,
      unitCommand,
      meetingType,
      meetingDate,
      status,
      markedBy,
      remarks
    } = body;

    // Validation
    if (!userId || !memberName || !unitCommand || !meetingType || !meetingDate || !status || !markedBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const attendanceRecord = await prisma.attendanceRecord.create({
      data: {
        userId,
        memberName,
        areaCommand,
        unitCommand,
        meetingType,
        meetingDate: new Date(meetingDate),
        status,
        markedBy,
        remarks
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            phone: true,
            rank: true,
          }
        }
      }
    });

    return NextResponse.json(attendanceRecord, { status: 201 });
  } catch (error: any) {
    console.error('Error creating attendance record:', error);
    return NextResponse.json(
      { error: 'Failed to create attendance record' },
      { status: 500 }
    );
  }
}

// POST - Bulk create attendance records
export async function PUT(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { records } = body;

    if (!Array.isArray(records) || records.length === 0) {
      return NextResponse.json(
        { error: 'Invalid or empty records array' },
        { status: 400 }
      );
    }

    const createdRecords = await prisma.$transaction(
      records.map((record: any) => 
        prisma.attendanceRecord.create({
          data: {
            userId: record.userId,
            memberName: record.memberName,
            areaCommand: record.areaCommand,
            unitCommand: record.unitCommand,
            meetingType: record.meetingType,
            meetingDate: new Date(record.meetingDate),
            status: record.status,
            markedBy: record.markedBy,
            remarks: record.remarks
          }
        })
      )
    );

    return NextResponse.json(createdRecords, { status: 201 });
  } catch (error: any) {
    console.error('Error creating attendance records:', error);
    return NextResponse.json(
      { error: 'Failed to create attendance records' },
      { status: 500 }
    );
  }
}

// PATCH - Update attendance record
export async function PATCH(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required field: id' },
        { status: 400 }
      );
    }

    if (updateData.meetingDate) {
      updateData.meetingDate = new Date(updateData.meetingDate);
    }

    const attendanceRecord = await prisma.attendanceRecord.update({
      where: { id },
      data: {
        ...updateData,
        updatedAt: new Date()
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            phone: true,
          }
        }
      }
    });

    return NextResponse.json(attendanceRecord);
  } catch (error: any) {
    console.error('Error updating attendance record:', error);
    return NextResponse.json(
      { error: 'Failed to update attendance record' },
      { status: 500 }
    );
  }
}

// DELETE - Delete attendance record
export async function DELETE(request: NextRequest) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    await prisma.attendanceRecord.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Attendance record deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting attendance record:', error);
    return NextResponse.json(
      { error: 'Failed to delete attendance record' },
      { status: 500 }
    );
  }
}

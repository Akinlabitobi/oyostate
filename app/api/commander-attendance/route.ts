import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch attendance records for a commander
export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    const records = await prisma.commanderAttendance.findMany({
      where: { userId },
      orderBy: { meetingDate: 'desc' },
      include: {
        user: {
          select: {
            fullName: true,
            areaCommand: true,
            unitCommand: true,
            position: true
          }
        }
      }
    });

    return NextResponse.json(records);
  } catch (error) {
    console.error('Error fetching attendance records:', error);
    return NextResponse.json({ error: 'Failed to fetch attendance records' }, { status: 500 });
  }
}

// POST - Create new attendance record
export async function POST(request: Request) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { 
      userId, 
      areaCommand, 
      unitCommand, 
      position,
      meetingDate, 
      meetingType, 
      location, 
      notes, 
      presentMembers 
    } = body;

    if (!userId || !meetingDate || !meetingType || !location) {
      return NextResponse.json({ 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    const record = await prisma.commanderAttendance.create({
      data: {
        userId,
        areaCommand,
        unitCommand,
        position,
        meetingDate: new Date(meetingDate),
        meetingType,
        location,
        notes,
        presentMembers,
        totalPresent: presentMembers?.length || 0
      }
    });

    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    console.error('Error creating attendance record:', error);
    return NextResponse.json({ error: 'Failed to create attendance record' }, { status: 500 });
  }
}

// DELETE - Delete attendance record
export async function DELETE(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Record ID required' }, { status: 400 });
    }

    await prisma.commanderAttendance.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Attendance record deleted successfully' });
  } catch (error) {
    console.error('Error deleting attendance record:', error);
    return NextResponse.json({ error: 'Failed to delete attendance record' }, { status: 500 });
  }
}

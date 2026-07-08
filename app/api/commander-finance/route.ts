import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch finance contributions for a commander
export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    const records = await prisma.commanderFinance.findMany({
      where: { userId },
      orderBy: { contributionDate: 'desc' },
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
    console.error('Error fetching finance records:', error);
    return NextResponse.json({ error: 'Failed to fetch finance records' }, { status: 500 });
  }
}

// POST - Create new finance contribution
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
      contributionDate, 
      contributionType, 
      amount, 
      purpose, 
      description 
    } = body;

    if (!userId || !contributionDate || !contributionType || !amount || !purpose) {
      return NextResponse.json({ 
        error: 'Missing required fields' 
      }, { status: 400 });
    }

    const record = await prisma.commanderFinance.create({
      data: {
        userId,
        areaCommand,
        unitCommand,
        position,
        contributionDate: new Date(contributionDate),
        contributionType,
        amount: parseFloat(amount),
        purpose,
        description
      }
    });

    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    console.error('Error creating finance record:', error);
    return NextResponse.json({ error: 'Failed to create finance record' }, { status: 500 });
  }
}

// DELETE - Delete finance record
export async function DELETE(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Record ID required' }, { status: 400 });
    }

    await prisma.commanderFinance.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Finance record deleted successfully' });
  } catch (error) {
    console.error('Error deleting finance record:', error);
    return NextResponse.json({ error: 'Failed to delete finance record' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch donations
export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const areaCommand = searchParams.get('areaCommand');
    const unitCommand = searchParams.get('unitCommand');
    const type = searchParams.get('type'); // CASH, MATERIALS, EQUIPMENT, SERVICES, OTHER
    
    const where: any = {};
    
    if (userId) where.userId = userId;
    if (areaCommand) where.areaCommand = areaCommand;
    if (unitCommand) where.unitCommand = unitCommand;
    if (type) where.type = type;

    const donations = await prisma.donation.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            phone: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Hide donor details for anonymous donations
    const processedDonations = donations.map((donation: any) => {
      if (donation.anonymous) {
        return {
          ...donation,
          donorName: 'Anonymous',
          donorPhone: null,
          donorEmail: null,
          user: null
        };
      }
      return donation;
    });

    return NextResponse.json(processedDonations);
  } catch (error: any) {
    console.error('Error fetching donations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch donations' },
      { status: 500 }
    );
  }
}

// POST - Create new donation record
export async function POST(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const {
      userId,
      donorName,
      donorPhone,
      donorEmail,
      amount,
      type,
      description,
      purpose,
      areaCommand,
      unitCommand,
      anonymous,
      receiptNumber,
      recordedBy
    } = body;

    // Validation
    if (!donorName || !amount || !type || !recordedBy) {
      return NextResponse.json(
        { error: 'Missing required fields: donorName, amount, type, recordedBy' },
        { status: 400 }
      );
    }

    const donation = await prisma.donation.create({
      data: {
        userId: userId || null,
        donorName,
        donorPhone,
        donorEmail,
        amount: parseFloat(amount),
        type,
        description: description || '',
        purpose,
        areaCommand,
        unitCommand,
        anonymous: anonymous || false,
        receiptNumber,
        recordedBy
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

    return NextResponse.json(donation, { status: 201 });
  } catch (error: any) {
    console.error('Error creating donation:', error);
    return NextResponse.json(
      { error: 'Failed to create donation' },
      { status: 500 }
    );
  }
}

// PATCH - Update donation record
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

    // Convert amount to float if provided
    if (updateData.amount) {
      updateData.amount = parseFloat(updateData.amount);
    }

    const donation = await prisma.donation.update({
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

    return NextResponse.json(donation);
  } catch (error: any) {
    console.error('Error updating donation:', error);
    return NextResponse.json(
      { error: 'Failed to update donation' },
      { status: 500 }
    );
  }
}

// DELETE - Delete donation record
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

    await prisma.donation.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Donation deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting donation:', error);
    return NextResponse.json(
      { error: 'Failed to delete donation' },
      { status: 500 }
    );
  }
}

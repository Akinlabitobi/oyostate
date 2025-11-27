import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET - Fetch finance records
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const areaCommand = searchParams.get('areaCommand');
    const unitCommand = searchParams.get('unitCommand');
    const type = searchParams.get('type'); // INCOME or EXPENSE
    const status = searchParams.get('status'); // PENDING, APPROVED, REJECTED
    
    const where: any = {};
    
    if (userId) where.userId = userId;
    if (areaCommand) where.areaCommand = areaCommand;
    if (unitCommand) where.unitCommand = unitCommand;
    if (type) where.type = type;
    if (status) where.status = status;

    const financeRecords = await prisma.financeRecord.findMany({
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

    return NextResponse.json(financeRecords);
  } catch (error: any) {
    console.error('Error fetching finance records:', error);
    return NextResponse.json(
      { error: 'Failed to fetch finance records' },
      { status: 500 }
    );
  }
}

// POST - Create new finance record
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      type,
      category,
      amount,
      description,
      userId,
      payerName,
      areaCommand,
      unitCommand,
      paymentMethod,
      referenceNumber,
      recordedBy,
      receiptNumber
    } = body;

    // Validation
    if (!type || !category || !amount || !description || !recordedBy) {
      return NextResponse.json(
        { error: 'Missing required fields: type, category, amount, description, recordedBy' },
        { status: 400 }
      );
    }

    const financeRecord = await prisma.financeRecord.create({
      data: {
        type,
        category,
        amount: parseFloat(amount),
        description,
        userId: userId || null,
        payerName,
        areaCommand,
        unitCommand,
        paymentMethod,
        referenceNumber,
        recordedBy,
        receiptNumber,
        status: 'PENDING'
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

    return NextResponse.json(financeRecord, { status: 201 });
  } catch (error: any) {
    console.error('Error creating finance record:', error);
    return NextResponse.json(
      { error: 'Failed to create finance record' },
      { status: 500 }
    );
  }
}

// PATCH - Update finance record (for approval/rejection)
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, approvedBy } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: 'Missing required fields: id, status' },
        { status: 400 }
      );
    }

    const updateData: any = {
      status,
      updatedAt: new Date()
    };

    if (status === 'APPROVED' && approvedBy) {
      updateData.approvedBy = approvedBy;
      updateData.approvedAt = new Date();
    }

    const financeRecord = await prisma.financeRecord.update({
      where: { id },
      data: updateData,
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

    return NextResponse.json(financeRecord);
  } catch (error: any) {
    console.error('Error updating finance record:', error);
    return NextResponse.json(
      { error: 'Failed to update finance record' },
      { status: 500 }
    );
  }
}

// DELETE - Delete finance record
export async function DELETE(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    await prisma.financeRecord.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Finance record deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting finance record:', error);
    return NextResponse.json(
      { error: 'Failed to delete finance record' },
      { status: 500 }
    );
  }
}

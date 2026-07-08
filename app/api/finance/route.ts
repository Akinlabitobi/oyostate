import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { FinanceType } from '@prisma/client';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch finance records
export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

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
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    console.log('Received finance record body:', body);
    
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

    // Validation - check for empty strings and undefined/null
    const typeStr = typeof type === 'string' ? type.trim() : '';
    const categoryStr = typeof category === 'string' ? category.trim() : '';
    const descriptionStr = typeof description === 'string' ? description.trim() : '';
    const recordedByStr = typeof recordedBy === 'string' ? recordedBy.trim() : '';
    
    if (!typeStr || !categoryStr || amount === undefined || amount === null || !descriptionStr || !recordedByStr) {
      const missing = [];
      if (!typeStr) missing.push('type');
      if (!categoryStr) missing.push('category');
      if (amount === undefined || amount === null) missing.push('amount');
      if (!descriptionStr) missing.push('description');
      if (!recordedByStr) missing.push('recordedBy');
      
      console.error('Missing finance fields:', missing, 'Received body:', body);
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    // Validate type is a valid FinanceType
    if (typeStr !== 'INCOME' && typeStr !== 'EXPENSE') {
      console.error('Invalid type:', typeStr);
      return NextResponse.json(
        { error: 'Type must be either INCOME or EXPENSE' },
        { status: 400 }
      );
    }

    // Validate amount is a valid number
    const parsedAmount = typeof amount === 'number' ? amount : parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      console.error('Invalid amount:', amount, 'parsed:', parsedAmount);
      return NextResponse.json(
        { error: 'Amount must be a valid number greater than 0' },
        { status: 400 }
      );
    }

    console.log('Creating finance record with validated data');
    
    const financeRecord = await prisma.financeRecord.create({
      data: {
        type: typeStr as FinanceType,
        category: categoryStr,
        amount: parsedAmount,
        description: descriptionStr,
        userId: userId || null,
        payerName: payerName || null,
        areaCommand: areaCommand || null,
        unitCommand: unitCommand || null,
        paymentMethod: paymentMethod || null,
        referenceNumber: referenceNumber || null,
        recordedBy: recordedByStr,
        receiptNumber: receiptNumber || null,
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

    console.log('Finance record created successfully:', financeRecord.id);
    return NextResponse.json(financeRecord, { status: 201 });
  } catch (error: any) {
    console.error('Error creating finance record:', error);
    console.error('Error details:', error.message, error.stack);
    return NextResponse.json(
      { error: `Failed to create finance record: ${error.message}` },
      { status: 500 }
    );
  }
}

// PATCH - Update finance record (for approval/rejection)
export async function PATCH(request: NextRequest) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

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

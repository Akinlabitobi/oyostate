import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch financial reports
export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const areaCommand = searchParams.get('areaCommand');
    const unitCommand = searchParams.get('unitCommand');
    const year = searchParams.get('year');
    const month = searchParams.get('month');
    
    const where: any = {};
    
    if (userId) where.userId = userId;
    if (areaCommand) where.areaCommand = areaCommand;
    if (unitCommand) where.unitCommand = unitCommand;
    if (year) where.year = parseInt(year);
    if (month) where.month = month;

    const financialReports = await prisma.financialReport.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            phone: true,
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
        createdAt: 'desc'
      }
    });

    return NextResponse.json(financialReports);
  } catch (error: any) {
    console.error('Error fetching financial reports:', error);
    return NextResponse.json(
      { error: 'Failed to fetch financial reports' },
      { status: 500 }
    );
  }
}

// POST - Create new financial report
export async function POST(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const {
      serialNumber,
      userId,
      memberName,
      areaCommand,
      unitCommand,
      monthlyDues,
      amountPaid,
      balance,
      debt,
      month,
      year,
      recordedBy,
      remarks
    } = body;

    // Validation
    if (!serialNumber || !userId || !memberName || !areaCommand || !unitCommand || 
        monthlyDues === undefined || amountPaid === undefined || 
        debt === undefined || !month || !year || !recordedBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Calculate balance automatically
    const calculatedBalance = parseFloat(monthlyDues) - parseFloat(amountPaid);

    // Check if serial number already exists
    const existing = await prisma.financialReport.findUnique({
      where: { serialNumber }
    });

    if (existing) {
      return NextResponse.json(
        { error: 'Serial number already exists' },
        { status: 409 }
      );
    }

    const financialReport = await prisma.financialReport.create({
      data: {
        serialNumber,
        userId,
        memberName,
        areaCommand,
        unitCommand,
        monthlyDues: parseFloat(monthlyDues),
        amountPaid: parseFloat(amountPaid),
        balance: calculatedBalance,
        debt: parseFloat(debt),
        month,
        year: parseInt(year),
        recordedBy,
        remarks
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

    return NextResponse.json(financialReport, { status: 201 });
  } catch (error: any) {
    console.error('Error creating financial report:', error);
    return NextResponse.json(
      { error: 'Failed to create financial report' },
      { status: 500 }
    );
  }
}

// PATCH - Update financial report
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

    // Convert numeric fields to proper types
    if (updateData.monthlyDues) updateData.monthlyDues = parseFloat(updateData.monthlyDues);
    if (updateData.amountPaid) updateData.amountPaid = parseFloat(updateData.amountPaid);
    if (updateData.debt) updateData.debt = parseFloat(updateData.debt);
    if (updateData.year) updateData.year = parseInt(updateData.year);
    
    // Calculate balance automatically if monthlyDues or amountPaid changed
    if (updateData.monthlyDues !== undefined || updateData.amountPaid !== undefined) {
      const currentReport = await prisma.financialReport.findUnique({ where: { id } });
      if (currentReport) {
        const dues = updateData.monthlyDues !== undefined ? updateData.monthlyDues : currentReport.monthlyDues;
        const paid = updateData.amountPaid !== undefined ? updateData.amountPaid : currentReport.amountPaid;
        updateData.balance = dues - paid;
      }
    }

    const financialReport = await prisma.financialReport.update({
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

    return NextResponse.json(financialReport);
  } catch (error: any) {
    console.error('Error updating financial report:', error);
    return NextResponse.json(
      { error: 'Failed to update financial report' },
      { status: 500 }
    );
  }
}

// DELETE - Delete financial report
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

    await prisma.financialReport.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Financial report deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting financial report:', error);
    return NextResponse.json(
      { error: 'Failed to delete financial report' },
      { status: 500 }
    );
  }
}

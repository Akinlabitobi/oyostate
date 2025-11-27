import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, reviewedBy, remarks } = body;

    const report = await prisma.report.update({
      where: { id },
      data: {
        status,
        reviewedBy,
        reviewedAt: new Date(),
        remarks,
      },
      include: {
        user: true,
      },
    });

    return NextResponse.json({ report });
  } catch (error) {
    console.error('Error updating report:', error);
    return NextResponse.json(
      { error: 'Failed to update report' },
      { status: 500 }
    );
  }
}

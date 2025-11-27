import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, reportType, title, description, location, date, participants, attachments } = body;

    const report = await prisma.report.create({
      data: {
        userId,
        reportType,
        title,
        description,
        location,
        date: new Date(date),
        participants: participants ? parseInt(participants) : undefined,
        attachments: attachments || [],
      },
      include: {
        user: {
          select: {
            fullName: true,
            membershipId: true,
            unitCommand: true,
          },
        },
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId,
        type: 'REPORT_SUBMIT',
        description: `Report submitted: ${title}`,
      },
    });

    return NextResponse.json(
      { message: 'Report submitted successfully', report },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating report:', error);
    return NextResponse.json(
      { error: 'Failed to create report' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const userId = searchParams.get('userId');

    const where: any = {};
    if (status) where.status = status;
    if (userId) where.userId = userId;

    const reports = await prisma.report.findMany({
      where,
      include: {
        user: {
          select: {
            fullName: true,
            membershipId: true,
            unitCommand: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ reports });
  } catch (error) {
    console.error('Error fetching reports:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reports' },
      { status: 500 }
    );
  }
}

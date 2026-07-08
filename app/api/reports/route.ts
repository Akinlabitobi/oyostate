import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function POST(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    console.log('Received report submission:', body);
    
    const { userId, reportType, title, description, location, date, participants, attachments } = body;

    // Validate required fields
    if (!userId || !reportType || !title || !description || !location || !date) {
      const missing = [];
      if (!userId) missing.push('userId');
      if (!reportType) missing.push('reportType');
      if (!title) missing.push('title');
      if (!description) missing.push('description');
      if (!location) missing.push('location');
      if (!date) missing.push('date');
      
      console.error('Missing required fields:', missing);
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    const reportData: any = {
      userId,
      reportType,
      title,
      description,
      location,
      date: new Date(date),
      attachments: attachments || [],
    };

    // Only add participants if provided and valid
    if (participants && participants.toString().trim() !== '') {
      reportData.participants = parseInt(participants.toString());
    }

    console.log('Creating report with data:', reportData);

    const report = await prisma.report.create({
      data: reportData,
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

    console.log('Report created successfully:', report.id);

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
  } catch (error: any) {
    console.error('Error creating report:', error);
    console.error('Error details:', error.message, error.stack);
    return NextResponse.json(
      { error: `Failed to create report: ${error.message}` },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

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

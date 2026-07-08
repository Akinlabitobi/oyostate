import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer } from '@/lib/auth';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;
    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            rank: true,
            position: true,
            areaCommand: true,
            unitCommand: {
              select: {
                name: true,
              },
            },
          },
        },
        replies: {
          include: {
            user: {
              select: {
                id: true,
                fullName: true,
                rank: true,
                position: true,
                role: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    if (!report) {
      return NextResponse.json(
        { error: 'Report not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ report });
  } catch (error) {
    console.error('Error fetching report details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch report details' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description, location, reportType } = body;

    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (location) updateData.location = location;
    if (reportType) updateData.reportType = reportType;

    const report = await prisma.report.update({
      where: { id },
      data: updateData,
      include: {
        user: {
          select: {
            fullName: true,
            membershipId: true,
          },
        },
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

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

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
        user: {
          select: {
            fullName: true,
            membershipId: true,
          },
        },
      },
    });

    // Log activity
    if (reviewedBy) {
      await prisma.activity.create({
        data: {
          userId: reviewedBy,
          type: 'REPORT_REVIEW',
          description: `Report ${status.toLowerCase()}: ${report.title}`,
        },
      });
    }

    return NextResponse.json({ report });
  } catch (error) {
    console.error('Error updating report:', error);
    return NextResponse.json(
      { error: 'Failed to update report' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;

    // Delete the report (replies will be cascade deleted)
    await prisma.report.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Report deleted successfully' });
  } catch (error) {
    console.error('Error deleting report:', error);
    return NextResponse.json(
      { error: 'Failed to delete report' },
      { status: 500 }
    );
  }
}

// POST endpoint for adding replies
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;
    const body = await request.json();
    const { userId, content } = body;

    if (!userId || !content) {
      return NextResponse.json(
        { error: 'Missing required fields: userId and content' },
        { status: 400 }
      );
    }

    // Verify report exists
    const report = await prisma.report.findUnique({
      where: { id },
    });

    if (!report) {
      return NextResponse.json(
        { error: 'Report not found' },
        { status: 404 }
      );
    }

    const reply = await prisma.reportReply.create({
      data: {
        reportId: id,
        userId,
        content,
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            rank: true,
            position: true,
            role: true,
          },
        },
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId,
        type: 'REPORT_REPLY',
        description: `Replied to report: ${report.title}`,
      },
    });

    return NextResponse.json({ reply }, { status: 201 });
  } catch (error) {
    console.error('Error creating reply:', error);
    return NextResponse.json(
      { error: 'Failed to create reply' },
      { status: 500 }
    );
  }
}

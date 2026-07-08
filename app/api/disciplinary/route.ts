import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

// GET - Fetch disciplinary actions
export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const actionType = searchParams.get('actionType'); // QUERY, WARNING, SUSPENSION, PUNISHMENT, DISMISSAL
    const status = searchParams.get('status'); // ACTIVE, RESOLVED, APPEALED, DISMISSED
    
    const where: any = {};
    
    if (userId) where.userId = userId;
    if (actionType) where.actionType = actionType;
    if (status) where.status = status;

    const disciplinaryActions = await prisma.disciplinaryAction.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            membershipId: true,
            phone: true,
            position: true,
            rank: true,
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

    return NextResponse.json(disciplinaryActions);
  } catch (error: any) {
    console.error('Error fetching disciplinary actions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch disciplinary actions' },
      { status: 500 }
    );
  }
}

// POST - Create new disciplinary action
export async function POST(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const {
      userId,
      actionType,
      offense,
      description,
      startDate,
      endDate,
      issuedBy,
      approvedBy,
      remarks
    } = body;

    // Validation
    if (!userId || !actionType || !offense || !issuedBy) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, actionType, offense, issuedBy' },
        { status: 400 }
      );
    }

    // Update user status based on action type
    let userStatus = 'ACTIVE';
    if (actionType === 'QUERY') {
      userStatus = 'UNDER_QUERY';
    } else if (actionType === 'PUNISHMENT') {
      userStatus = 'UNDER_PUNISHMENT';
    } else if (actionType === 'SUSPENSION') {
      userStatus = 'SUSPENDED';
    } else if (actionType === 'DISMISSAL') {
      userStatus = 'DISMISSED';
    }

    // Create disciplinary action and update user status in a transaction
    const result = await prisma.$transaction(async (tx: any) => {
      // Create the disciplinary action
      const disciplinaryAction = await tx.disciplinaryAction.create({
        data: {
          userId,
          actionType,
          offense,
          description: description || '',
          startDate: startDate ? new Date(startDate) : new Date(),
          endDate: endDate ? new Date(endDate) : null,
          issuedBy,
          approvedBy,
          remarks,
          status: 'ACTIVE'
        },
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              membershipId: true,
              phone: true,
              position: true,
              rank: true,
              areaCommand: true,
              unitCommand: {
                select: {
                  name: true
                }
              }
            }
          }
        }
      });

      // Update user status
      await tx.user.update({
        where: { id: userId },
        data: { status: userStatus as any }
      });

      return disciplinaryAction;
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    console.error('Error creating disciplinary action:', error);
    return NextResponse.json(
      { error: 'Failed to create disciplinary action' },
      { status: 500 }
    );
  }
}

// PATCH - Update disciplinary action (for resolution)
export async function PATCH(request: NextRequest) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { id, status, resolution, resolvedBy, remarks } = body;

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

    if (status === 'RESOLVED' && resolvedBy) {
      updateData.resolvedBy = resolvedBy;
      updateData.resolvedAt = new Date();
      updateData.resolution = resolution;
    }

    if (remarks) {
      updateData.remarks = remarks;
    }

    // If resolving the action, update user status back to ACTIVE
    const disciplinaryAction = await prisma.disciplinaryAction.findUnique({
      where: { id }
    });

    if (!disciplinaryAction) {
      return NextResponse.json(
        { error: 'Disciplinary action not found' },
        { status: 404 }
      );
    }

    const result = await prisma.$transaction(async (tx: any) => {
      // Update disciplinary action
      const updated = await tx.disciplinaryAction.update({
        where: { id },
        data: updateData,
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              membershipId: true,
              phone: true,
              position: true,
              rank: true,
              areaCommand: true,
              unitCommand: {
                select: {
                  name: true
                }
              }
            }
          }
        }
      });

      // If status is RESOLVED or DISMISSED, check if user has other active actions
      if (status === 'RESOLVED' || status === 'DISMISSED') {
        const activeActions = await tx.disciplinaryAction.findMany({
          where: {
            userId: disciplinaryAction.userId,
            status: 'ACTIVE',
            id: { not: id }
          }
        });

        // If no other active actions, set user status back to ACTIVE
        if (activeActions.length === 0) {
          await tx.user.update({
            where: { id: disciplinaryAction.userId },
            data: { status: 'ACTIVE' }
          });
        }
      }

      return updated;
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error updating disciplinary action:', error);
    return NextResponse.json(
      { error: 'Failed to update disciplinary action' },
      { status: 500 }
    );
  }
}

// DELETE - Delete disciplinary action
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

    const disciplinaryAction = await prisma.disciplinaryAction.findUnique({
      where: { id }
    });

    if (!disciplinaryAction) {
      return NextResponse.json(
        { error: 'Disciplinary action not found' },
        { status: 404 }
      );
    }

    await prisma.$transaction(async (tx: any) => {
      // Delete the disciplinary action
      await tx.disciplinaryAction.delete({
        where: { id }
      });

      // Check if user has other active actions
      const activeActions = await tx.disciplinaryAction.findMany({
        where: {
          userId: disciplinaryAction.userId,
          status: 'ACTIVE'
        }
      });

      // If no other active actions, set user status back to ACTIVE
      if (activeActions.length === 0) {
        await tx.user.update({
          where: { id: disciplinaryAction.userId },
          data: { status: 'ACTIVE' }
        });
      }
    });

    return NextResponse.json({ message: 'Disciplinary action deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting disciplinary action:', error);
    return NextResponse.json(
      { error: 'Failed to delete disciplinary action' },
      { status: 500 }
    );
  }
}

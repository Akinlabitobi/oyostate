import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const areaCommand = searchParams.get('areaCommand');
    const unitCommand = searchParams.get('unitCommand');
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Get the requesting user's details
    const requestingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        areaCommand: true,
        unitCommand: {
          select: {
            name: true,
          },
        },
        position: true,
      },
    });

    if (!requestingUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    let members: any[] = [];

    // If specific area command is provided, use it (for Area Commanders)
    if (areaCommand) {
      members = await prisma.user.findMany({
        where: {
          areaCommand: areaCommand,
        },
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          rank: true,
          position: true,
          areaCommand: true,
          unitCommand: {
            select: {
              name: true,
            },
          },
          membershipId: true,
          profileImage: true,
        },
        orderBy: {
          fullName: 'asc',
        },
      });
    }
    // If specific unit command is provided, use it (for Unit Leaders)
    else if (unitCommand) {
      members = await prisma.user.findMany({
        where: {
          unitCommand: {
            name: unitCommand,
          },
        },
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          rank: true,
          position: true,
          areaCommand: true,
          unitCommand: {
            select: {
              name: true,
            },
          },
          membershipId: true,
          profileImage: true,
        },
        orderBy: {
          fullName: 'asc',
        },
      });
    }
    // Otherwise, return members based on user's position
    else {
      // Check if user is an Area Commander (based on position field)
      const isAreaCommander = requestingUser.position?.toLowerCase().includes('area commander');
      const isUnitLeader = requestingUser.position?.toLowerCase().includes('unit') || 
                          requestingUser.position?.toLowerCase().includes('commander');

      if (isAreaCommander && requestingUser.areaCommand) {
        // Get all members in the same area command
        members = await prisma.user.findMany({
          where: {
            areaCommand: requestingUser.areaCommand,
          },
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
            rank: true,
            position: true,
            areaCommand: true,
            unitCommand: {
              select: {
                name: true,
              },
            },
            membershipId: true,
            profileImage: true,
          },
          orderBy: {
            fullName: 'asc',
          },
        });
      } else if (isUnitLeader && requestingUser.unitCommand) {
        // Get all members in the same unit command
        members = await prisma.user.findMany({
          where: {
            unitCommand: {
              name: requestingUser.unitCommand.name,
            },
          },
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
            rank: true,
            position: true,
            areaCommand: true,
            unitCommand: {
              select: {
                name: true,
              },
            },
            membershipId: true,
            profileImage: true,
          },
          orderBy: {
            fullName: 'asc',
          },
        });
      }
    }

    return NextResponse.json({ 
      members,
      count: members.length,
      areaCommand: areaCommand || requestingUser.areaCommand,
      unitCommand: unitCommand || requestingUser.unitCommand?.name,
    });
  } catch (error) {
    console.error('Error fetching members:', error);
    return NextResponse.json(
      { error: 'Failed to fetch members' },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const unitCommandId = searchParams.get('unitCommandId');
    const status = searchParams.get('status');

    const where: any = {};

    if (role) where.role = role;
    if (unitCommandId) where.unitCommandId = unitCommandId;
    if (status) where.status = status;

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        fullName: true,
        surname: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        whatsappNumber: true,
        homeAddress: true,
        nationalIdCardNumber: true,
        stateFormNumber: true,
        membershipId: true,
        rank: true,
        role: true,
        status: true,
        position: true,
        areaCommand: true,
        yearOfRankConfirmation: true,
        yearOfIntake: true,
        educationQualification: true,
        occupation: true,
        specialDepartment: true,
        profileImage: true,
        joinDate: true,
        createdAt: true,
        unitCommand: {
          select: {
            id: true,
            name: true,
          },
        },
        department: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

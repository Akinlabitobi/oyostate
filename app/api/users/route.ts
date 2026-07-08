import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    console.log('Fetching users - Start');
    const startTime = Date.now();
    
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const unitCommandId = searchParams.get('unitCommandId');
    const status = searchParams.get('status');

    const where: any = {};

    if (role) where.role = role;
    if (unitCommandId) where.unitCommandId = unitCommandId;
    if (status) where.status = status;

    console.log('Database query starting with filters:', where);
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

    const duration = Date.now() - startTime;
    console.log(`Users fetched successfully: ${users.length} users in ${duration}ms`);
    return NextResponse.json({ users });
  } catch (error: any) {
    console.error('Error fetching users:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      stack: error.stack?.substring(0, 200)
    });
    return NextResponse.json(
      { 
        error: 'Failed to fetch users',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined 
      },
      { status: 500 }
    );
  }
}

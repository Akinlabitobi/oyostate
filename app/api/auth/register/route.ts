import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, password, unitCommand, rank, profileImage } = body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate membership ID
    const membershipId = `MOW-OYO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    // Find or create unit command
    let unitCommandRecord = null;
    if (unitCommand) {
      unitCommandRecord = await prisma.unitCommand.findFirst({
        where: { name: unitCommand },
      });

      if (!unitCommandRecord) {
        unitCommandRecord = await prisma.unitCommand.create({
          data: { name: unitCommand },
        });
      }
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        phone,
        password: hashedPassword,
        membershipId,
        rank: rank || 'CADET',
        profileImage,
        unitCommandId: unitCommandRecord?.id,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        membershipId: true,
        rank: true,
        role: true,
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.id,
        type: 'REGISTRATION',
        description: `New user registered: ${fullName}`,
      },
    });

    return NextResponse.json(
      { message: 'Registration successful', user },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}

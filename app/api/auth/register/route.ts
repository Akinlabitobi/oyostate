import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      nationalIdCardNumber,
      stateFormNumber,
      surname,
      firstName,
      lastName,
      fullName,
      email,
      phone,
      whatsappNumber,
      password,
      areaCommand,
      unitCommand,
      rank,
      position,
      yearOfRankConfirmation,
      yearOfIntake,
      homeAddress,
      educationQualification,
      occupation,
      profileImage
    } = body;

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

    // Check if national ID already exists
    if (nationalIdCardNumber) {
      const existingNationalId = await prisma.user.findUnique({
        where: { nationalIdCardNumber },
      });

      if (existingNationalId) {
        return NextResponse.json(
          { error: 'National ID Card Number already registered' },
          { status: 400 }
        );
      }
    }

    // Check if state form number already exists
    if (stateFormNumber) {
      const existingStateForm = await prisma.user.findUnique({
        where: { stateFormNumber },
      });

      if (existingStateForm) {
        return NextResponse.json(
          { error: 'State Form Number already registered' },
          { status: 400 }
        );
      }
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
        nationalIdCardNumber,
        stateFormNumber,
        surname,
        firstName,
        lastName,
        fullName: fullName || `${surname} ${firstName} ${lastName}`.trim(),
        email,
        phone,
        whatsappNumber,
        password: hashedPassword,
        membershipId,
        rank: rank || 'PRIVATE',
        position,
        yearOfRankConfirmation,
        yearOfIntake,
        homeAddress,
        address: homeAddress,
        areaCommand,
        educationQualification,
        occupation,
        profileImage,
        unitCommandId: unitCommandRecord?.id,
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        surname: true,
        firstName: true,
        lastName: true,
        membershipId: true,
        nationalIdCardNumber: true,
        stateFormNumber: true,
        rank: true,
        role: true,
        areaCommand: true,
        yearOfIntake: true,
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.id,
        type: 'REGISTRATION',
        description: `New user registered: ${user.fullName}`,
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

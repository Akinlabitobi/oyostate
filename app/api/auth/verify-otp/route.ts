import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';
const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER'];

export async function POST(request: Request) {
  try {
    const { email, code, type } = await request.json();

    if (!email || !code) {
      return NextResponse.json(
        { error: 'Email and verification code are required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        unitCommand: true,
        department: true,
      },
    });

    if (!user || !user.otpCode || !user.otpExpiresAt) {
      return NextResponse.json(
        { error: 'No pending verification for this account. Please log in again.' },
        { status: 400 }
      );
    }

    if (user.otpExpiresAt < new Date()) {
      return NextResponse.json(
        { error: 'Verification code has expired. Please log in again.' },
        { status: 400 }
      );
    }

    if (user.otpCode !== code) {
      return NextResponse.json(
        { error: 'Invalid verification code' },
        { status: 400 }
      );
    }

    if (type === 'admin' && !ADMIN_ROLES.includes(user.role)) {
      return NextResponse.json(
        { error: 'Access denied. Admin privileges required.' },
        { status: 403 }
      );
    }

    // Clear the OTP now that it has been used
    await prisma.user.update({
      where: { id: user.id },
      data: { otpCode: null, otpExpiresAt: null },
    });

    await prisma.activity.create({
      data: {
        userId: user.id,
        type: 'LOGIN',
        description: `User logged in: ${user.fullName}`,
      },
    });

    if (type === 'admin') {
      const token = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
          areaCommand: user.areaCommand,
          position: user.position,
        },
        JWT_SECRET,
        { expiresIn: '8h' }
      );

      return NextResponse.json({
        message: 'Login successful',
        token,
        admin: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          areaCommand: user.areaCommand,
          position: user.position,
        },
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password: _, otpCode: __, otpExpiresAt: ___, ...userWithoutSecrets } = user;

    return NextResponse.json({
      message: 'Login successful',
      token,
      user: userWithoutSecrets,
    });
  } catch (error: any) {
    console.error('OTP verification error:', error);
    return NextResponse.json(
      { error: 'Verification failed. Please try again.' },
      { status: 500 }
    );
  }
}

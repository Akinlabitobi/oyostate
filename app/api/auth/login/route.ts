import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sendOtpEmail } from '@/lib/mailer';

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function POST(request: Request) {
  try {
    console.log('Login attempt started');
    const startTime = Date.now();
    
    // Check environment
    if (!process.env.DATABASE_URL) {
      console.error('DATABASE_URL not configured!');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'fallback-secret') {
      console.error('JWT_SECRET not properly configured!');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { email, password } = body;
    
    console.log('Login attempt for:', email);

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user
    console.log('Querying database for user...');
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        unitCommand: true,
        department: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if user is active
    if (user.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Account is inactive. Please contact administrator.' },
        { status: 403 }
      );
    }

    // Generate and email a one-time verification code instead of logging in directly
    const otpCode = generateOtp();
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.user.update({
      where: { id: user.id },
      data: { otpCode, otpExpiresAt },
    });

    try {
      await sendOtpEmail(user.email, otpCode, user.fullName);
    } catch (emailError) {
      console.error('Failed to send OTP email:', emailError);
      return NextResponse.json(
        { error: 'Could not send verification email. Please try again.' },
        { status: 500 }
      );
    }

    const duration = Date.now() - startTime;
    console.log(`OTP sent for ${email} in ${duration}ms`);

    return NextResponse.json({
      message: 'Verification code sent to your email',
      requiresOtp: true,
      email: user.email,
    });
  } catch (error: any) {
    console.error('Login error:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      name: error.name,
      stack: error.stack?.substring(0, 300)
    });
    
    // Check for specific database errors
    if (error.code === 'P1001') {
      return NextResponse.json(
        { error: 'Database connection failed. Please try again.' },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      { 
        error: 'Login failed', 
        details: process.env.NODE_ENV === 'development' ? error.message : 'Please try again or contact support' 
      },
      { status: 500 }
    );
  }
}

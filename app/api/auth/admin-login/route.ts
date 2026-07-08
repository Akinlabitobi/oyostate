import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sendOtpEmail } from '@/lib/mailer';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export async function POST(request: Request) {
  try {
    console.log('Admin login attempt started');
    console.log('Environment check:', {
      hasJwtSecret: !!process.env.JWT_SECRET,
      hasDatabaseUrl: !!process.env.DATABASE_URL,
      databaseUrlFormat: process.env.DATABASE_URL?.includes('pooler') ? 'pooling' : 'direct',
      nodeEnv: process.env.NODE_ENV
    });

    // Check DATABASE_URL
    if (!process.env.DATABASE_URL) {
      console.error('DATABASE_URL not configured!');
      return NextResponse.json(
        { error: 'Server configuration error. DATABASE_URL not set.' },
        { status: 500 }
      );
    }

    const { email, password } = await request.json();
    console.log('Login attempt for email:', email);

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Check if JWT_SECRET is configured
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'your-secret-key-change-in-production') {
      console.error('JWT_SECRET not properly configured!');
      return NextResponse.json(
        { error: 'Server configuration error. Please contact administrator.' },
        { status: 500 }
      );
    }

    // Find user and check if they have admin role
    console.log('Attempting database query...');
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        fullName: true,
        role: true,
        status: true,
        areaCommand: true,
        position: true
      }
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if user has admin privileges
    const allowedRoles = ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER'];
    if (!allowedRoles.includes(user.role)) {
      return NextResponse.json(
        { error: 'Access denied. Admin privileges required.' },
        { status: 403 }
      );
    }

    // Check if account is active
    if (user.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'Your account has been deactivated' },
        { status: 403 }
      );
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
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

    console.log(`OTP sent for admin ${user.email} (${user.role})`);

    return NextResponse.json({
      requiresOtp: true,
      email: user.email,
      message: 'Verification code sent to your email'
    });

  } catch (error: any) {
    console.error('Admin login error:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      name: error.name,
      stack: error.stack?.substring(0, 300)
    });
    
    // Check for specific database errors
    if (error.code === 'P1001') {
      return NextResponse.json(
        { error: 'Database connection failed. Please check your DATABASE_URL configuration.' },
        { status: 503 }
      );
    }
    
    if (error.code === 'P1017') {
      return NextResponse.json(
        { error: 'Database connection closed. Please try again.' },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      { 
        error: 'An error occurred during login', 
        details: process.env.NODE_ENV === 'development' ? error.message : 'Please check server logs or contact administrator' 
      },
      { status: 500 }
    );
  }
}

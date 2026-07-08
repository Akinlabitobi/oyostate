import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { requireAuth } from '@/lib/auth';

const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER'];

// GET - Get user profile by email (for logged-in user)
export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    if (auth.email !== email && !ADMIN_ROLES.includes(auth.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        fullName: true,
        surname: true,
        firstName: true,
        lastName: true,
        phone: true,
        whatsappNumber: true,
        dateOfBirth: true,
        gender: true,
        address: true,
        homeAddress: true,
        profileImage: true,
        membershipId: true,
        nationalIdCardNumber: true,
        stateFormNumber: true,
        joinDate: true,
        role: true,
        rank: true,
        status: true,
        position: true,
        yearOfRankConfirmation: true,
        yearOfIntake: true,
        educationQualification: true,
        occupation: true,
        specialDepartment: true,
        areaCommand: true,
        emergencyContact: true,
        createdAt: true,
        updatedAt: true,
      }
    });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

// PATCH - Update user profile
export async function PATCH(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { email, ...updates } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    if (auth.email !== email && !ADMIN_ROLES.includes(auth.role)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });
    
    if (!existingUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    // Fields members can update themselves (all except rank, status, role)
    const allowedFields = [
      'fullName',
      'surname',
      'firstName',
      'lastName',
      'phone',
      'whatsappNumber',
      'dateOfBirth',
      'gender',
      'address',
      'homeAddress',
      'profileImage',
      'nationalIdCardNumber',
      'stateFormNumber',
      'educationQualification',
      'occupation',
      'specialDepartment',
      'emergencyContact',
      'areaCommand',
      'position',
      'yearOfRankConfirmation',
      'yearOfIntake',
    ];
    
    // Filter out non-allowed fields
    const filteredUpdates: Record<string, any> = {};
    for (const key of allowedFields) {
      if (updates[key] !== undefined) {
        if (key === 'dateOfBirth' && updates[key]) {
          filteredUpdates[key] = new Date(updates[key]);
        } else {
          filteredUpdates[key] = updates[key];
        }
      }
    }
    
    const updatedUser = await prisma.user.update({
      where: { email },
      data: filteredUpdates,
      select: {
        id: true,
        email: true,
        fullName: true,
        surname: true,
        firstName: true,
        lastName: true,
        phone: true,
        whatsappNumber: true,
        dateOfBirth: true,
        gender: true,
        address: true,
        homeAddress: true,
        profileImage: true,
        membershipId: true,
        nationalIdCardNumber: true,
        stateFormNumber: true,
        joinDate: true,
        role: true,
        rank: true,
        status: true,
        position: true,
        yearOfRankConfirmation: true,
        yearOfIntake: true,
        educationQualification: true,
        occupation: true,
        specialDepartment: true,
        areaCommand: true,
        emergencyContact: true,
        createdAt: true,
        updatedAt: true,
      }
    });
    
    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}

// POST - Change password
export async function POST(request: NextRequest) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { email, currentPassword, newPassword } = body;

    if (!email || !currentPassword || !newPassword) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (auth.email !== email) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (newPassword.length < 6) {
      return NextResponse.json({ error: 'New password must be at least 6 characters' }, { status: 400 });
    }
    
    // Get user with password
    const user = await prisma.user.findUnique({
      where: { email }
    });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, user.password);
    if (!isValidPassword) {
      return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
    }
    
    // Hash new password and update
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword }
    });
    
    return NextResponse.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Error changing password:', error);
    return NextResponse.json({ error: 'Failed to change password' }, { status: 500 });
  }
}

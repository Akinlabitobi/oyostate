import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Verify admin token
function verifyAdminToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.split(' ')[1] || request.headers.get('x-admin-token');
  
  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
    return decoded;
  } catch (error) {
    return null;
  }
}

// GET - Fetch all admin users (SUPER_ADMIN only)
export async function GET(request: NextRequest) {
  try {
    const admin = verifyAdminToken(request);
    
    if (!admin || admin.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized. Super Admin access required.' },
        { status: 403 }
      );
    }

    const admins = await prisma.user.findMany({
      where: {
        role: {
          in: ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER']
        }
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        status: true,
        areaCommand: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(admins);
  } catch (error) {
    console.error('Error fetching admins:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admin users' },
      { status: 500 }
    );
  }
}

// POST - Create new admin user (SUPER_ADMIN only)
export async function POST(request: NextRequest) {
  try {
    const admin = verifyAdminToken(request);
    
    if (!admin || admin.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized. Super Admin access required.' },
        { status: 403 }
      );
    }

    const { email, fullName, role, tempPassword } = await request.json();

    // Validation
    if (!email || !fullName || !role || !tempPassword) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (!['ADMIN', 'SUPER_ADMIN'].includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role. Must be ADMIN or SUPER_ADMIN' },
        { status: 400 }
      );
    }

    if (tempPassword.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    // Create admin user
    const newAdmin = await prisma.user.create({
      data: {
        email,
        fullName,
        role,
        password: hashedPassword,
        membershipId: `ADMIN-${Date.now()}`, // Generate unique membership ID
        phone: '', // Optional field
        gender: 'MALE', // Default value
        rank: 'PRIVATE', // Default value - lowest rank for admin users
        areaCommand: 'HEAD_OFFICE', // Default for admin
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
      }
    });

    return NextResponse.json({
      message: 'Admin user created successfully',
      admin: newAdmin
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    return NextResponse.json(
      { error: 'Failed to create admin user' },
      { status: 500 }
    );
  }
}

// PATCH - Update admin role (SUPER_ADMIN only)
export async function PATCH(request: NextRequest) {
  try {
    const admin = verifyAdminToken(request);
    
    if (!admin || admin.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized. Super Admin access required.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { adminId, newRole, fullName, email, role } = body;

    if (!adminId) {
      return NextResponse.json(
        { error: 'Admin ID is required' },
        { status: 400 }
      );
    }

    // Build update data object
    const updateData: any = {};
    
    if (newRole) {
      if (!['ADMIN', 'SUPER_ADMIN', 'MEMBER'].includes(newRole)) {
        return NextResponse.json(
          { error: 'Invalid role' },
          { status: 400 }
        );
      }
      
      // Prevent self-demotion
      if (admin.userId === adminId && newRole !== 'SUPER_ADMIN') {
        return NextResponse.json(
          { error: 'You cannot change your own role' },
          { status: 400 }
        );
      }
      
      updateData.role = newRole;
    }
    
    if (role) {
      if (!['ADMIN', 'SUPER_ADMIN', 'MEMBER'].includes(role)) {
        return NextResponse.json(
          { error: 'Invalid role' },
          { status: 400 }
        );
      }
      updateData.role = role;
    }
    
    if (fullName) updateData.fullName = fullName;
    if (email) updateData.email = email;

    const updatedAdmin = await prisma.user.update({
      where: { id: adminId },
      data: updateData,
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
      }
    });

    return NextResponse.json({
      message: 'Admin updated successfully',
      admin: updatedAdmin
    });
  } catch (error) {
    console.error('Error updating admin:', error);
    return NextResponse.json(
      { error: 'Failed to update admin' },
      { status: 500 }
    );
  }
}

// DELETE - Remove admin privileges (demote to MEMBER) - SUPER_ADMIN only
export async function DELETE(request: NextRequest) {
  try {
    const admin = verifyAdminToken(request);
    
    if (!admin || admin.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized. Super Admin access required.' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const adminId = searchParams.get('id');

    if (!adminId) {
      return NextResponse.json(
        { error: 'Admin ID is required' },
        { status: 400 }
      );
    }

    // Prevent self-demotion
    if (admin.userId === adminId) {
      return NextResponse.json(
        { error: 'You cannot remove your own admin privileges' },
        { status: 400 }
      );
    }

    // Check if user exists and is an admin
    const userToUpdate = await prisma.user.findUnique({
      where: { id: adminId }
    });

    if (!userToUpdate) {
      return NextResponse.json(
        { error: 'Admin user not found' },
        { status: 404 }
      );
    }

    if (!['ADMIN', 'SUPER_ADMIN'].includes(userToUpdate.role)) {
      return NextResponse.json(
        { error: 'User is not an admin' },
        { status: 400 }
      );
    }

    // Demote admin to MEMBER role (preserves all their data)
    const updatedUser = await prisma.user.update({
      where: { id: adminId },
      data: { role: 'MEMBER' },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
      }
    });

    return NextResponse.json({
      message: 'Admin privileges removed successfully. User demoted to MEMBER.',
      user: updatedUser
    });
  } catch (error) {
    console.error('Error removing admin:', error);
    return NextResponse.json(
      { error: 'Failed to remove admin privileges' },
      { status: 500 }
    );
  }
}

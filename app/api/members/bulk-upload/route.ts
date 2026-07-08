import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { requireAdmin } from '@/lib/auth';

export async function POST(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { members } = await request.json();

    if (!members || !Array.isArray(members) || members.length === 0) {
      return NextResponse.json(
        { error: 'Members array is required' },
        { status: 400 }
      );
    }

    const results = {
      successful: [] as any[],
      failed: [] as any[],
    };

    for (const member of members) {
      try {
        // Validate required fields
        if (!member.email || !member.fullName || !member.phone) {
          results.failed.push({
            member,
            error: 'Missing required fields: email, fullName, or phone',
          });
          continue;
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
          where: { email: member.email },
        });

        if (existingUser) {
          results.failed.push({
            member,
            error: 'User with this email already exists',
          });
          continue;
        }

        // Generate membership ID if not provided
        const membershipId = member.membershipId || `MEM-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        // Check if membership ID already exists
        const existingMembership = await prisma.user.findUnique({
          where: { membershipId },
        });

        if (existingMembership) {
          results.failed.push({
            member,
            error: 'Membership ID already exists',
          });
          continue;
        }

        // Generate default password (can be changed by user later)
        const defaultPassword = member.password || 'OyoManowar2024';
        const hashedPassword = await bcrypt.hash(defaultPassword, 10);

        // Find or create unit command
        let unitCommandId = null;
        if (member.unitCommand) {
          let unitCommand = await prisma.unitCommand.findUnique({
            where: { name: member.unitCommand },
          });

          if (!unitCommand) {
            unitCommand = await prisma.unitCommand.create({
              data: { name: member.unitCommand },
            });
          }

          unitCommandId = unitCommand.id;
        }

        // Create user
        const newUser = await prisma.user.create({
          data: {
            email: member.email,
            password: hashedPassword,
            fullName: member.fullName,
            surname: member.surname || '',
            firstName: member.firstName || '',
            lastName: member.lastName || '',
            phone: member.phone,
            whatsappNumber: member.whatsappNumber || member.phone,
            dateOfBirth: member.dateOfBirth ? new Date(member.dateOfBirth) : null,
            gender: member.gender || 'Male',
            address: member.address || '',
            homeAddress: member.homeAddress || member.address || '',
            membershipId,
            nationalIdCardNumber: member.nationalIdCardNumber || null,
            stateFormNumber: member.stateFormNumber || null,
            role: member.role || 'MEMBER',
            rank: member.rank || 'PRIVATE',
            status: member.status || 'ACTIVE',
            position: member.position || '',
            yearOfRankConfirmation: member.yearOfRankConfirmation || '',
            yearOfIntake: member.yearOfIntake || new Date().getFullYear().toString(),
            educationQualification: member.educationQualification || '',
            occupation: member.occupation || '',
            specialDepartment: member.specialDepartment || '',
            unitCommandId,
            areaCommand: member.areaCommand || '',
            emergencyContact: member.emergencyContact || '',
            joinDate: member.joinDate ? new Date(member.joinDate) : new Date(),
          },
        });

        results.successful.push({
          membershipId,
          email: member.email,
          fullName: member.fullName,
          defaultPassword: member.password || 'OyoManowar2024',
        });
      } catch (error: any) {
        results.failed.push({
          member,
          error: error.message || 'Failed to create user',
        });
      }
    }

    return NextResponse.json({
      message: 'Bulk upload completed',
      summary: {
        total: members.length,
        successful: results.successful.length,
        failed: results.failed.length,
      },
      results,
    });
  } catch (error: any) {
    console.error('Error in bulk upload:', error);
    return NextResponse.json(
      { error: 'Failed to process bulk upload', details: error.message },
      { status: 500 }
    );
  }
}

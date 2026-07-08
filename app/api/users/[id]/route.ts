import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer, requireAdmin } from '@/lib/auth';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        unitCommand: true,
        department: true,
        reports: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        attendance: {
          orderBy: { date: 'desc' },
          take: 10,
        },
        activities: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({ user: userWithoutPassword });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;
    const body = await request.json();
    const { 
      fullName, 
      surname,
      firstName,
      lastName,
      phone, 
      whatsappNumber,
      dateOfBirth, 
      gender, 
      address,
      homeAddress, 
      emergencyContact, 
      rank, 
      status, 
      role,
      nationalIdCardNumber,
      stateFormNumber,
      areaCommand,
      unitCommand,
      position,
      yearOfRankConfirmation,
      yearOfIntake,
      educationQualification,
      occupation,
      specialDepartment
    } = body;

    // Build update data object dynamically
    const updateData: any = {};
    
    if (fullName !== undefined) updateData.fullName = fullName;
    if (surname !== undefined) updateData.surname = surname;
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (phone !== undefined) updateData.phone = phone;
    if (whatsappNumber !== undefined) updateData.whatsappNumber = whatsappNumber;
    if (dateOfBirth !== undefined) updateData.dateOfBirth = dateOfBirth ? new Date(dateOfBirth) : null;
    if (gender !== undefined) updateData.gender = gender;
    if (address !== undefined) updateData.address = address;
    if (homeAddress !== undefined) updateData.homeAddress = homeAddress;
    if (emergencyContact !== undefined) updateData.emergencyContact = emergencyContact;
    if (rank !== undefined) updateData.rank = rank;
    if (status !== undefined) updateData.status = status;
    if (role !== undefined) updateData.role = role;
    if (nationalIdCardNumber !== undefined) updateData.nationalIdCardNumber = nationalIdCardNumber;
    if (stateFormNumber !== undefined) updateData.stateFormNumber = stateFormNumber;
    if (areaCommand !== undefined) updateData.areaCommand = areaCommand;
    if (position !== undefined) updateData.position = position;
    if (yearOfRankConfirmation !== undefined) updateData.yearOfRankConfirmation = yearOfRankConfirmation;
    if (yearOfIntake !== undefined) updateData.yearOfIntake = yearOfIntake;
    if (educationQualification !== undefined) updateData.educationQualification = educationQualification;
    if (occupation !== undefined) updateData.occupation = occupation;
    if (specialDepartment !== undefined) updateData.specialDepartment = specialDepartment;

    // Handle unit command - find or create by name
    if (unitCommand !== undefined && unitCommand !== '' && unitCommand !== 'N/A') {
      let unitCommandRecord = await prisma.unitCommand.findUnique({
        where: { name: unitCommand }
      });
      
      if (!unitCommandRecord) {
        // Create the unit command if it doesn't exist
        unitCommandRecord = await prisma.unitCommand.create({
          data: { name: unitCommand }
        });
      }
      
      updateData.unitCommandId = unitCommandRecord.id;
    } else if (unitCommand === '' || unitCommand === 'N/A') {
      updateData.unitCommandId = null;
    }

    const user = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        fullName: true,
        surname: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        whatsappNumber: true,
        membershipId: true,
        rank: true,
        role: true,
        status: true,
        areaCommand: true,
        position: true,
        nationalIdCardNumber: true,
        stateFormNumber: true,
        yearOfIntake: true,
        yearOfRankConfirmation: true,
        educationQualification: true,
        occupation: true,
        specialDepartment: true,
        homeAddress: true,
        unitCommand: {
          select: {
            id: true,
            name: true,
          }
        },
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: id,
        type: 'PROFILE_UPDATE',
        description: `Profile updated for ${user.fullName}`,
      },
    });

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { id } = await params;
    await prisma.user.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}

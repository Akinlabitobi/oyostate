import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth, requireOfficer } from '@/lib/auth';

export async function POST(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    console.log('Received message submission:', body);
    
    const { senderId, title, content, recipients, type, priority } = body;

    // Validate required fields
    if (!senderId) {
      console.error('Missing senderId');
      return NextResponse.json(
        { error: 'senderId is required' },
        { status: 400 }
      );
    }

    if (!content) {
      console.error('Missing content');
      return NextResponse.json(
        { error: 'content is required' },
        { status: 400 }
      );
    }

    // If recipients is ['ADMIN'], find all admin users
    let recipientIds = recipients;
    if (recipients && recipients.includes('ADMIN')) {
      console.log('Expanding ADMIN recipients...');
      const admins = await prisma.user.findMany({
        where: {
          role: {
            in: ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER']
          }
        },
        select: {
          id: true,
          fullName: true,
          role: true
        }
      });
      console.log('Found admin users:', admins.length);
      recipientIds = admins.map(admin => admin.id);
    }

    console.log('Creating message with recipients:', recipientIds);

    const message = await prisma.message.create({
      data: {
        senderId,
        title,
        content,
        recipients: recipientIds, // Array of user IDs or ["ALL"]
        type: type || 'GENERAL',
        priority: priority || 'NORMAL',
      },
      include: {
        sender: {
          select: {
            fullName: true,
            role: true,
          },
        },
      },
    });

    console.log('Message created successfully:', message.id);

    return NextResponse.json(
      { message: 'Message sent successfully', data: message },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error sending message:', error);
    console.error('Error details:', error.message, error.stack);
    return NextResponse.json(
      { error: `Failed to send message: ${error.message}` },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const auth = requireAuth(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { recipients: { has: userId } }, // Messages sent to this user
          { recipients: { has: 'ALL' } },  // Broadcast messages
          { senderId: userId },             // Messages sent by this user
        ],
      },
      include: {
        sender: {
          select: {
            fullName: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

// PATCH - Update message
export async function PATCH(request: Request) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { id, title, content, type, priority } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Message ID is required' },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (content !== undefined) updateData.content = content;
    if (type !== undefined) updateData.type = type;
    if (priority !== undefined) updateData.priority = priority;
    updateData.updatedAt = new Date();

    const message = await prisma.message.update({
      where: { id },
      data: updateData,
      include: {
        sender: {
          select: {
            fullName: true,
            role: true,
          },
        },
      },
    });

    return NextResponse.json(
      { message: 'Message updated successfully', data: message },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating message:', error);
    return NextResponse.json(
      { error: 'Failed to update message' },
      { status: 500 }
    );
  }
}

// DELETE - Delete message
export async function DELETE(request: Request) {
  const auth = requireOfficer(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Message ID is required' },
        { status: 400 }
      );
    }

    await prisma.message.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Message deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting message:', error);
    return NextResponse.json(
      { error: 'Failed to delete message' },
      { status: 500 }
    );
  }
}

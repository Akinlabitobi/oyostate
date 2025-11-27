import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { senderId, title, content, recipients, type, priority } = body;

    const message = await prisma.message.create({
      data: {
        senderId,
        title,
        content,
        recipients: recipients, // Array of user IDs or ["ALL"]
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

    return NextResponse.json(
      { message: 'Message sent successfully', data: message },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { recipients: { has: userId } },
          { recipients: { has: 'ALL' } },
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

import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

// GET all events or upcoming events
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const upcoming = searchParams.get('upcoming');
    const limit = searchParams.get('limit');
    const areaCommand = searchParams.get('areaCommand');

    let whereClause: any = {};

    // For upcoming events, only show active events with future dates
    if (upcoming === 'true') {
      whereClause = {
        isActive: true,
        eventDate: {
          gte: new Date(),
        },
      };
    }

    // Filter by area command - show STATE events and events for user's area
    if (areaCommand) {
      whereClause.OR = [
        { scope: 'STATE' }, // All state-level events
        { scope: 'AREA', areaCommand: areaCommand }, // Area-specific events for user's area
      ];
    }

    const events = await prisma.event.findMany({
      where: whereClause,
      orderBy: {
        eventDate: 'asc',
      },
      take: limit ? parseInt(limit) : undefined,
    });

    return NextResponse.json({ events });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

// POST create a new event
export async function POST(request: Request) {
  console.log('=== POST /api/events called ===');

  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    let body;
    try {
      body = await request.json();
      console.log('✅ Request body parsed:', JSON.stringify(body, null, 2));
    } catch (parseError: any) {
      console.error('❌ Failed to parse request body:', parseError.message);
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    const { title, description, location, eventDate, eventTime, eventType, scope, areaCommand, imageUrl, carouselImages, createdBy } = body;

    console.log('📋 Extracted fields:', {
      title,
      description: description?.substring(0, 50),
      eventDate,
      eventType,
      createdBy
    });

    if (!title || !description || !eventDate || !eventType || !createdBy) {
      const missing = [];
      if (!title) missing.push('title');
      if (!description) missing.push('description');
      if (!eventDate) missing.push('eventDate');
      if (!eventType) missing.push('eventType');
      if (!createdBy) missing.push('createdBy');
      
      console.error('❌ Missing required fields:', missing);
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      );
    }

    console.log('🔄 Attempting to create event in database...');

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location: location || null,
        eventDate: new Date(eventDate),
        eventTime: eventTime || null,
        eventType,
        scope: scope || 'STATE',
        areaCommand: scope === 'AREA' ? areaCommand : null,
        imageUrl: imageUrl || null,
        carouselImages: carouselImages || [],
        createdBy,
        isActive: true,
      },
    });

    console.log('✅ Event created successfully:', event.id);

    return NextResponse.json(
      { message: 'Event created successfully', event },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('❌ ERROR creating event:');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);
    console.error('Full error:', error);
    
    return NextResponse.json(
      { 
        error: error.message || 'Failed to create event',
        code: error.code,
        details: String(error)
      },
      { status: 500 }
    );
  }
}

// PATCH update an event
export async function PATCH(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Event ID is required' },
        { status: 400 }
      );
    }

    // If eventDate is being updated, convert it to Date
    if (updateData.eventDate) {
      updateData.eventDate = new Date(updateData.eventDate);
    }

    const event = await prisma.event.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json(
      { message: 'Event updated successfully', event },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating event:', error);
    return NextResponse.json(
      { error: 'Failed to update event' },
      { status: 500 }
    );
  }
}

// DELETE an event
export async function DELETE(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Event ID is required' },
        { status: 400 }
      );
    }

    await prisma.event.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Event deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting event:', error);
    return NextResponse.json(
      { error: 'Failed to delete event' },
      { status: 500 }
    );
  }
}

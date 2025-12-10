import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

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

    // TODO: Re-enable scope filtering after database migration
    // Filter by area command - show STATE events and events for user's area
    // if (areaCommand) {
    //   whereClause.OR = [
    //     { scope: 'STATE' }, // All state-level events
    //     { scope: 'AREA', areaCommand: areaCommand }, // Area-specific events for user's area
    //   ];
    // }

    const events = await prisma.event.findMany({
      where: whereClause,
      orderBy: {
        eventDate: 'asc',
      },
      take: limit ? parseInt(limit) : undefined,
    });

    return NextResponse.json(events);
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
  try {
    const body = await request.json();
    const { title, description, location, eventDate, eventTime, eventType, imageUrl, carouselImages, createdBy } = body;

    if (!title || !description || !eventDate || !eventType || !createdBy) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location: location || null,
        eventDate: new Date(eventDate),
        eventTime: eventTime || null,
        eventType,
        imageUrl: imageUrl || null,
        carouselImages: carouselImages || [],
        createdBy,
        isActive: true,
      },
    });

    return NextResponse.json(
      { message: 'Event created successfully', event },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

// PATCH update an event
export async function PATCH(request: Request) {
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

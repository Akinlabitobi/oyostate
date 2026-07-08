import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

// GET - Fetch content by section or all content
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const section = searchParams.get('section');
    const key = searchParams.get('key');
    const activeOnly = searchParams.get('activeOnly') === 'true';

    let whereClause: any = {};
    
    if (section) whereClause.section = section;
    if (key) whereClause.key = key;
    if (activeOnly) whereClause.isActive = true;

    const content = await prisma.content.findMany({
      where: whereClause,
      orderBy: [
        { section: 'asc' },
        { order: 'asc' }
      ]
    });

    // If specific section and key requested, return single object
    if (section && key && content.length === 1) {
      return NextResponse.json(content[0]);
    }

    return NextResponse.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    );
  }
}

// POST - Create new content
export async function POST(request: NextRequest) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { section, key, type, title, value, imageUrl, metadata, order, isActive } = body;

    if (!section || !key || !type || !value) {
      return NextResponse.json(
        { error: 'Missing required fields: section, key, type, value' },
        { status: 400 }
      );
    }

    const content = await prisma.content.create({
      data: {
        section,
        key,
        type,
        title: title || null,
        value,
        imageUrl: imageUrl || null,
        metadata: metadata || null,
        order: order || 0,
        isActive: isActive !== undefined ? isActive : true
      }
    });

    return NextResponse.json(content, { status: 201 });
  } catch (error: any) {
    console.error('Error creating content:', error);
    
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Content with this section and key already exists' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to create content' },
      { status: 500 }
    );
  }
}

// PATCH - Update existing content
export async function PATCH(request: NextRequest) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const body = await request.json();
    const { id, section, key, type, title, value, imageUrl, metadata, order, isActive } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Content ID is required' },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (section !== undefined) updateData.section = section;
    if (key !== undefined) updateData.key = key;
    if (type !== undefined) updateData.type = type;
    if (title !== undefined) updateData.title = title;
    if (value !== undefined) updateData.value = value;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (metadata !== undefined) updateData.metadata = metadata;
    if (order !== undefined) updateData.order = order;
    if (isActive !== undefined) updateData.isActive = isActive;

    const content = await prisma.content.update({
      where: { id },
      data: updateData
    });

    return NextResponse.json(content);
  } catch (error: any) {
    console.error('Error updating content:', error);
    
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to update content' },
      { status: 500 }
    );
  }
}

// DELETE - Delete content
export async function DELETE(request: NextRequest) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Content ID is required' },
        { status: 400 }
      );
    }

    await prisma.content.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Content deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting content:', error);
    
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to delete content' },
      { status: 500 }
    );
  }
}

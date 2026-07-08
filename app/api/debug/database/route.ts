import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  try {
    console.log('🔍 Running database diagnostics...');

    // Check if we can connect to the database
    const canConnect = await prisma.$queryRaw`SELECT 1 as test`;
    console.log('✅ Database connection successful');

    // Get Event table structure
    const eventColumns = await prisma.$queryRaw`
      SELECT 
        column_name, 
        data_type, 
        is_nullable, 
        column_default
      FROM information_schema.columns 
      WHERE table_schema = 'public' 
      AND table_name = 'Event'
      ORDER BY ordinal_position;
    `;
    
    console.log('Event table columns:', eventColumns);

    // Count existing events
    const eventCount = await prisma.event.count();
    console.log(`Total events in database: ${eventCount}`);

    // Get first event as sample
    const sampleEvent = await prisma.event.findFirst({
      take: 1
    });
    console.log('Sample event:', sampleEvent);

    // Check if scope column exists
    const scopeColumn = await prisma.$queryRaw`
      SELECT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'Event' 
        AND column_name = 'scope'
      ) as scope_exists;
    `;
    
    console.log('Scope column check:', scopeColumn);

    return NextResponse.json({
      success: true,
      connection: 'OK',
      eventTableColumns: eventColumns,
      totalEvents: eventCount,
      sampleEvent: sampleEvent,
      scopeColumnExists: scopeColumn,
    });
  } catch (error: any) {
    console.error('❌ Database diagnostic error:', error);
    return NextResponse.json({
      success: false,
      error: error.message,
      code: error.code,
      details: String(error)
    }, { status: 500 });
  }
}

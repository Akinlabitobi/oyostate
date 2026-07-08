import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

export interface AuthUser {
  userId: string;
  email: string;
  role: string;
  areaCommand?: string;
  position?: string;
}

const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER', 'UNIT_LEADER', 'DEPARTMENT_HEAD'];

export function getAuthUser(request: Request): AuthUser | null {
  const authHeader = request.headers.get('authorization');
  const token = authHeader?.split(' ')[1];

  if (!token) return null;

  try {
    return jwt.verify(token, JWT_SECRET) as AuthUser;
  } catch {
    return null;
  }
}

// Any logged-in user (member, unit leader, admin, etc.)
export function requireAuth(request: Request): AuthUser | NextResponse {
  const user = getAuthUser(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized. Please log in.' }, { status: 401 });
  }
  return user;
}

// Officers/leaders and above (excludes plain MEMBER)
export function requireOfficer(request: Request): AuthUser | NextResponse {
  const user = getAuthUser(request);
  if (!user || !ADMIN_ROLES.includes(user.role)) {
    return NextResponse.json({ error: 'Unauthorized. Officer access required.' }, { status: 403 });
  }
  return user;
}

// Full admin roles only
export function requireAdmin(request: Request): AuthUser | NextResponse {
  const user = getAuthUser(request);
  const roles = ['ADMIN', 'SUPER_ADMIN', 'STATE_COMMANDER', 'AREA_COMMANDER'];
  if (!user || !roles.includes(user.role)) {
    return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
  }
  return user;
}

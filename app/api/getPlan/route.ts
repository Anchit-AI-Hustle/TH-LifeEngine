import { NextRequest, NextResponse } from 'next/server';
import { db, NotSignedInError } from '@/lib/utils/db';

// Reads from the account's stored plans (lib/utils/db.ts), not the
// browser-local store this route used to call.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    const plan = await db.getPlan(id);
    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }
    return NextResponse.json(plan);
  } catch (error) {
    if (error instanceof NotSignedInError) {
      return NextResponse.json({ error: 'Sign in first' }, { status: 401 });
    }
    throw error;
  }
}

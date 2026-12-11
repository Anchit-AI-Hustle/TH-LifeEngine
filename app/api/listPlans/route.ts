import { NextResponse } from 'next/server';
import { db, NotSignedInError } from '@/lib/utils/db';

// Plans are stored in the same account document as profiles (lib/utils/db.ts),
// not in the browser-local store this route used to call.
export async function GET() {
  try {
    const plans = await db.listAllPlans();
    return NextResponse.json({ plans });
  } catch (error) {
    if (error instanceof NotSignedInError) {
      return NextResponse.json({ plans: [], error: 'Sign in first' }, { status: 401 });
    }
    throw error;
  }
}

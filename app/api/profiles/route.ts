import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { db, NotSignedInError } from '@/lib/utils/db';
import type { ProfileRow } from '@/lib/utils/db';
import { createId } from '@/lib/utils/ids';
import type { Profile } from '@/lib/domain/profile';

// Profiles are kept in the account's own document in the Worker's KV namespace
// (lib/utils/db.ts -> lib/storage/jsonStore.ts). This route used to call the
// browser-local store, which answers [] and drops saves whenever there is no
// window, so on the server it returned 200 and stored nothing.
export async function GET() {
  if (supabase) {
    const { data, error } = await supabase.from('profiles').select('*');

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  }

  try {
    return NextResponse.json(await db.getProfiles());
  } catch (error) {
    if (error instanceof NotSignedInError) {
      return NextResponse.json({ error: 'Sign in first' }, { status: 401 });
    }
    throw error;
  }
}

export async function POST(request: NextRequest) {
  const data = await request.json();
  const profile: Profile = {
    id: createId(),
    name: data.name,
    age: data.age,
    gender: data.gender === 'male' ? 'M' : data.gender === 'female' ? 'F' : 'Other',
    height_cm: data.height || 170,
    weight_kg: data.weight || 70,
    region: data.region || 'Global',
    medical_flags: data.medicalConditions ? data.medicalConditions.split(',').map((s: string) => s.trim()) : [],
    activity_level: data.activityLevel || 'moderate',
    dietary: {
      type: data.dietaryType || 'veg',
      allergies: data.allergies || [],
      avoid_items: data.avoidItems || [],
      cuisine_pref: data.cuisinePref || [],
    },
    preferences: {
      tone: data.tone || 'balanced',
      indoor_only: data.indoorOnly || false,
      notes: data.notes,
    },
    availability: {
      days_per_week: data.daysPerWeek || 5,
      preferred_slots: data.preferredSlots || [],
    },
    plan_type: {
      primary: data.primaryPlan || 'weight_loss',
      secondary: data.secondaryPlans || [],
    },
  };

  if (supabase) {
    const { data: insertedData, error } = await supabase
      .from('profiles')
      .insert([profile])
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(insertedData[0]);
  }

  try {
    await db.saveProfile(profile as unknown as ProfileRow);
  } catch (error) {
    if (error instanceof NotSignedInError) {
      return NextResponse.json({ error: 'Sign in first' }, { status: 401 });
    }
    throw error;
  }

  return NextResponse.json(profile);
}

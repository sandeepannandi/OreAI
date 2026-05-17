import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { teamId, email } = await req.json();

    if (!teamId || !email) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();

    const { data: inviteData, error: inviteError } = await supabaseAdmin
      .from('team_invites')
      .select('id')
      .eq('team_id', teamId)
      .ilike('email', cleanEmail)
      .eq('accepted', false)
      .single();

    if (inviteError || !inviteData) {
      return NextResponse.json({ valid: false });
    }

    return NextResponse.json({ valid: true });
  } catch (err) {
    console.error('API /api/team/verify Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

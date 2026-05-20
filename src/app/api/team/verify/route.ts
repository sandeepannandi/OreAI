import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { token, email } = await req.json();

    if (!token || !email) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();

    // 1. Find the team associated with the token and check token validity
    const { data: tokenInvite, error: tokenError } = await supabaseAdmin
      .from('team_invites')
      .select('team_id, expires_at')
      .eq('token', token)
      .single();

    if (tokenError || !tokenInvite) {
      return NextResponse.json({ valid: false, message: 'Invalid invite link' });
    }

    // 2. Check token expiration
    if (new Date(tokenInvite.expires_at) < new Date()) {
      return NextResponse.json({ valid: false, message: 'Invite link expired' });
    }

    // 3. Check if the specific email is invited to THIS team
    const { data: userInvite, error: inviteError } = await supabaseAdmin
      .from('team_invites')
      .select('id')
      .eq('team_id', tokenInvite.team_id)
      .ilike('email', cleanEmail)
      .eq('accepted', false)
      .single();

    if (inviteError || !userInvite) {
      return NextResponse.json({ valid: false, message: "This email hasn't been invited to this team" });
    }

    return NextResponse.json({ valid: true });
  } catch (err) {
    console.error('API /api/team/verify Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

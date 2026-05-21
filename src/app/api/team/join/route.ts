import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user || !user.email) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { token } = await req.json();

    if (!token) {
      return new NextResponse('Missing token', { status: 400 });
    }

    // 1. Find the team associated with the token and check token validity
    const { data: tokenInvite, error: tokenError } = await supabaseAdmin
      .from('team_invites')
      .select('team_id, expires_at')
      .eq('token', token)
      .single();

    if (tokenError || !tokenInvite) {
      return new NextResponse('Invalid or expired invite link.', { status: 403 });
    }

    // 2. Check token expiration
    if (new Date(tokenInvite.expires_at) < new Date()) {
      return new NextResponse('This invite link has expired (7 day limit). Please ask for a new invite.', { status: 410 });
    }

    const teamId = tokenInvite.team_id;

    // 3. Find the specific invite for the logged-in user's email in this team
    const { data: userInvite, error: inviteError } = await supabaseAdmin
      .from('team_invites')
      .select('id, role')
      .eq('team_id', teamId)
      .ilike('email', user.email)
      .eq('accepted', false)
      .single();

    if (inviteError || !userInvite) {
      return new NextResponse('You are not on the invite list for this team or have already accepted.', { status: 403 });
    }

    // Insert user into team_members granting access
    const { error: memberError } = await supabaseAdmin
      .from('team_members')
      .insert({
        team_id: teamId,
        user_id: user.id,
        role: userInvite.role
      });

    if (memberError && memberError.code !== '23505') { // 23505 is Unique Violation (already in team)
      console.error('Error adding team member:', memberError);
      return new NextResponse('Failed to grant team access', { status: 500 });
    }

    // Mark the user's invite as gracefully accepted
    await supabaseAdmin
      .from('team_invites')
      .update({ accepted: true })
      .eq('id', userInvite.id);

    return NextResponse.json({ success: true, message: 'Joined team successfully!', teamId });
  } catch (err) {
    console.error('API /api/team/join Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

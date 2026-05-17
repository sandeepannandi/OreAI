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

    const { teamId } = await req.json();

    if (!teamId) {
      return new NextResponse('Missing team ID', { status: 400 });
    }

    // Verify if the logged-in user's email exists in the team_invites table and is pending
    const { data: inviteData, error: inviteError } = await supabaseAdmin
      .from('team_invites')
      .select('id, role')
      .eq('team_id', teamId)
      .ilike('email', user.email)
      .eq('accepted', false)
      .single();

    if (inviteError || !inviteData) {
      return new NextResponse('You are not on the invite list for this team or have already accepted. Please check your email.', { status: 403 });
    }

    // Insert user into team_members granting access
    const { error: memberError } = await supabaseAdmin
      .from('team_members')
      .insert({
        team_id: teamId,
        user_id: user.id,
        role: inviteData.role
      });

    if (memberError && memberError.code !== '23505') { // 23505 is Unique Violation (already in team)
      console.error('Error adding team member:', memberError);
      return new NextResponse('Failed to grant team access', { status: 500 });
    }

    // Mark the invite token as gracefully accepted
    await supabaseAdmin
      .from('team_invites')
      .update({ accepted: true })
      .eq('id', inviteData.id);

    return NextResponse.json({ success: true, message: 'Joined team successfully!' });
  } catch (err) {
    console.error('API /api/team/join Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

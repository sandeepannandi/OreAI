import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { name, invites } = await req.json();

    if (!name || typeof name !== 'string') {
      return new NextResponse('Team name is required', { status: 400 });
    }

    // 1. Create the team
    const { data: teamData, error: teamError } = await supabaseAdmin
      .from('teams')
      .insert({ name, owner_id: user.id })
      .select('id')
      .single();

    if (teamError || !teamData) {
      console.error('Error creating team:', teamError);
      return new NextResponse('Failed to create team', { status: 500 });
    }

    const teamId = teamData.id;

    // 2. Add owner as a team member with Admin role
    const { error: memberError } = await supabaseAdmin
      .from('team_members')
      .insert({
        team_id: teamId,
        user_id: user.id,
        role: 'Admin'
      });
      
    if (memberError) {
      console.error('Error adding team owner as member:', memberError);
    }

    // 3. Insert pending invites
    if (invites && Array.isArray(invites) && invites.length > 0) {
      const inviteRecords = invites.map((inv: any) => ({
        team_id: teamId,
        email: inv.email ? inv.email.trim().toLowerCase() : '',
        role: inv.role || 'Member',
        invited_by: user.id
      }));

      const { error: inviteError } = await supabaseAdmin
        .from('team_invites')
        .insert(inviteRecords);

      if (inviteError) {
        console.error('Error inserting team invites:', inviteError);
      }
    }

    return NextResponse.json({ teamId });
  } catch (err) {
    console.error('API /api/team Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

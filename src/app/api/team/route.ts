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

    const body = await req.json();
    const { name, invites } = body;

    if (!name || typeof name !== 'string') {
      return new NextResponse('Team name is required', { status: 400 });
    }

    // Check if user is on the Scale plan
    const { data: userData } = await supabaseAdmin
      .from('users')
      .select('plan')
      .eq('id', user.id)
      .single();

    if (!userData?.plan || !userData.plan.toLowerCase().startsWith('scale')) {
      return new NextResponse('Team creation is only available on the Scale plan. Please upgrade to continue.', { status: 403 });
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
    let firstToken = null;
    if (invites && Array.isArray(invites) && invites.length > 0) {
      const inviteRecords = invites.map((inv: any) => ({
        team_id: teamId,
        email: inv.email ? inv.email.trim().toLowerCase() : '',
        role: inv.role || 'Member',
        invited_by: user.id
      }));

      const { data: createdInvites, error: inviteError } = await supabaseAdmin
        .from('team_invites')
        .insert(inviteRecords)
        .select('token');

      if (inviteError) {
        console.error('Error inserting team invites:', inviteError);
      } else if (createdInvites && createdInvites.length > 0) {
        firstToken = createdInvites[0].token;
      }
    }

    // 4. Initialize shared credit balance for the team
    try {
      // Get owner's current plan to set initial team credits
      const { data: userData } = await supabaseAdmin
        .from('users')
        .select('plan')
        .eq('id', user.id)
        .single();

      const { data: planData } = await supabaseAdmin
        .from('pricing_plans')
        .select('credits_monthly')
        .eq('id', userData?.plan || 'free')
        .single();

      const initialCredits = planData?.credits_monthly || 2;

      await supabaseAdmin
        .from('credit_balances')
        .insert({
          team_id: teamId,
          balance: initialCredits,
          total_credits: initialCredits,
          used_credits: 0,
          updated_at: new Date().toISOString()
        });

      await supabaseAdmin.from('credit_transactions').insert({
        team_id: teamId,
        user_id: user.id,
        type: 'grant',
        amount: initialCredits,
        balance_after: initialCredits,
        description: 'Initial team credit allocation',
        reference_type: 'team_creation',
        reference_id: teamId
      });
    } catch (err) {
      console.error('Error initializing team credits:', err);
      // Non-blocking for team creation, but logged
    }

    return NextResponse.json({ teamId, token: firstToken });
  } catch (err) {
    console.error('API /api/team Error:', err);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

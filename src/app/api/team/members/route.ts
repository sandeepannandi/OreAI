import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const teamId = searchParams.get('teamId');

        if (!teamId) {
            return new NextResponse('Team ID is required', { status: 400 });
        }

        // Verify user is an admin of the team
        const { data: member, error: memberError } = await supabase
            .from('team_members')
            .select('role')
            .eq('team_id', teamId)
            .eq('user_id', user.id)
            .single();

        if (memberError || member?.role !== 'Admin') {
            return new NextResponse('Unauthorized: Only admins can manage team members', { status: 403 });
        }

        // 1. Fetch current members with their emails from the users table
        const { data: members, error: membersError } = await supabaseAdmin
            .from('team_members')
            .select(`
                user_id,
                role,
                users (
                    email
                )
            `)
            .eq('team_id', teamId);

        if (membersError) throw membersError;

        // 2. Fetch pending invites (only unaccepted)
        const { data: invites, error: invitesError } = await supabaseAdmin
            .from('team_invites')
            .select('*')
            .eq('team_id', teamId)
            .eq('accepted', false);

        if (invitesError) throw invitesError;

        return NextResponse.json({
            members: members.map((m: any) => ({
                userId: m.user_id,
                email: m.users?.email || 'Unknown',
                role: m.role
            })),
            invites: invites.map((i: any) => ({
                id: i.id,
                email: i.email,
                role: i.role,
                status: 'Pending'
            }))
        });
    } catch (err) {
        console.error('API /api/team/members GET Error:', err);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const { teamId, targetUserId, newRole } = await req.json();

        if (!teamId || !targetUserId || !newRole) {
            return new NextResponse('Missing required fields', { status: 400 });
        }

        // Verify user is an admin of the team
        const { data: member, error: memberError } = await supabase
            .from('team_members')
            .select('role')
            .eq('team_id', teamId)
            .eq('user_id', user.id)
            .single();

        if (memberError || member?.role !== 'Admin') {
            return new NextResponse('Unauthorized', { status: 403 });
        }

        // Prevent users from changing their own role
        if (targetUserId === user.id) {
            return new NextResponse('You cannot change your own role', { status: 400 });
        }

        // Prevent downgrading the last admin
        if (newRole !== 'Admin') {
            const { data: targetMember } = await supabaseAdmin
                .from('team_members')
                .select('role')
                .eq('team_id', teamId)
                .eq('user_id', targetUserId)
                .single();

            if (targetMember?.role === 'Admin') {
                const { count } = await supabaseAdmin
                    .from('team_members')
                    .select('*', { count: 'exact', head: true })
                    .eq('team_id', teamId)
                    .eq('role', 'Admin');

                if (count && count <= 1) {
                    return new NextResponse('Cannot downgrade the last admin. Please promote another member to Admin first.', { status: 400 });
                }
            }
        }

        // Update member role
        const { error: updateError } = await supabaseAdmin
            .from('team_members')
            .update({ role: newRole })
            .eq('team_id', teamId)
            .eq('user_id', targetUserId);

        if (updateError) throw updateError;

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('API /api/team/members PATCH Error:', err);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const { searchParams } = new URL(req.url);
        const teamId = searchParams.get('teamId');
        const targetUserId = searchParams.get('userId');
        const inviteId = searchParams.get('inviteId');

        if (!teamId || (!targetUserId && !inviteId)) {
            return new NextResponse('Missing required fields', { status: 400 });
        }

        // Verify user is an admin of the team
        const { data: member, error: memberError } = await supabase
            .from('team_members')
            .select('role')
            .eq('team_id', teamId)
            .eq('user_id', user.id)
            .single();

        if (memberError || member?.role !== 'Admin') {
            return new NextResponse('Unauthorized', { status: 403 });
        }

        if (targetUserId) {
            // Check if user is trying to remove themselves
            if (targetUserId === user.id) {
                return new NextResponse('You cannot remove yourself from the team here', { status: 400 });
            }

            const { error: deleteError } = await supabaseAdmin
                .from('team_members')
                .delete()
                .eq('team_id', teamId)
                .eq('user_id', targetUserId);

            if (deleteError) throw deleteError;
        } else if (inviteId) {
            const { error: deleteError } = await supabaseAdmin
                .from('team_invites')
                .delete()
                .eq('id', inviteId)
                .eq('team_id', teamId);

            if (deleteError) throw deleteError;
        }

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('API /api/team/members DELETE Error:', err);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const supabase = await createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const { teamId, email, role } = await req.json();

        if (!teamId || !email || !role) {
            return new NextResponse('Missing required fields', { status: 400 });
        }

        // Verify user is an admin of the team
        const { data: member, error: memberError } = await supabase
            .from('team_members')
            .select('role')
            .eq('team_id', teamId)
            .eq('user_id', user.id)
            .single();

        if (memberError || member?.role !== 'Admin') {
            return new NextResponse('Unauthorized', { status: 403 });
        }

        // Check if already a member
        const { data: existingUser } = await supabaseAdmin
            .from('users')
            .select('id')
            .eq('email', email.trim().toLowerCase())
            .maybeSingle();

        if (existingUser) {
            const { data: existingMember } = await supabaseAdmin
                .from('team_members')
                .select('user_id')
                .eq('team_id', teamId)
                .eq('user_id', existingUser.id)
                .maybeSingle();

            if (existingMember) {
                return new NextResponse('User is already a member of this team', { status: 400 });
            }
        }

        // Check if already invited
        const { data: existingInvite } = await supabaseAdmin
            .from('team_invites')
            .select('id')
            .eq('team_id', teamId)
            .eq('email', email.trim().toLowerCase())
            .maybeSingle();

        if (existingInvite) {
            return new NextResponse('User is already invited to this team', { status: 400 });
        }

        // Create invite
        const { data: inviteData, error: inviteError } = await supabaseAdmin
            .from('team_invites')
            .insert({
                team_id: teamId,
                email: email.trim().toLowerCase(),
                role: role,
                invited_by: user.id
            })
            .select('token')
            .single();

        if (inviteError) throw inviteError;

        return NextResponse.json({ success: true, token: inviteData.token });
    } catch (err) {
        console.error('API /api/team/members POST Error:', err);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}

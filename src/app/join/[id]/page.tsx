import { createClient } from '@/utils/supabase/server';
import { supabaseAdmin } from '@/utils/supabase/admin';
import { redirect } from 'next/navigation';
import JoinTeamFlow from './join-flow';

export default async function JoinTeamPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const token = resolvedParams.id;
  
  if (!token) {
    redirect('/');
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Validate Token exists and get Team ID
  const { data: inviteInfo, error: inviteError } = await supabaseAdmin
    .from('team_invites')
    .select('team_id, expires_at, accepted, invited_by')
    .eq('token', token)
    .single();

  if (inviteError || !inviteInfo) {
    return (
      <main className="min-h-screen bg-black flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full p-8 rounded-2xl text-center">
            <h1 className="font-playfair text-3xl font-bold mb-3 text-white">Invalid Invite Link</h1>
            <p className="font-archivo text-[#888] text-sm mb-6">This team invite link is invalid or has been permanently removed.</p>
          </div>
        </div>
      </main>
    );
  }

  // Fetch inviter info
  const { data: inviterData } = await supabaseAdmin
    .from('users')
    .select('full_name')
    .eq('id', inviteInfo.invited_by)
    .single();

  const inviterName = inviterData?.full_name || "Someone";

  // Check expiration
  if (new Date(inviteInfo.expires_at) < new Date()) {
    return (
      <main className="min-h-screen bg-black flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full p-8 rounded-2xl text-center">
            <h1 className="font-playfair text-3xl font-bold mb-3 text-white">Invite Expired</h1>
            <p className="font-archivo text-[#888] text-sm mb-6">This invite link has expired (7 day limit). Please ask the team admin for a new link.</p>
          </div>
        </div>
      </main>
    );
  }

  const teamId = inviteInfo.team_id;

  // Validate Team exists
  const { data: teamData, error: teamError } = await supabaseAdmin
    .from('teams')
    .select('name')
    .eq('id', teamId)
    .single();

  if (teamError || !teamData) {
    return (
      <main className="min-h-screen bg-black flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full p-8 rounded-2xl text-center">
            <h1 className="font-playfair text-3xl font-bold mb-3 text-white">Team Not Found</h1>
            <p className="font-archivo text-[#888] text-sm mb-6">The team associated with this invite no longer exists.</p>
          </div>
        </div>
      </main>
    );
  }

  // Determine user's active status against the team
  let status = 'guest'; // guest, member, invited, uninvited

  if (user && user.email) {
    const { data: memberData } = await supabaseAdmin
      .from('team_members')
      .select('id')
      .eq('team_id', teamId)
      .eq('user_id', user.id)
      .maybeSingle();

    if (memberData) {
      redirect('/'); // Redirect back if already accepted
    }

    const { data: userInviteData } = await supabaseAdmin
      .from('team_invites')
      .select('id')
      .eq('team_id', teamId)
      .ilike('email', user.email)
      .eq('accepted', false)
      .maybeSingle();

    if (userInviteData) {
      status = 'invited';
    } else {
      status = 'uninvited';
    }
  }

  return (
    <main className="min-h-screen bg-black flex flex-col relative overflow-hidden font-archivo">
      
      <div className="relative z-10 flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full p-6 rounded-2xl text-center relative">
          
          <div className="w-16 h-16 bg-gradient-to-b from-[#C68E17]/20 to-[#0a0a0a] rounded-xl flex items-center justify-center mx-auto mb-6 shadow-inner">
             <svg className="w-8 h-8 text-[#C68E17]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
             </svg>
          </div>

          <h1 className="font-playfair text-4xl font-semibold mb-6 text-white tracking-tight">
            Join {teamData.name}
          </h1>
          
          <p className="font-archivo text-sm text-[#a0a0a0] mb-8 leading-relaxed px-2">
             <span className="text-[#C68E17] font-medium">{inviterName}</span> has invited you to collaborate with <span className="font-semibold text-white">{teamData.name}</span> on Ore AI.
          </p>

          <JoinTeamFlow 
            token={token} 
            serverStatus={status} 
            userEmail={user?.email} 
            teamName={teamData.name}
            inviterName={inviterName}
          />
        </div>
      </div>
    </main>
  );
}

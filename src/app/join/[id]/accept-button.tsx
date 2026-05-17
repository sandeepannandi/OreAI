'use client';
import { useState } from 'react';

export default function AcceptInviteButton({ teamId, status, userEmail }: { teamId: string, status: string, userEmail?: string }) {
  const [loading, setLoading] = useState(false);

  if (status === 'guest') {
    return (
      <div className="space-y-4">
        <p className="text-xs text-[#888] font-archivo leading-relaxed">
          Please sign in or create an account to accept this invite.
        </p>
        <button 
          onClick={() => {
             alert("Please use the 'Sign In' button in the navigation bar to log into your account first, then reload this page.");
          }}
          className="w-full py-3 px-4 rounded-xl bg-black text-white hover:bg-[#222] transition-colors font-semibold text-sm font-archivo shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
        >
          I am logged in (Reload)
        </button>
      </div>
    );
  }

  if (status === 'uninvited') {
    return (
      <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-left">
        <p className="text-sm text-red-800 font-archivo font-bold mb-1">Access Denied</p>
        <p className="text-xs text-red-600 font-archivo leading-relaxed">
          The email <strong>{userEmail}</strong> is not listed on the invite list for this team. Please ensure you are signed in with the correct email address.
        </p>
      </div>
    );
  }

  const handleJoin = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/team/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamId })
      });

      if (res.ok) {
        // Force fully reload window and let them go to the Dashboard
        window.location.href = '/'; 
      } else {
        const text = await res.text();
        alert(`Failed to join: ${text}`);
      }
    } catch (err) {
      alert("A network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handleJoin}
      disabled={loading}
      className="w-full py-3 px-4 rounded-xl bg-[#C68E17] text-white hover:bg-[#b07d14] transition-all shadow-[0_8px_30px_rgba(198,142,23,0.3)] font-semibold text-sm font-archivo flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          Joining Team...
        </>
      ) : (
        "Accept Invitation"
      )}
    </button>
  );
}

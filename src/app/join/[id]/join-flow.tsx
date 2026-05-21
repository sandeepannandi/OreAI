'use client';
import { useState, useEffect, useId } from 'react';
import SignInModal from '@/app/signinmodal';
import { supabaseClient } from '@/lib/supabaseClient';
import { Mail, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JoinTeamFlow({ 
  token, 
  serverStatus, 
  userEmail,
  teamName,
  inviterName 
}: { 
  token: string, 
  serverStatus: string, 
  userEmail?: string,
  teamName: string,
  inviterName: string
}) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [step, setStep] = useState(serverStatus === 'guest' ? 'enter_email' : serverStatus);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const modalId = useId();

  useEffect(() => {
    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange((event, session) => {
      if (session) {
        if (step === 'email_valid' || step === 'enter_email') {
          setIsSignInModalOpen(false);
          setStep('invited'); 
        }
      }
    });
    return () => subscription.unsubscribe();
  }, [step]);

  const handleVerifyEmail = async () => {
    if (!email || !email.includes('@')) {
        setErrorMsg("Please enter a valid email address.");
        return;
    }
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/team/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, email })
      });
      const data = await res.json();
      if (data.valid) {
        setStep('email_valid');
      } else {
        setErrorMsg(data.message || "This email hasn't been invited to the team.");
      }
    } catch {
      setErrorMsg("Error verifying invite. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/team/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });

      if (res.ok) {
        const data = await res.json();
        setStep('success');
        // Small delay to show success state before redirecting
        setTimeout(() => {
            window.location.href = data.teamId ? `/team/${data.teamId}` : '/'; 
        }, 1500);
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

  if (step === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center p-8 bg-black/40 border border-[#C68E17]/20 rounded-2xl"
      >
        <div className="w-16 h-16 bg-[#C68E17]/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 text-[#C68E17]" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Welcome to {teamName}!</h3>
        <p className="text-sm text-[#888] mb-6">You've successfully joined the team. Redirecting you to your new workspace...</p>
        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.5, ease: "linear" }}
            className="h-full bg-[#C68E17]"
          />
        </div>
      </motion.div>
    );
  }

  if (step === 'enter_email') {
    return (
      <div className="space-y-6 text-left w-full">
        <div>
          <label className="text-xs font-archivo text-[#888] font-medium block mb-2 px-1">Confirm your email to join</label>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
              onKeyDown={(e) => { if(e.key === 'Enter') handleVerifyEmail() }}
              placeholder="alex@company.com"
              className={`w-full pl-4 pr-4 py-3 bg-black/40 border text-white rounded-xl font-archivo text-sm focus:outline-none transition-all outline-none ring-0 ${errorMsg ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 'border-white/10 focus:border-[#C68E17] hover:border-white/20 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]'}`}
            />
          </div>
          
          <AnimatePresence>
            {errorMsg && (
                <motion.div 
                    initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-1.5 mt-2.5 px-2 text-red-500 text-xs font-medium font-archivo"
                >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>{errorMsg}</span>
                </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={handleVerifyEmail}
          disabled={loading || !email.includes('@')}
          className="w-full py-3 px-4 rounded-xl bg-[#C68E17] text-white disabled:opacity-50 transition-all font-semibold text-sm font-archivo flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(198,142,23,0.3)] hover:bg-[#b07d14] duration-300"
        >
          {loading ? (
             <div className="w-4 h-4 rounded-full border-[2.5px] border-white/30 border-t-white animate-spin" />
          ) : (
            <>Continue</>
          )}
        </button>
      </div>
    );
  }

  if (step === 'email_valid') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-left">
        <div className="p-5 bg-[#C68E17]/10 border border-[#C68E17]/10 rounded-xl flex items-start relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-base text-[#C68E17] font-archivo font-semibold mb-1">Invite Verified!</p>
            <p className="text-sm text-[#C68E17]/70 font-archivo leading-relaxed">
              You're on the list. Please sign in or create your account using <strong>{email}</strong> to finalize joining.
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsSignInModalOpen(true)}
          className="w-full py-2.5 px-4 rounded-xl bg-[#C68E17] text-white hover:bg-[#b07d14] transition-all duration-300 font-medium text-sm font-archivo shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          Sign in to Join
        </button>

        <SignInModal id={modalId} open={isSignInModalOpen} onClose={() => setIsSignInModalOpen(false)} />
      </motion.div>
    );
  }

  if (step === 'uninvited') {
    return (
      <div className="p-5 bg-red-500/10 border border-red-500/10 rounded-xl text-left flex items-start">
         <div>
            <p className="text-base text-red-400 font-archivo font-semibold mb-1">Access Denied</p>
            <p className="text-sm text-red-400/80 font-archivo leading-relaxed">
            The account <strong>{userEmail}</strong> is not listed on the invite list for this team. Please ensure you are signed in with the correct email address.
            </p>
        </div>
      </div>
    );
  }

  // Final step: 'invited'
  return (
    <motion.button 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      onClick={handleJoin}
      disabled={loading}
      className="w-full py-2.5 px-4 rounded-xl bg-[#C68E17] text-white transition-all hover:bg-[#b07d14] font-medium text-sm duration-300 font-archivo flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <div className="w-4 h-4 rounded-full border-[2.5px] border-white/30 border-t-white animate-spin" />
          Joining Team
        </>
      ) : (
        "Accept Invitation"
      )}
    </motion.button>
  );
}

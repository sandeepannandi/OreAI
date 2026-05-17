'use client';
import { useState, useEffect, useId } from 'react';
import SignInModal from '@/app/signinmodal';
import { supabaseClient } from '@/lib/supabaseClient';
import { Mail, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JoinTeamFlow({ teamId, serverStatus, userEmail }: { teamId: string, serverStatus: string, userEmail?: string }) {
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
        body: JSON.stringify({ teamId, email })
      });
      const data = await res.json();
      if (data.valid) {
        setStep('email_valid');
      } else {
        setErrorMsg("This email hasn't been invited to the team.");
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
        body: JSON.stringify({ teamId })
      });

      if (res.ok) {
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
        <div className="p-5 bg-[#C68E17]/10 border border-[#C68E17]/20 rounded-2xl flex items-start gap-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C68E17]/10 blur-[40px] rounded-full" />
          <CheckCircle2 className="w-6 h-6 text-[#C68E17] shrink-0 mt-0.5 relative z-10" />
          <div className="relative z-10">
            <p className="text-[15px] text-[#C68E17] font-archivo font-bold mb-1">Invite Verified!</p>
            <p className="text-sm text-[#C68E17]/80 font-archivo leading-relaxed">
              You're on the list. Please sign in or create your account using <strong>{email}</strong> to finalize joining.
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsSignInModalOpen(true)}
          className="w-full py-3.5 px-4 rounded-2xl bg-white text-black hover:bg-[#f5f5f5] transition-all font-bold text-[15px] font-archivo shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-[0.98]"
        >
          Sign in to Join
        </button>

        <SignInModal id={modalId} open={isSignInModalOpen} onClose={() => setIsSignInModalOpen(false)} />
      </motion.div>
    );
  }

  if (step === 'uninvited') {
    return (
      <div className="p-5 bg-red-500/10 border border-red-500/20 rounded-2xl text-left flex items-start gap-3">
         <XCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
         <div>
            <p className="text-[15px] text-red-400 font-archivo font-bold mb-1">Access Denied</p>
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
      className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-b from-[#C68E17] to-[#b07d14] text-white transition-all shadow-[0_0_30px_rgba(198,142,23,0.4)] hover:shadow-[0_0_40px_rgba(198,142,23,0.6)] active:scale-[0.98] font-bold text-[15px] font-archivo flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <div className="w-5 h-5 rounded-full border-[2.5px] border-white/30 border-t-white animate-spin" />
          Joining Team...
        </>
      ) : (
        "Accept Invitation"
      )}
    </motion.button>
  );
}

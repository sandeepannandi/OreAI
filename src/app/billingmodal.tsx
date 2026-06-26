"use client";

import { useState, useEffect } from "react";
import { X, ExternalLink, Loader2, CreditCard, Receipt, Calendar } from "lucide-react";

type BillingModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
  subscription: {
    plan_id: string;
    status: string;
    current_period_end?: string;
  } | null;
};

export default function BillingModal({
  id,
  open,
  onClose,
  subscription,
}: BillingModalProps) {
  const [isPortalLoading, setIsPortalLoading] = useState(false);

  const handleManageBilling = async () => {
    setIsPortalLoading(true);
    try {
      const response = await fetch("/api/portal", { method: "POST" });
      if (!response.ok) throw new Error("Failed to get portal link");
      const { url } = await response.json();
      window.open(url, "_blank");
    } catch (err) {
      console.error(err);
      alert("Failed to open billing portal. Please try again.");
    } finally {
      setIsPortalLoading(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isCancelling = subscription?.status === 'cancelling' || subscription?.status === 'canceled';

  return (
    <div
      id={id}
      className={`fixed inset-0 z-[1000] flex items-center justify-center px-4 transition-all duration-200 ${open
          ? "pointer-events-auto opacity-100 backdrop-blur-sm"
          : "pointer-events-none opacity-0"
        } bg-black/40`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-xl max-h-[90vh] transform rounded-xl bg-white/98 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 overflow-hidden ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
          }`}
      >
        <div className="flex items-start justify-between px-6 pt-5 pb-4">
          <div>
            <h2
              id={`${id}-title`}
              className="font-playfair text-2xl font-semibold text-[#111]"
            >
              Billing & Subscription
            </h2>
            <p className="font-archivo text-sm text-[#555] mt-1">
              Manage your premium plan and view invoices
            </p>
          </div>
          
        </div>

        <div className="px-6 pb-6 overflow-y-auto custom-scrollbar-light">
          {/* Plan Card */}
          <div className="bg-[#fffcf5] border border-[#f0e6cc] rounded-2xl p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
               <div>
                 <div className="font-archivo text-[11px] font-semibold text-[#c68e17] uppercase tracking-wider mb-1">
                   Current Plan
                 </div>
                 <div className="font-playfair text-2xl font-semibold text-[#111] capitalize">
                   {subscription?.plan_id.split('_')[0] || "Free"}
                 </div>
               </div>
               <div className={`px-3 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-tight ${
                 isCancelling ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-[#c68e17] text-white'
               }`}>
                 {subscription?.status || 'Inactive'}
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-[#f0e6cc]/50">
                <div className="flex items-start gap-3">
                   <div className="mt-1 p-1.5 bg-white rounded-lg border border-[#f0e6cc]">
                      <Calendar className="w-4 h-4 text-[#c68e17]" />
                   </div>
                   <div>
                      <div className="font-archivo text-[10px] text-[#888] uppercase font-semibold tracking-tight">
                        {isCancelling ? "Access Until" : "Renewal Date"}
                      </div>
                      <div className="font-archivo text-sm font-semibold text-[#111]">
                        {formatDate(subscription?.current_period_end)}
                      </div>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="mt-1 p-1.5 bg-white rounded-lg border border-[#f0e6cc]">
                      <CreditCard className="w-4 h-4 text-[#c68e17]" />
                   </div>
                   <div>
                      <div className="font-archivo text-[10px] text-[#888] uppercase font-semibold tracking-tight">
                        Billing Method
                      </div>
                      <div className="font-archivo text-sm font-semibold text-[#111]">
                        Dodo Payments Secure
                      </div>
                   </div>
                </div>
            </div>
          </div>

          <div className="space-y-4">
            {!subscription || subscription.plan_id.startsWith('free') ? (
              <div className="bg-[#fffcf5] border border-[#f0e6cc] rounded-xl p-4 flex items-center justify-center">
                <p className="font-archivo text-center text-sm text-[#c68e17] leading-relaxed">
                  You are currently on the <strong>Free plan</strong>. Billing management and the customer portal are only available for users with an active or past premium subscription.
                </p>
              </div>
            ) : (
              <>
                <div className="font-archivo text-sm text-[#444] leading-relaxed">
                  To update your payment method, view your full billing history, or download PDF invoices, please use the secure Dodo Payments portal.
                </div>
                
                <button
                  onClick={handleManageBilling}
                  disabled={isPortalLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#c68e17] px-4 py-3 font-archivo text-sm font-semibold text-white hover:bg-[#b07d14] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.2)] disabled:opacity-70"
                >
                  {isPortalLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Manage Billing & Invoices
                    </>
                  )}
                </button>
              </>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-[#eee]">
            <p className="font-archivo text-[11px] text-[#666] text-center">
              Your payments are securely processed by Dodo Payments. <br/>
              © 2026 Ore AI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

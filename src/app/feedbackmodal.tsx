"use client";

import { useState, useEffect } from "react";
import { Loader2, MessageSquare } from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";

type FeedbackModalProps = {
  isOpen: boolean;
  onClose: () => void;
  userId: string | null;
  userEmail: string;
  userName: string;
};

export default function FeedbackModal({
  isOpen,
  onClose,
  userId,
  userEmail,
  userName,
}: FeedbackModalProps) {
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setFeedback("");
      setIsLoading(false);
      setIsSuccess(false);
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!feedback.trim() || isLoading) return;

    setIsLoading(true);
    
    try {
      const { error } = await supabaseClient.from("feedbacks").insert({
        user_id: userId,
        user_email: userEmail,
        user_name: userName,
        content: feedback.trim(),
      });

      if (error) throw error;

      setIsSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Failed to submit feedback:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-200 ${
        isOpen
          ? "pointer-events-auto opacity-100 backdrop-blur-sm"
          : "pointer-events-none opacity-0"
      } bg-black/20`}
      role="dialog"
      aria-modal="true"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-md transform rounded-xl bg-white/98 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-playfair text-xl font-semibold text-[#111]">
              Share your feedback
            </h2>
            <p className="font-archivo mt-1 text-sm text-[#555]">
              Help us improve Ore AI. We'd love to hear your thoughts, suggestions, or issues.
            </p>
          </div>
        </div>

        {isSuccess ? (
          <div className="mt-8 mb-4 text-center">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="font-archivo text-[#111] font-medium">Thank you for your feedback!</p>
          </div>
        ) : (
          <>
            <div className="mt-4">
              <textarea
                placeholder="Write your feedback here..."
                className="w-full h-32 font-archivo bg-[#f5f5f5] border border-[#e1e1e1] rounded-lg px-3 py-2 text-sm text-[#111] placeholder:text-[#999] focus:outline-none focus:border-[#C68E17] resize-none"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                autoFocus
              />
            </div>

            <div className="mt-6 flex justify-end gap-3 font-archivo text-sm">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!feedback.trim() || isLoading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C68E17] text-white hover:bg-[#b07d14] transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Feedback
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

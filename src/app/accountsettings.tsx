"use client";

import { X, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

type AccountSettingsModalProps = {
  id: string;
  open: boolean;
  onClose: () => void;
  userName?: string;
  userEmail?: string;
  onDelete: () => Promise<void>;
};

export default function AccountSettingsModal({
  id,
  open,
  onClose,
  userName = "Name",
  userEmail = "example@email.com",
  onDelete
}: AccountSettingsModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    
    try {
      setIsDeleting(true);
      await onDelete();
    } catch (error) {
      console.error("Delete failed:", error);
      setIsDeleting(false);
      setConfirmDelete(false);
    }
  };

  useEffect(() => {
    if (!open) {
      setConfirmDelete(false);
      setIsDeleting(false);
    }
  }, [open]);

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
        <div className="flex items-start justify-between px-6 pt-5 pb-3">
          <div>
            <h2
              id={`${id}-title`}
              className="font-playfair text-2xl font-semibold text-[#111]"
            >
              Account Settings
            </h2>
            <p className="font-archivo text-sm text-[#555] mt-1">
              Manage your account information
            </p>
          </div>

        </div>

        <div className="px-6 pb-6 overflow-y-auto custom-scrollbar-light max-h-[75vh]">
          <div className="font-archivo text-md font-medium text-[#c68e17] mb-4">
            Account Information
          </div>

          <div className="space-y-3 font-archivo text-sm text-[#111]">
            <div>
              <div className="text-[#444] mb-1 text-xs">Name</div>
              <div className="font-medium text-[#000]">{userName}</div>
            </div>
            <div>
              <div className="text-[#444] mb-1 text-xs">Email</div>
              <div className="font-medium text-[#000] break-all">{userEmail}</div>
            </div>
          </div>

          <div className="my-6 h-px bg-[#e6e6e6]" />

          <div className="font-archivo text-md font-medium text-[#d62828] mb-2">
            Danger Zone
          </div>
          <p className="font-archivo text-sm text-[#444] mb-4 leading-relaxed">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button
            type="button"
            disabled={isDeleting}
            onClick={handleDelete}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2.5 font-archivo text-sm transition-colors ${
              confirmDelete 
                ? "bg-red-600 border-red-600 text-white hover:bg-red-700" 
                : "border-[#e0e0e0] text-[#111] hover:bg-[#f7f7f7]"
            } ${isDeleting ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isDeleting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            {isDeleting ? "Deleting..." : confirmDelete ? "Confirm Delete" : "Delete Account"}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Move, Plus, Cog, CreditCard, Mail, LogOut, Trash2 } from "lucide-react";
import { supabaseClient } from "../../lib/supabaseClient";
import AccountSettingsModal from "../accountsettings";
import CreateNewModal from "../createnewmodal";

export default function BrandPage() {
  const [messages, setMessages] = useState<
    Array<{ type: "user" | "assistant"; content: string }>
  >([]);
  const [input, setInput] = useState("");
  const [authChecking, setAuthChecking] = useState(true);
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingStage, setThinkingStage] = useState<"thinking" | "extracting" | "creating" | null>(null);
  const [dimensionOpen, setDimensionOpen] = useState(false);
  const [selectedDimension, setSelectedDimension] = useState("Auto (AI decides)");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCreateNewOpen, setIsCreateNewOpen] = useState(false);
  const searchParams = useSearchParams();
  const initialNewWorkspace = searchParams.get("new") === "1";
  const [isNewWorkspace, setIsNewWorkspace] = useState(initialNewWorkspace);
  const [newWorkspaceUrl, setNewWorkspaceUrl] = useState("");
  const [userName, setUserName] = useState<string>("Name");
  const [userEmail, setUserEmail] = useState<string>("example@email.com");
  const accountModalId = useId();
  const createNewModalId = useId();
  const profileRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<NodeJS.Timeout[]>([]);
  const router = useRouter();

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(
    () => () => {
      clearTimers();
    },
    []
  );

  // Protect brand page: require authenticated session
  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      const { data, error } = await supabaseClient.auth.getSession();

      if (error || !data.session) {
        router.replace("/?signin=1");
        return;
      }

      const profile = data.session.user;
      const displayName =
        (profile.user_metadata?.full_name as string | undefined) ||
        (profile.user_metadata?.name as string | undefined) ||
        profile.email ||
        "Name";
      const email = profile.email || "example@email.com";
      setUserName(displayName);
      setUserEmail(email);

      // If user arrived with ?new=1 (e.g. first sign-in), start in new workspace mode
      if (initialNewWorkspace) {
        setIsNewWorkspace(true);
      }

      if (isMounted) {
        setAuthChecking(false);
      }
    };

    void checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  useEffect(() => {
    if (!isProfileOpen) return;
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isProfileOpen]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { type: "user" as const, content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    clearTimers();

    setIsThinking(true);
    setThinkingStage("thinking");

    const extractingTimer = setTimeout(() => setThinkingStage("extracting"), 900);
    const creatingTimer = setTimeout(() => setThinkingStage("creating"), 1800);
    const doneTimer = setTimeout(() => {
      setIsThinking(false);
      setThinkingStage(null);
      setMessages((prev) => [
        ...prev,
        {
          type: "assistant",
          content: "Creating your preview now. I’ll surface your brand assets shortly.",
        },
      ]);
    }, 2800);

    timersRef.current.push(extractingTimer, creatingTimer, doneTimer);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  if (authChecking) {
    return null;
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Left Chat Section */}
      <div className="w-full md:w-[380px] flex flex-col border-r border-[#aeaeae]/20 bg-[#000]">
        {/* Header */}
        <div className="flex items-center justify-between pl-4 pr-3 pt-3 pb-3">
          <div className="flex items-center gap-3">
            <Image
              src="/icon.png"
              alt="Ore logo"
              width={24}
              height={24}
              className="h-6 w-6 rounded-md"
            />
            <span className="font-archivo text-lg font-semibold text-[#fff]">Ore</span>
          </div>
        </div>

        {!isNewWorkspace && (
          <>
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto scroll-hidden p-4 space-y-4">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <div className="font-playfair text-2xl font-medium text-[#C68E17] mb-2">
                    Welcome to Ore
                  </div>
                  <p className="font-archivo text-sm text-[#888] max-w-xs">
                    Start a conversation to refine your brand assets.
                  </p>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 break-words ${
                      message.type === "user"
                        ? "bg-[#C68E17] text-white"
                        : "bg-[#1f1f1f] text-[#e0e0e0]"
                    }`}
                  >
                    <p className="font-archivo text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex justify-start px-1">
                  <span className="font-archivo text-sm thinking-glow">
                    {thinkingStage === "creating"
                      ? "Creating..."
                      : thinkingStage === "extracting"
                      ? "Extracting..."
                      : "Thinking..."}
                  </span>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4">
              <form onSubmit={handleSubmit} className="space-y-2">
                <div>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.ctrlKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder="Posters, merch, designs, anything..."
                    rows={3}
                    className="w-full font-archivo bg-[#fff]/20 rounded-lg px-4 py-3 text-sm text-white placeholder:text-[#777] focus:outline-none transition-colors resize-none"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 mb-3 relative">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setDimensionOpen((prev) => !prev)}
                      className="font-archivo text-xs text-[#888] px-3 py-1.5 hover:bg-[#1a1a1a] rounded-lg transition-colors flex items-center gap-1"
                      aria-haspopup="listbox"
                      aria-expanded={dimensionOpen}
                    >
                      <Move className="w-3 h-3" />
                      <span>{selectedDimension}</span>
                      <svg
                        viewBox="0 0 24 24"
                        className={`w-3 h-3 transition-transform ${dimensionOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    {dimensionOpen && (
                      <div className="absolute bottom-full right-0 mb-2 w-48 rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
                        <div className="max-h-72 overflow-y-auto scroll-hidden py-1 px-1">
                          {[
                            "Square (1:1)",
                            "Portrait (2:3)",
                            "Portrait (3:4)",
                            "Social (4:5)",
                            "Mobile (9:16)",
                            "Landscape (3:2)",
                            "Landscape (4:3)",
                            "Classic (5:4)",
                            "Widescreen (16:9)",
                            "Cinematic (21:9)",
                            "Auto (AI decides)",
                          ].map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => {
                                setSelectedDimension(item);
                                setDimensionOpen(false);
                              }}
                              className={`w-full text-left rounded-md px-3 py-2 text-xs font-archivo hover:bg-[#1a1a1a] transition-colors ${
                                selectedDimension === item ? "text-[#C68E17]" : "text-[#ccc]"
                              }`}
                              role="option"
                              aria-selected={selectedDimension === item}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-8 h-8 bg-[#C68E17] hover:bg-[#b07d14] rounded-lg flex items-center justify-center transition-colors flex-shrink-0"
                    aria-label="Send message"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 4.75v14.5M12 4.75l5.25 5.25M12 4.75 6.75 10" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </>
        )}

        {isNewWorkspace && (
          <div className="flex-1 flex flex-col">
            <div className="flex-1 flex flex-col justify-center p-4 gap-4">
              <p className="font-playfair text-xl font-medium text-[#C68E17] mb-1">
                Paste a URL and leave it to Ore
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="https://yourwebsite.com"
                  className="flex-1 font-archivo bg-[#111] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white placeholder:text-[#777] focus:outline-none"
                  value={newWorkspaceUrl}
                  onChange={(e) => setNewWorkspaceUrl(e.target.value)}
                />
                <button
                  type="button"
                  className="w-9 h-9 bg-[#C68E17] hover:bg-[#b07d14] rounded-lg flex items-center justify-center transition-colors"
                  onClick={() => {
                    const trimmed = newWorkspaceUrl.trim();
                    if (!trimmed.startsWith("https://")) {
                      return;
                    }
                    try {
                      const url = new URL(trimmed);
                      const host = url.hostname;
                      if (!host || !host.includes(".")) {
                        return;
                      }
                      setIsNewWorkspace(false);
                    } catch {
                      // invalid URL, do nothing
                      return;
                    }
                  }}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 25 25"
                    className="h-5 w-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 4.75v14.5M12 4.75l5.25 5.25M12 4.75 6.75 10" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Main Section */}
      <div className="flex-1 flex flex-col bg-[#000]">
        {/* Top Bar */}
        <div className="flex items-center justify-between pl-4 pr-3 pt-2 pb-2">
          <div className="flex items-center gap-4"></div>
          <div className="flex items-center gap-5" ref={profileRef}>
            <button
              type="button"
              onClick={() => setIsCreateNewOpen(true)}
              className="flex items-center gap-1 font-archivo text-sm px-3 py-[6px] bg-[#C68E17] hover:bg-[#b07d14] rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create New</span>
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen((prev) => !prev)}
                className="h-9 w-9 mt-2 rounded-full overflow-hidden border border-[#C68E17]/50 bg-[#111]"
                aria-haspopup="menu"
                aria-expanded={isProfileOpen}
              >
                <Image
                  src="/uploads/pfp.webp"
                  alt="Profile"
                  width={38}
                  height={38}
                  className="h-full w-full mt-[3px] object-cover"
                  priority
                />
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-72 rounded-xl border border-[#2a2a2a] bg-[#0f0f0f] shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition duration-150 ease-out origin-top-right opacity-100 scale-100">
                  <div className="px-4 py-3 border-b border-[#1f1f1f]">
                    <div className="font-archivo text-sm font-semibold text-white">{userName}</div>
                    <div className="font-archivo text-xs text-[#9a9a9a]">{userEmail}</div>
                  </div>
                  <div className="py-1 px-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileOpen(false);
                        setIsAccountOpen(true);
                      }}
                      className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                    >
                      <Cog className="w-4 h-4 text-[#cfcfcf]" /> Account Settings
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                    >
                      <CreditCard className="w-4 h-4 text-[#cfcfcf]" /> Manage Subscription
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-white hover:bg-[#1a1a1a] transition-colors text-left"
                    >
                      <Mail className="w-4 h-4 text-[#cfcfcf]" /> Contact
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 rounded-md py-2 font-archivo text-sm text-[#e54646] hover:bg-[#1a1a1a] transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Preview Area */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <div className="mb-6 opacity-20">
              <Image
                src="/icon.png"
                alt="Ore logo"
                width={120}
                height={120}
                className="h-30 w-30 mx-auto"
              />
            </div>
            <p className="font-archivo text-lg text-[#666]">
              Your preview will appear here
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-4 p-3 border-t border-[#aeaeae]/20">
          <Link
            href="#"
            className="font-archivo text-xs text-[#888] hover:text-[#C68E17] flex items-center gap-1 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
            </svg>
            Help Center
          </Link>
          <Link
            href="#"
            className="font-archivo text-xs text-[#888] hover:text-[#C68E17] flex items-center gap-1 transition-colors"
          >
            <svg viewBox="0 0 71 55" className="w-4 h-4" fill="currentColor">
              <path d="M60.1 4.7A58.7 58.7 0 0 0 45.5.8c-.4.8-.8 1.8-1.2 2.7a56.5 56.5 0 0 0-17.6 0A25 25 0 0 0 25.5.8 58.5 58.5 0 0 0 11 4.8C1.6 18.4-.2 31.7.6 44.8c5.3 3.9 10.4 6.2 15.5 7.7 1.2-1.7 2.3-3.4 3.2-5.3-1.8-.7-3.6-1.6-5.3-2.7a43 43 0 0 0 3-1.4c10 4.6 20.8 4.6 30.7 0 1 .5 2 1 3 1.4a34 34 0 0 1-5.4 2.7c.9 1.9 2 3.6 3.2 5.3 5-1.5 10.2-3.8 15.5-7.7.9-14.7-2.5-27.8-8.9-40Zm-36.6 32c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Zm23 0c-3 0-5.5-2.8-5.5-6.1 0-3.4 2.4-6.1 5.5-6.1 3 0 5.5 2.8 5.5 6.1s-2.4 6.1-5.5 6.1Z" />
            </svg>
            Join our Community
          </Link>
        </div>
      </div>
      <AccountSettingsModal
        id={accountModalId}
        open={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        name={userName}
        email={userEmail}
      />
      <CreateNewModal
        id={createNewModalId}
        open={isCreateNewOpen}
        onClose={() => setIsCreateNewOpen(false)}
        onConfirm={() => {
          setIsNewWorkspace(true);
          setMessages([]);
          setInput("");
          setIsThinking(false);
          setThinkingStage(null);
        }}
      />
    </div>
  );
}


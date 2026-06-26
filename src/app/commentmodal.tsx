"use client";

import React, { useState, useEffect, useRef } from 'react';
import { X, Send, User, Trash2, Loader2, MessageSquare, MessagesSquare, CornerRightUp } from 'lucide-react';
import { supabaseClient } from '../lib/supabaseClient';

interface Comment {
    id: string;
    content: string;
    user_id: string;
    user_name: string;
    user_email: string;
    created_at: string;
}

interface CommentModalProps {
    isOpen: boolean;
    onClose: () => void;
    assetId: string | null;
    assetType: 'image' | 'video' | null;
    assetUrl?: string;
    userId: string | null;
    userName: string | null;
    userEmail: string | null;
}

export default function CommentModal({
    isOpen,
    onClose,
    assetId,
    assetType,
    assetUrl,
    userId,
    userName,
    userEmail
}: CommentModalProps) {
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && assetId) {
            fetchComments();
        }
    }, [isOpen, assetId]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [comments]);

    const fetchComments = async () => {
        if (!assetId) return;
        setIsLoading(true);
        try {
            const { data, error } = await supabaseClient
                .from('brand_comments')
                .select('*')
                .eq('asset_id', assetId)
                .order('created_at', { ascending: true });

            if (error) throw error;
            setComments(data || []);
        } catch (err) {
            console.error("Error fetching comments:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim() || !assetId || !userId || isSending) return;

        setIsSending(true);
        try {
            const { data, error } = await supabaseClient
                .from('brand_comments')
                .insert([{
                    asset_id: assetId,
                    asset_type: assetType,
                    user_id: userId,
                    user_name: userName || 'Anonymous',
                    user_email: userEmail,
                    content: newComment.trim()
                }])
                .select()
                .single();

            if (error) throw error;
            setComments(prev => [...prev, data]);
            setNewComment("");
        } catch (err) {
            console.error("Error sending comment:", err);
        } finally {
            setIsSending(false);
        }
    };

    const handleDeleteComment = async (commentId: string) => {
        try {
            const { error } = await supabaseClient
                .from('brand_comments')
                .delete()
                .eq('id', commentId);

            if (error) throw error;
            setComments(prev => prev.filter(c => c.id !== commentId));
        } catch (err) {
            console.error("Error deleting comment:", err);
        }
    };

    return (
        <div 
            className={`fixed inset-0 z-[600] flex items-center justify-center p-4 transition-all duration-200 ${isOpen ? 'pointer-events-auto opacity-100 backdrop-blur-sm' : 'pointer-events-none opacity-0'} bg-black/40`}
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
            <div 
                className={`w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border border-black/5 transition-all duration-200 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-3'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center">
                        <div>
                            <h3 className="font-playfair text-xl font-semibold text-black">Comments</h3>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    

                    {/* Comments List */}
                    <div 
                        ref={scrollRef}
                        className="flex-1 overflow-y-auto p-4 pl-5 space-y-3 bg-white [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none]"
                    >
                        {isLoading ? (
                            <div className="h-full flex items-center justify-center">
                                <Loader2 className="w-6 h-6 text-[#C68E17] animate-spin" />
                            </div>
                        ) : comments.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center opacity-30 select-none">
                                <MessagesSquare className="w-12 h-12 mb-3" />
                                <p className="font-archivo text-sm">No comments yet.</p>
                                <p className="text-xs">Start the conversation below.</p>
                            </div>
                        ) : (
                            comments.map((comment) => (
                                <div 
                                    key={comment.id} 
                                    className="flex flex-col gap-1 items-start"
                                >
                                    <div className="flex items-center mb-0.5 px-1">
                                        <span className="text-xs font-archivo font-semibold text-black/60 truncate max-w-[120px]">
                                            {comment.user_id === userId ? 'You' : comment.user_name}
                                        </span>
                                    </div>
                                    <div className={`group relative max-w-[90%] px-3.5 py-2 rounded-full font-archivo text-[14px] leading-relaxed transition-all ${
                                        comment.user_id === userId 
                                        ? 'bg-[#C68E17] text-white rounded-tl-none' 
                                        : 'bg-[#f3f3f3] text-black rounded-tl-none border border-black/5'
                                    }`}>
                                        <div className="flex flex-wrap items-end justify-between gap-x-4">
                                            <span className="flex-1">{comment.content}</span>
                                            <span className={`text-[9px] font-archivo mt-1.5 self-end opacity-80 whitespace-nowrap`}>
                                                {new Date(comment.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        
                                        {comment.user_id === userId && (
                                            <button 
                                                onClick={() => handleDeleteComment(comment.id)}
                                                className="absolute -right-8 top-1/2 -translate-y-1/2 p-1.5 text-black/50 rounded-sm hover:bg-gray-200 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Footer Input */}
                <form 
                    onSubmit={handleSendComment}
                    className="p-4"
                >
                    <div className="relative flex items-center gap-2">
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Type a comment..."
                            className="flex-1 bg-white border border-black/10 rounded-lg px-4 py-2.5 text-sm font-archivo outline-none focus:ring-1 focus:ring-[#C68E17]/20 focus:border-[#C68E17]/30 transition-all placeholder:text-black/30"
                        />
                        <button
                            type="submit"
                            disabled={!newComment.trim() || isSending}
                            className="w-10 h-10 rounded-lg bg-[#C68E17] flex items-center justify-center text-white hover:bg-[#b07d14] transition-all disabled:opacity-50 disabled:grayscale shrink-0 active:scale-95"
                        >
                            {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <CornerRightUp className="w-5 h-5" />}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

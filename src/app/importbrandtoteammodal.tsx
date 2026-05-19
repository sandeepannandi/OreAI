"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, Loader2, Check, Search, Globe } from "lucide-react";
import { supabaseClient } from "../lib/supabaseClient";
import Image from "next/image";

type ImportBrandToTeamModalProps = {
  open: boolean;
  onClose: () => void;
  userId: string | null;
  activeTeamId: string | null;
  onSuccess: () => void;
};

interface Brand {
    id: string;
    name: string;
    site_url: string;
    logo_url: string | null;
}

export default function ImportBrandToTeamModal({
  open,
  onClose,
  userId,
  activeTeamId,
  onSuccess,
}: ImportBrandToTeamModalProps) {
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (open && userId) {
      fetchPersonalBrands();
    } else {
        setBrands([]);
        setSelectedIds([]);
        setSearchQuery("");
    }
  }, [open, userId]);

  const fetchPersonalBrands = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabaseClient
        .from("brand_data")
        .select("id, name, site_url, logo_url")
        .eq("user_id", userId)
        .is("team_id", null)
        .order("created_at", { ascending: false });

      if (data && !error) {
        setBrands(data);
      }
    } catch (err) {
      console.error("Error fetching personal brands:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleImport = async () => {
    if (selectedIds.length === 0 || !activeTeamId) return;
    
    setImporting(true);
    try {
      const { error } = await supabaseClient
        .from("brand_data")
        .update({ team_id: activeTeamId })
        .in("id", selectedIds);

      if (!error) {
        onSuccess();
        onClose();
      } else {
          console.error("Import error:", error);
      }
    } catch (err) {
      console.error("Error importing brands:", err);
    } finally {
      setImporting(false);
    }
  };

  const filteredBrands = brands.filter(b => 
    b.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.site_url?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-200 ${open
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
        className={`w-full max-w-lg transform rounded-xl bg-white/98 p-6 pb-4 shadow-[0_24px_60px_rgba(0,0,0,0.25)] transition-all duration-200 flex flex-col max-h-[85vh] ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
          }`}
      >
        <div className="flex items-start justify-between mb-2">
            <div>
                <h2 className="font-playfair text-xl font-semibold text-[#111]">
                    Import Brands to Team
                </h2>
                <p className="font-archivo mt-1 text-sm text-[#555]">
                    Select brands from your personal workspace to share with the team.
                </p>
            </div>
        </div>

        <div className="relative mt-4 mb-4 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
            <input 
                type="text"
                placeholder="Search your brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f5f5f5] border border-[#e1e1e1] rounded-lg pl-9 pr-3 py-2 text-sm text-[#111] font-archivo placeholder:text-[#999] focus:outline-none focus:border-[#C68E17] transition-all"
            />
        </div>

        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2 mb-6 min-h-[200px]">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] gap-3 text-[#999]">
                <Loader2 className="w-6 h-6 animate-spin" />
                <p className="text-xs font-archivo">Loading brands...</p>
              </div>
            ) : filteredBrands.length > 0 ? (
              filteredBrands.map((brand) => (
                <div 
                    key={brand.id}
                    onClick={() => toggleSelection(brand.id)}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer group ${
                        selectedIds.includes(brand.id) 
                        ? "bg-[#C68E17]/5 border-[#C68E17]/30" 
                        : "bg-white border-[#e1e1e1] hover:border-[#d1d1d1]"
                    }`}
                >
                    <div className="w-10 h-10 rounded-md bg-[#f9f9f9] border border-[#eee] overflow-hidden flex items-center justify-center shrink-0">
                        {brand.logo_url ? (
                            <Image src={brand.logo_url} alt={brand.name} width={40} height={40} className="w-full h-full object-contain" />
                        ) : (
                            <Globe className="w-5 h-5 text-[#ccc]" />
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-archivo text-xs font-bold text-[#111] truncate">{brand.name || brand.site_url}</h3>
                        <p className="font-archivo text-[10px] text-[#888] truncate">{brand.site_url}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                        selectedIds.includes(brand.id)
                        ? "bg-[#C68E17] border-[#C68E17]"
                        : "border-[#e1e1e1] group-hover:border-[#d1d1d1]"
                    }`}>
                        {selectedIds.includes(brand.id) && <Check className="w-3 h-3 text-white" />}
                    </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center px-10">
                <Globe className="w-10 h-10 text-[#999] mb-3" />
                <p className="text-[#999] font-archivo text-xs">
                    {searchQuery ? "No brands match your search." : "No brands found in your personal workspace."}
                </p>
              </div>
            )}
        </div>

        <div className="flex justify-end gap-3 font-archivo text-sm shrink-0 pt-2 border-t border-[#eee]">
            <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#e1e1e1] text-[#333] hover:bg-[#f5f5f5] transition-colors"
            >
                Cancel
            </button>
            <button
                type="button"
                onClick={handleImport}
                disabled={selectedIds.length === 0 || importing}
                className={`px-4 py-2 rounded-lg font-archivo transition-all flex items-center justify-center gap-2 ${
                  selectedIds.length > 0 && !importing
                    ? "bg-[#C68E17] text-white hover:bg-[#b07d14] shadow-[0_8px_30px_rgba(0,0,0,0.1)]"
                    : "bg-[#f5f5f5] text-[#999] cursor-not-allowed border border-[#e1e1e1]"
                }`}
            >
                {importing ? (
                    <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Importing...</span>
                    </>
                ) : (
                    <span>Import {selectedIds.length} {selectedIds.length === 1 ? 'Brand' : 'Brands'}</span>
                )}
            </button>
        </div>
      </div>
    </div>
  );
}

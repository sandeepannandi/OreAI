"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabaseClient } from "@/lib/supabaseClient";
import Image from "next/image";

export default function TeamBrandRedirector() {
  const router = useRouter();
  const params = useParams();
  const teamId = params.team_id as string;

  useEffect(() => {
    if (!teamId) return;

    const redirectToFirstBrand = async () => {
      const { data: workspaces } = await supabaseClient
        .from("brands")
        .select("id")
        .eq("team_id", teamId)
        .order('created_at', { ascending: false });

      if (workspaces && workspaces.length > 0) {
        router.replace(`/team/${teamId}/brand/${workspaces[0].id}`);
      } else {
        // If no brands, just go to the base team dashboard (which shows empty state)
        router.replace(`/team/${teamId}`);
      }
    };

    void redirectToFirstBrand();
  }, [teamId, router]);

  return (
    <div className="flex h-screen bg-white items-center justify-center">
      <div className="animate-pulse">
        <Image src="/icon2.webp" alt="Ore Loader" width={50} height={50} />
      </div>
    </div>
  );
}

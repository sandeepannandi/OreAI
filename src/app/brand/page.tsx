"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseClient } from "../../lib/supabaseClient";
import ExtractingAssets from "../extractingassets";
import NewUserCreateNew from "../newusercreatenew";

function BrandOnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [authChecking, setAuthChecking] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [isNewUserModalOpen, setIsNewUserModalOpen] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionUrl, setExtractionUrl] = useState("");

  useEffect(() => {
    let isMounted = true;

    const checkSessionAndWorkspaces = async () => {
      const { data, error } = await supabaseClient.auth.getSession();

      if (error || !data.session) {
        router.replace("/?signin=1");
        return;
      }

      const profile = data.session.user;
      setUserId(profile.id);

      // Check if we have an extraction URL in the query params
      const urlParam = searchParams.get("extractUrl");
      if (urlParam) {
        if (isMounted) {
            setExtractionUrl(urlParam);
            setIsExtracting(true);
            setAuthChecking(false);
        }
        return; // Don't redirect if we are extracting
      }

      // Fetch workspaces to decide redirection or modal
      const { data: workspaces, error: wsError } = await supabaseClient
        .from("brands")
        .select("id")
        .eq("user_id", profile.id)
        .is("team_id", null)
        .order('created_at', { ascending: false });

      if (isMounted) {
        setAuthChecking(false);
        if (workspaces && workspaces.length > 0) {
          // User has brands, redirect to the most recent one
          router.replace(`/brand/${workspaces[0].id}`);
        } else {
          // New user, show the modal
          setIsNewUserModalOpen(true);
        }
      }
    };

    void checkSessionAndWorkspaces();

    return () => {
      isMounted = false;
    };
  }, [router, searchParams]); // Added searchParams to dependency array

  const handleDataReady = async (data: any) => {
    if (userId) {
      try {
        console.log("Onboarding: Consolidated data received. Syncing with Supabase...");

        const brandPayload = {
          user_id: userId,
          site_url: extractionUrl,
          logo_url: data.logo,
          site_title: data.title,
          tagline: data.tagline,
          summary: data.description,
          colors: data.colors?.slice(0, 5),
          fonts: data.fonts?.slice(0, 2),
          tone: data.tone,
          aesthetic: data.aesthetic
        };

        const { data: newBrand, error } = await supabaseClient
          .from("brands")
          .insert(brandPayload)
          .select("id")
          .single();

        if (error) {
          console.error("Supabase insert error:", error);
        } else {
          console.log("Brand created successfully with ID:", newBrand.id);
        }
      } catch (err) {
        console.error("Supabase sync error:", err);
      }
    }
  };

  const handleExtractionComplete = async (data: any) => {
    console.log("Onboarding: Extraction process complete. Transitioning to dashboard...");

    if (userId) {
      const { data: brand } = await supabaseClient
        .from("brands")
        .select("id")
        .eq("user_id", userId)
        .eq("site_url", extractionUrl)
        .maybeSingle();

      if (brand) {
        router.push(`/brand/${brand.id}?new=true`);
      }
    }

    setIsExtracting(false);
  };

  if (authChecking) {
    return (
      <div className="flex h-screen bg-white items-center justify-center">
        <div className="animate-pulse">
          <Image src="/icon2.webp" alt="Ore Loader" width={50} height={50} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#000] overflow-hidden">
      {isExtracting && (
        <div className="fixed inset-0 z-50 bg-black">
          <ExtractingAssets
            extractionUrl={extractionUrl}
            onDataReady={handleDataReady}
            onComplete={handleExtractionComplete}
          />
        </div>
      )}

      <NewUserCreateNew
        id="onboarding-new-user"
        open={isNewUserModalOpen}
        onConfirm={(url) => {
          setExtractionUrl(url);
          setIsExtracting(true);
          setIsNewUserModalOpen(false);
        }}
      />
    </div>
  );
}

export default function BrandOnboardingRedirector() {
  return (
    <Suspense fallback={
      <div className="flex h-screen bg-white items-center justify-center">
        <div className="animate-pulse">
          <Image src="/icon2.webp" alt="Ore Loader" width={50} height={50} />
        </div>
      </div>
    }>
      <BrandOnboardingContent />
    </Suspense>
  );
}

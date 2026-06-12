"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white p-6">
      <div className="max-w-md w-full text-center">
        {/* Empty State Illustration */}
        <div className="mb-8 flex justify-center sticky">
          <Image 
            src="/uploads/failed.svg" 
            alt="Failed illustration" 
            width={240}
            height={230}
            className="h-auto"
          />
        </div>

        {/* Text Content */}
        <h1 className="text-4xl font-playfair font-semibold text-gray-900 mb-4 tracking-tight">
          Something went wrong
        </h1>
        <p className="text-gray-500 font-archivo mb-8 leading-relaxed">
          We encountered an unexpected error. 
          Please try refreshing the page or return home.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center">
          <button
            onClick={() => window.location.reload()}
            className="group flex items-center px-6 py-2.5 cursor-pointer bg-[#C68E17] text-sm text-white rounded-lg font-medium transition-all hover:bg-[#b47d14]"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}

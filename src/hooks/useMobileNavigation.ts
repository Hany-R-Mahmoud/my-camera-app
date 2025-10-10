"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useMobileNavigation() {
  const router = useRouter();

  useEffect(() => {
    // ✅ Properly type the event parameter
    const handleBackButton = (event: Event) => {
      event.preventDefault();
      router.back();
    };

    // Listen for Android back button
    document.addEventListener("backbutton", handleBackButton);

    // Listen for browser back/forward
    const handlePopState = () => {
      // Navigation handled by Next.js router
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("backbutton", handleBackButton);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [router]);

  return {
    goHome: () => router.push("/"),
    goBack: () => router.back(),
    goToCamera: () => router.push("/camera"),
    goToCalendar: () => router.push("/calendar"),
  };
}

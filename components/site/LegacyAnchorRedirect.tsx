"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Old homepage anchors for content that moved to /bootcamp. Hash fragments
// never reach the server, so this has to run in the browser. Mount on "/".
const LEGACY_HASHES = new Set(["#bootcamp", "#waitlist", "#enroll"]);

export default function LegacyAnchorRedirect() {
  const router = useRouter();

  useEffect(() => {
    const check = () => {
      if (LEGACY_HASHES.has(window.location.hash.toLowerCase())) {
        router.replace("/bootcamp");
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [router]);

  return null;
}

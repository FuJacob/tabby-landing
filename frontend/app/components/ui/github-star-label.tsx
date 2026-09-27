"use client";

import { useEffect, useState } from "react";
import { formatCompactCount } from "@/app/lib/site";

const FALLBACK = 1000;

export function GitHubStarLabel({ suffix = "+ GitHub Stars" }: { suffix?: string }) {
  const [stars, setStars] = useState(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/github-stars")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stars?: number } | null) => {
        if (cancelled || !data?.stars) return;
        setStars(data.stars);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return <>{formatCompactCount(stars)}{suffix}</>;
}

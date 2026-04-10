"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BallpitBG = dynamic(
  () =>
    import("../../utils/ReactBitUtil").then(
      (mod) => mod.BallpitBG
    ),
  { ssr: false }
);

export default function Background() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: '32%'
      }}
    >
        {(() => {
          try {
            return <BallpitBG />;
          } catch (error) {
            console.error("BallpitBG error:", error);
            return null;
          }
        })()}
    </div>
  );
}
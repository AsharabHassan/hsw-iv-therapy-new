"use client";

import Image from "next/image";
import { Suspense } from "react";
import ScanFlow from "@/components/quiz/ScanFlow";

export default function QuizPage() {
  return (
    <main className="scan-surface relative min-h-screen overflow-hidden flex flex-col items-center px-4">
      <div className="scan-grid" />
      <div className="scan-hud-corner tl" />
      <div className="scan-hud-corner tr" />
      <div className="scan-hud-corner bl" />
      <div className="scan-hud-corner br" />

      {/* Logo header */}
      <div className="relative z-10 pt-6 pb-2">
        <Image
          src="/logo.png"
          alt="Harley Street Wellness"
          width={72}
          height={72}
          className="mx-auto opacity-90"
          priority
        />
      </div>

      {/* Flow */}
      <div className="relative z-10 w-full max-w-2xl flex-1 flex flex-col">
        <Suspense fallback={null}>
          <ScanFlow pageSource="quiz-general" />
        </Suspense>
      </div>
    </main>
  );
}

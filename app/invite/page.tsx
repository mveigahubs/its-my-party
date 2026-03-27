import { Suspense } from "react";
import { InviteExperience } from "@/components/InviteExperience";

function InviteFallback() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[#1a0b2e] px-6 text-center text-[#ffcefb]">
      <p className="font-[family-name:var(--font-press-start)] text-[10px] leading-relaxed uppercase tracking-widest">
        Unwrapping invite…
      </p>
    </div>
  );
}

export default function InvitePage() {
  return (
    <Suspense fallback={<InviteFallback />}>
      <InviteExperience />
    </Suspense>
  );
}

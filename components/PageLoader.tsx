"use client";
import Image from "next/image";
import { useLocaleStore } from "@/store/locale-store";

// Full-screen loading state, shown while a page's main content is being fetched.
// Sits below the header (z-50) so navigation stays usable while waiting.
export function PageLoader() {
  const { t } = useLocaleStore();

  return (
    <div
      role="status"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[#212121]"
    >
      <Image
        src="/logofooter.png"
        alt=""
        width={195}
        height={40}
        priority
      />
      <div className="relative h-[3px] w-[195px] overflow-hidden bg-white/15">
        <div className="absolute inset-y-0 left-0 w-2/5 bg-[#D97B2C] animate-[page-loader_1.4s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:animate-pulse" />
      </div>
      <span className="sr-only">{t("loading")}</span>
    </div>
  );
}

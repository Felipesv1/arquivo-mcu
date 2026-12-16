"use client";

import { Cookie } from "lucide-react";

interface CookieSettingsButtonProps {
  label?: string;
  className?: string;
}

export function CookieSettingsButton({
  label = "Gerenciar Cookies",
  className = "transition hover:text-[#D9B26F]",
}: CookieSettingsButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
      className={`inline-flex items-center gap-1.5 ${className}`}
    >
      <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

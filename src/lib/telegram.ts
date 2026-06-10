export const TELEGRAM_URL = "https://t.me/evo_nexusbotv";

export function openTelegram() {
  if (typeof window !== "undefined") {
    window.open(TELEGRAM_URL, "_blank", "noopener");
  }
}
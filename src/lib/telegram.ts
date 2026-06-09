export const TELEGRAM_URL = "https://t.me/EvoFuelNutritionBot";

export function openTelegram() {
  if (typeof window !== "undefined") {
    window.open(TELEGRAM_URL, "_blank", "noopener");
  }
}
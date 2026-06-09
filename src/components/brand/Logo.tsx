import logoAsset from "@/assets/evofuel-logo.png.asset.json";

export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="EvoFuel Nutrition"
      className={className}
      style={{ filter: "drop-shadow(0 0 12px rgba(212,175,55,0.35))" }}
    />
  );
}
import logoColor from "@/assets/hive-energy-logo.png";
import logoWhite from "@/assets/hive-energy-logo-white.png";

export function HiveLogo({ variant = "color", className }: { variant?: "color" | "white"; className?: string }) {
  return (
    <img
      src={variant === "white" ? logoWhite : logoColor}
      alt="Hive Energy"
      className={className}
      draggable={false}
    />
  );
}

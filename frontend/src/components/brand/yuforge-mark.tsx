import Image from "next/image";

import { cn } from "@/lib/utils";

type YuForgeMarkProps = {
  className?: string;
  size?: number;
  priority?: boolean;
};

export function YuForgeMark({
  className,
  size = 28,
  priority = false,
}: YuForgeMarkProps) {
  return (
    <Image
      src="/brand/yuforge-fish.png"
      alt="YuForge"
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 rounded-md object-cover", className)}
    />
  );
}

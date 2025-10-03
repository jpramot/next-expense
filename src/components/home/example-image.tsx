"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { DARK_IMG_PATH, LIGHT_IMG_PATH } from "@/constant/public_path.constant";
import { THEME } from "@/constant/theme.constant";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ExampleImage() {
  const { theme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <Skeleton className="w-full aspect-[16/9] bg-accent/10" />;
  }
  return (
    <div className="w-full aspect-[16/9] relative border rounded-xl overflow-hidden">
      <Image
        src={theme === THEME.LIGHT.NAME ? LIGHT_IMG_PATH : DARK_IMG_PATH}
        alt="Example Image"
        fill={true}
        sizes="60vw"
        priority
      />
    </div>
  );
}

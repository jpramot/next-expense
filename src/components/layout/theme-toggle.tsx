"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { THEME } from "@/constant/theme.constant";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  // <Skeleton className="w-10 h-9" />;

  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  const hdlChangeTheme = () => {
    setTheme((pre) => (pre === THEME.DARK.NAME ? THEME.LIGHT.NAME : THEME.DARK.NAME));
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <Skeleton className="w-10 h-9" />;
  }

  return (
    <Button variant="ghost" onClick={hdlChangeTheme}>
      {theme === THEME.DARK.NAME ? <THEME.LIGHT.ICON /> : <THEME.DARK.ICON />}
    </Button>
  );
}

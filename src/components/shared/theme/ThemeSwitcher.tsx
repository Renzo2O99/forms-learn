"use client";

import { ThemeSwitcher } from '@/components/ui/shadcn-io/theme-switcher';
import { useTheme } from 'next-themes';
import { Theme } from '@/src/types/theme';

export default function ThemeSwitcherComponent() {
  const { theme, setTheme } = useTheme()
  return (
    <ThemeSwitcher
      defaultValue="system"
      onChange={setTheme}
      value={theme as Theme | undefined}
      className="flex gap-x-2 justify-center items-center scale-110 max-w-2/3 cursor-pointer"
    />
  );
}

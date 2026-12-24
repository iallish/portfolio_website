"use client";

import {
  ActionIcon,
  Box,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";

export function ThemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light");

  const toggle = () => {
    const apply = () =>
      setColorScheme(computedColorScheme === "dark" ? "light" : "dark");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || !document.startViewTransition) apply();
    else document.startViewTransition(apply);
  };

  // Both icons render and CSS hides one, so server and client markup match.
  return (
    <ActionIcon
      onClick={toggle}
      variant="subtle"
      color="gray"
      size="lg"
      aria-label="Toggle color scheme"
    >
      <Box component="span" lightHidden lh={0}>
        <IconSun size={20} stroke={1.75} />
      </Box>
      <Box component="span" darkHidden lh={0}>
        <IconMoon size={20} stroke={1.75} />
      </Box>
    </ActionIcon>
  );
}

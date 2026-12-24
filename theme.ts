import { createTheme, MantineColorsTuple } from "@mantine/core";

const tennesseeOrange: MantineColorsTuple = [
  "#fff4e6",
  "#ffe8cc",
  "#ffd8a8",
  "#ffc078",
  "#ffa94d",
  "#FF8200",
  "#e67700",
  "#cc6d00",
  "#b35f00",
  "#994d00",
];

// Warm charcoal in place of Mantine's neutral greys (index 7 is the page).
const dark: MantineColorsTuple = [
  "#d6d1ca",
  "#bdb7af",
  "#8f8981",
  "#6b655e",
  "#45403b",
  "#37332e",
  "#2a2622",
  "#1c1916",
  "#161311",
  "#0f0d0b",
];

export const theme = createTheme({
  primaryColor: "tennesseeOrange",
  primaryShade: 5,
  // Dark text on orange buttons; white on orange fails WCAG AA.
  autoContrast: true,
  defaultRadius: "md",
  colors: {
    tennesseeOrange,
    dark,
  },
  fontFamily:
    "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  headings: {
    fontFamily:
      "var(--font-archivo), var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    fontWeight: "700",
  },
  cursorType: "pointer",
});

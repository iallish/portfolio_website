import "@mantine/core/styles.css";
import "./globals.css";

import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { Archivo, Inter } from "next/font/google";
import { DoubleHeader } from "@/components/Navbar";
import { theme } from "@/theme";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata = {
  metadataBase: new URL("https://ianallish.com"),
  title: "Ian Allish | Business Analytics & AI",
  description:
    "Explore Ian Allish’s analytics work, from reducing repair turnaround by 60% to investigating hotel cancellations and building retail data pipelines.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      {...mantineHtmlProps}
      className={`${inter.variable} ${archivo.variable}`}
    >
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          <DoubleHeader />
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}

"use client";

import { Button, type ButtonProps } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ResumeModal } from "@/components/ResumeModal/ResumeModal";

/**
 * Opens the resume in the on-page viewer. On phones, where embedded PDFs are
 * unreliable, it stays an ordinary link to the file.
 */
export function ResumeButton({ children, ...props }: ButtonProps) {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <ResumeModal opened={opened} onClose={close} />
      <Button
        component="a"
        href="/ResumeIanAllish.pdf"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event: React.MouseEvent) => {
          const newTab = event.metaKey || event.ctrlKey || event.shiftKey;
          if (newTab || !window.matchMedia("(min-width: 48em)").matches) return;
          event.preventDefault();
          open();
        }}
        {...props}
      >
        {children}
      </Button>
    </>
  );
}

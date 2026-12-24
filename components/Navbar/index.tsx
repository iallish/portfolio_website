"use client";

import {
  Anchor,
  Burger,
  Button,
  Container,
  Divider,
  Drawer,
  Group,
  ScrollArea,
  Stack,
  Text,
  ActionIcon,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileText,
} from "@tabler/icons-react";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { ResumeButton } from "../ResumeButton/ResumeButton";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/data";
import { useEffect, useRef, useState } from "react";
import classes from "./Navbar.module.css";

const navLinks = [
  { link: "#projects", label: "Selected work" },
  { link: "#experience", label: "Experience" },
  { link: "#skills", label: "Skills" },
  { link: "#education", label: "Education" },
  { link: "#contact", label: "Contact" },
];

export function DoubleHeader() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const progress = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  // Scroll-spy: highlight the last section whose top has passed 40% of the
  // viewport. At the very bottom that is always the final section, which may be
  // too short to scroll that far up.
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current)
        progress.current.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
      let current = "";
      for (const { link } of navLinks) {
        const section = document.getElementById(link.slice(1));
        if (!section) continue;
        if (atBottom || section.getBoundingClientRect().top <= line) {
          current = link;
        }
      }
      setActiveSection(current);
    };

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className={classes.header}>
      <div ref={progress} className={classes.progress} aria-hidden="true" />
      <Container size="lg" className={classes.inner}>
        {/* Brand / Logo */}
        <Anchor href="#" className={classes.brand} underline="never">
          <svg
            width="25"
            height="24"
            viewBox="0 0 25 24"
            aria-hidden="true"
            fill="#ff8200"
          >
            <path d="M0 14h6v10H0zM9 7h6v17H9zM18 0h6v24h-6z" />
          </svg>
          Ian Allish
        </Anchor>

        {/* Desktop Nav Links */}
        <Group gap="xs" visibleFrom="md">
          {navLinks.map((item) => (
            <Anchor
              key={item.label}
              href={item.link}
              className={classes.navLink}
              underline="never"
              aria-current={
                activeSection === item.link ? "location" : undefined
              }
              data-active={activeSection === item.link || undefined}
            >
              {item.label}
            </Anchor>
          ))}
        </Group>

        {/* Right Action Icons & Mobile Burger */}
        <Group gap="xs">
          <ResumeButton variant="default" size="sm" visibleFrom="xs">
            Resume
          </ResumeButton>

          <ActionIcon
            component="a"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="subtle"
            color="gray"
            size="lg"
            radius="md"
            aria-label="GitHub Profile"
            visibleFrom="xs"
          >
            <IconBrandGithub size={20} stroke={1.75} />
          </ActionIcon>

          <ActionIcon
            component="a"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="subtle"
            color="gray"
            size="lg"
            radius="md"
            aria-label="LinkedIn Profile"
            visibleFrom="xs"
          >
            <IconBrandLinkedin size={20} stroke={1.75} />
          </ActionIcon>

          <ThemeToggle />

          <Burger
            opened={opened}
            onClick={toggle}
            size="sm"
            hiddenFrom="md"
            aria-label="Toggle navigation"
          />
        </Group>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        opened={opened}
        onClose={close}
        size="75%"
        padding="md"
        title={<Text fw={700}>Ian Allish</Text>}
        hiddenFrom="md"
        zIndex={1000}
      >
        <ScrollArea h="calc(100vh - 100px)" mx="-md">
          <Divider my="sm" />
          <Stack gap={4} px="md">
            {navLinks.map((item) => (
              <Anchor
                key={item.label}
                href={item.link}
                className={classes.drawerLink}
                underline="never"
                onClick={close}
              >
                {item.label}
              </Anchor>
            ))}
          </Stack>
          <Divider my="md" />
          <Stack gap="xs" px="md">
            <Button
              component="a"
              href="/ResumeIanAllish.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              leftSection={<IconFileText size={18} />}
              size="sm"
              radius="md"
              fullWidth
            >
              View Resume
            </Button>
            <Button
              component="a"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="default"
              leftSection={<IconBrandLinkedin size={18} />}
              size="sm"
              radius="md"
              fullWidth
            >
              Connect on LinkedIn
            </Button>
            <Button
              component="a"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="default"
              leftSection={<IconBrandGithub size={18} />}
              size="sm"
              radius="md"
              fullWidth
            >
              GitHub Profile
            </Button>
          </Stack>
        </ScrollArea>
      </Drawer>
    </header>
  );
}

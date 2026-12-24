"use client";

import { Button, Group } from "@mantine/core";
import { useClipboard } from "@mantine/hooks";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconCheck,
  IconCopy,
  IconMail,
} from "@tabler/icons-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/data";
import { Section } from "@/components/Section/Section";
import classes from "@/app/home.module.css";

export default function ContactCTA() {
  const clipboard = useClipboard({ timeout: 2000 });

  return (
    <Section
      id="contact"
      tone="accent"
      title="Get in touch"
      intro="Hiring for an analytics role? I’d love to hear about the operational questions your team is working on."
    >
      <Group gap="sm">
        <Button
          component="a"
          href={`mailto:${EMAIL}`}
          size="md"
          color="#1c1916"
          leftSection={<IconMail size={18} />}
        >
          {EMAIL}
        </Button>
        <Button
          className={classes.contactSecondary}
          size="md"
          leftSection={
            clipboard.copied ? <IconCheck size={18} /> : <IconCopy size={18} />
          }
          onClick={() => clipboard.copy(EMAIL)}
        >
          {clipboard.copied ? "Copied" : "Copy email"}
        </Button>
        <Button
          component="a"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={classes.contactSecondary}
          size="md"
          leftSection={<IconBrandLinkedin size={18} />}
        >
          LinkedIn
        </Button>
        <Button
          component="a"
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={classes.contactSecondary}
          size="md"
          leftSection={<IconBrandGithub size={18} />}
        >
          GitHub
        </Button>
      </Group>
    </Section>
  );
}

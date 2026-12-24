"use client";

import {
  ActionIcon,
  Box,
  Button,
  Container,
  Grid,
  Group,
  Text,
  Title,
} from "@mantine/core";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileText,
} from "@tabler/icons-react";
import Image from "next/image";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/data";
import { ResumeButton } from "@/components/ResumeButton/ResumeButton";
import classes from "@/app/home.module.css";

export default function Hero() {
  return (
    <Box component="section" py={{ base: 40, md: 80 }}>
      <Container size="lg">
        <Grid align="center" gap={{ base: 40, md: 48 }}>
          <Grid.Col span={{ base: 12, sm: 8 }}>
            <Title order={1} className={classes.heroName}>
              Ian Allish
            </Title>
            <Text className={classes.heroStatement} mt="lg">
              I turn messy operational data into decisions.
            </Text>
            <Text size="lg" c="dimmed" mt="md" maw={580} lh={1.65}>
              I&apos;m a master&apos;s candidate in Business Analytics and AI at
              the University of Tennessee, graduating May 2027. Before that: a
              B.S. in aerospace engineering and five years of hands-on systems
              diagnostics at Best Buy.
            </Text>

            <Group gap="sm" mt="xl">
              <Button component="a" href="#projects" size="md">
                View projects
              </Button>
              <ResumeButton
                variant="default"
                size="md"
                leftSection={<IconFileText size={18} />}
              >
                Resume
              </ResumeButton>
              <Group gap="xs" wrap="nowrap">
                <ActionIcon
                  component="a"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="subtle"
                  color="gray"
                  size={42}
                  aria-label="LinkedIn profile"
                >
                  <IconBrandLinkedin size={22} />
                </ActionIcon>
                <ActionIcon
                  component="a"
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="subtle"
                  color="gray"
                  size={42}
                  aria-label="GitHub profile"
                >
                  <IconBrandGithub size={22} />
                </ActionIcon>
              </Group>
            </Group>
          </Grid.Col>

          <Grid.Col span={{ base: 12, sm: 4 }}>
            <div className={classes.portrait}>
              <Image
                src="/IanAllish.jpg"
                alt="Ian Allish"
                fill
                preload
                sizes="(max-width: 768px) 280px, 360px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}

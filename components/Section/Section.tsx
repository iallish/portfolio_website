"use client";

import { Box, Container, Text, Title } from "@mantine/core";
import { useScrollReveal } from "@/lib/useScrollReveal";
import classes from "@/app/home.module.css";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  /** Background treatment for the full-width section */
  tone?: "plain" | "tint" | "accent";
  children: React.ReactNode;
}

export function Section({
  id,
  title,
  intro,
  tone = "plain",
  children,
}: SectionProps) {
  const revealRef = useScrollReveal();

  return (
    <Box
      component="section"
      id={id}
      className={`${classes.sectionAnchor} ${classes.section}`}
      data-tone={tone}
    >
      <Container size="lg" ref={revealRef} className="fadeInUp">
        <Title order={2} className={classes.sectionTitle}>
          <span aria-hidden="true" className={classes.index}>
            {
              {
                projects: "01",
                experience: "02",
                skills: "03",
                education: "04",
                contact: "05",
              }[id]
            }
          </span>
          {title}
        </Title>
        {intro && (
          <Text size="lg" mt="sm" className={classes.prose}>
            {intro}
          </Text>
        )}
        <Box mt={{ base: 24, md: 32 }}>{children}</Box>
      </Container>
    </Box>
  );
}

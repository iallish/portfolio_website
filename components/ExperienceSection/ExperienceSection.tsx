"use client";

import { Anchor, Group, Text, Title } from "@mantine/core";
import { experiences } from "@/lib/data";
import { Section } from "@/components/Section/Section";
import classes from "@/app/home.module.css";

export default function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" tone="tint">
      {experiences.map((exp) => (
        <article key={exp.role} className={classes.row}>
          <div>
            <Text fw={600}>{exp.period}</Text>
            <Text size="sm" c="dimmed">
              {exp.location}
            </Text>
          </div>
          <div>
            <Title order={3} fz={20} lh={1.3}>
              {exp.role}
            </Title>
            <Anchor
              href={exp.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={classes.link}
            >
              {exp.organization}
            </Anchor>
            {exp.results && (
              <Group gap="16px 40px" mt="md">
                {exp.results.map((result) => (
                  <div key={result.label}>
                    <Text className={classes.resultValue}>{result.value}</Text>
                    <Text size="sm" c="dimmed">
                      {result.label}
                    </Text>
                  </div>
                ))}
              </Group>
            )}
            <Text mt="sm" className={classes.prose}>
              {exp.description}
            </Text>
            <Text size="sm" c="dimmed" mt="sm">
              {exp.tags.join(" · ")}
            </Text>
          </div>
        </article>
      ))}
    </Section>
  );
}

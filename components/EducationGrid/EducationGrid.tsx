"use client";

import { Anchor, Text, Title } from "@mantine/core";
import { education } from "@/lib/data";
import { Section } from "@/components/Section/Section";
import classes from "@/app/home.module.css";

export default function EducationGrid() {
  return (
    <Section id="education" title="Education">
      {education.map((edu) => (
        <article key={edu.degree} className={classes.row}>
          <div>
            <Text fw={600}>{edu.period}</Text>
            <Text size="sm" c="dimmed">
              {edu.location}
            </Text>
          </div>
          <div>
            <Title order={3} fz={20} lh={1.3}>
              {edu.degree}
            </Title>
            <Anchor
              href={edu.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={classes.link}
            >
              {edu.institution}
            </Anchor>
            <Text mt="sm" className={classes.prose}>
              {edu.description}
            </Text>
            {edu.activities && (
              <Text size="sm" c="dimmed" mt="sm">
                {edu.activities.join(" · ")}
              </Text>
            )}
          </div>
        </article>
      ))}
    </Section>
  );
}

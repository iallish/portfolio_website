"use client";

import { Anchor, Text, Title } from "@mantine/core";
import { skillGroups } from "@/lib/data";
import { Section } from "@/components/Section/Section";
import classes from "@/app/home.module.css";

export function SkillsTabs() {
  return (
    <Section id="skills" title="Skills">
      <dl className={classes.skills}>
        {skillGroups.map((group) => (
          <div key={group.title} className={classes.skillRow}>
            <Title order={3} component="dt" fz={18} lh={1.4}>
              {group.title}
            </Title>
            <Text component="dd" m={0} className={classes.prose}>
              {group.skills.join(" · ")}
              <Anchor
                display="block"
                size="sm"
                className={classes.link}
                href={`#${group.example.id}`}
              >
                {group.example.title}{" "}
                {group.example.id === "education" ? "↓" : "↑"}
              </Anchor>
            </Text>
          </div>
        ))}
      </dl>
    </Section>
  );
}

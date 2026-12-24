"use client";

import { Anchor, Button, Group, Stack, Text, Title } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import { useState } from "react";
import Image from "next/image";
import {
  clientProject,
  featuredProject,
  pipelineProject,
  PORTFOLIO_REPO_URL,
  type Project,
} from "@/lib/data";
import { PipelineDiagram } from "@/components/PipelineDiagram/PipelineDiagram";
import { Section } from "@/components/Section/Section";
import classes from "@/app/home.module.css";

function HotelChart() {
  const [month, setMonth] = useState("April");
  const { image, chartImage: chart, highlights } = featuredProject;
  const selected = highlights?.find((point) => point.month === month);
  if (!chart || !image || !highlights) return null;
  return (
    <figure className={classes.chart}>
      <div className={classes.plot}>
        <Image
          src={selected ? chart.src : image.src}
          alt={selected ? chart.alt : image.alt}
          fill
          sizes="(max-width: 992px) 100vw, 610px"
          style={{ objectFit: "contain" }}
        />
        {selected && (
          <span
            className={classes.marker}
            style={{ left: selected.x + "%", top: selected.y + "%" }}
          />
        )}
      </div>
      <figcaption>
        {highlights.map((point) => (
          <button
            key={point.month}
            aria-pressed={point.month === month}
            onClick={() => setMonth(point.month)}
          >
            {point.month} · {point.label}
          </button>
        ))}
        <button aria-pressed={!selected} onClick={() => setMonth("overview")}>
          Dashboard
        </button>
      </figcaption>
    </figure>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <Stack gap="sm" align="flex-start">
      <div>
        <div className={classes.label}>{project.title}</div>
        <Title
          order={3}
          mt="sm"
          fz={project.question ? 30 : 24}
          lh={1.25}
          style={{ letterSpacing: "-0.02em" }}
        >
          {project.question ?? "An interactive architecture gallery"}
        </Title>
        <Text size="sm" c="dimmed" mt={6}>
          {project.context}
        </Text>
      </div>
      <Text className={classes.prose}>{project.description}</Text>
      {project.finding && <p className={classes.finding}>{project.finding}</p>}
      <Text size="sm" c="dimmed">
        {project.tags.join(" · ")}
      </Text>
      <Group gap="md" mt={4}>
        {project.liveUrl && (
          <Button
            component="a"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="default"
            data-live
            rightSection={
              <IconArrowUpRight size={18} className={classes.arrow} />
            }
          >
            {project.liveLabel}
          </Button>
        )}
        {project.courseUrl && (
          <Anchor
            href={project.courseUrl}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className={classes.link}
          >
            Course description
          </Anchor>
        )}
      </Group>
      {project.codeNote && (
        <Text size="sm" c="dimmed">
          {project.codeNote}
        </Text>
      )}
    </Stack>
  );
}

export default function ProjectsGrid() {
  return (
    <Section id="projects" title="Selected work">
      <article id={featuredProject.id} className={classes.featured}>
        <HotelChart />
        <ProjectDetails project={featuredProject} />
      </article>
      <article id={pipelineProject.id} className={classes.featured}>
        <PipelineDiagram />
        <ProjectDetails project={pipelineProject} />
      </article>
      <article id={clientProject.id} className={classes.featured}>
        {clientProject.image && (
          <a
            href={clientProject.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={classes.media}
          >
            <Image
              src={clientProject.image.src}
              alt={clientProject.image.alt}
              fill
              sizes="(max-width: 992px) 100vw, 440px"
              className={classes.mediaImage}
            />
          </a>
        )}
        <ProjectDetails project={clientProject} />
      </article>
      <Text mt={{ base: 40, md: 56 }}>
        I also designed and built this site with Next.js, TypeScript, and
        Mantine.{" "}
        <Anchor
          href={PORTFOLIO_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={classes.link}
        >
          View the source on GitHub
        </Anchor>
      </Text>
    </Section>
  );
}

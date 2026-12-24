"use client";

import { Anchor, Button, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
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

function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  const { image, phoneImage, liveUrl } = project;
  if (!image) return null;
  return (
    <a
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={classes.media}
      data-live
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={`${classes.mediaImage} ${phoneImage ? classes.wideOnly : ""}`}
      />
      {phoneImage && (
        <Image
          src={phoneImage.src}
          alt={phoneImage.alt}
          fill
          sizes="100vw"
          className={`${classes.mediaImage} ${classes.phoneOnly}`}
        />
      )}
    </a>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <Stack gap="sm" align="flex-start">
      <div>
        <Title order={3} fz={24} lh={1.25} style={{ letterSpacing: "-0.02em" }}>
          {project.title}
        </Title>
        <Text size="sm" c="dimmed" mt={6}>
          {project.context}
        </Text>
      </div>
      <Text className={classes.prose}>{project.description}</Text>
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
            rightSection={<IconArrowUpRight size={18} className={classes.arrow} />}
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
    <Section id="projects" title="Projects">
      <div className={`${classes.featured} ${classes.project}`}>
        <ProjectImage
          project={featuredProject}
          sizes="(max-width: 992px) 100vw, 640px"
        />
        <ProjectDetails project={featuredProject} />
      </div>

      <SimpleGrid
        cols={{ base: 1, sm: 2 }}
        spacing={{ base: "lg", md: 48 }}
        verticalSpacing={56}
        mt={{ base: 56, md: 72 }}
      >
        <Stack gap="lg">
          <PipelineDiagram />
          <ProjectDetails project={pipelineProject} />
        </Stack>
        <Stack gap="lg" className={classes.project}>
          <ProjectImage
            project={clientProject}
            sizes="(max-width: 768px) 100vw, 530px"
          />
          <ProjectDetails project={clientProject} />
        </Stack>
      </SimpleGrid>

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

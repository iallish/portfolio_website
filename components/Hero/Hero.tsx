"use client";

import { Button, Container, Group } from "@mantine/core";
import { IconArrowDownRight, IconFileText } from "@tabler/icons-react";
import Image from "next/image";
import { ResumeButton } from "@/components/ResumeButton/ResumeButton";
import styles from "@/app/home.module.css";

export default function Hero() {
  return (
    <section aria-labelledby="name">
      <Container size="lg">
        <div className={styles.hero}>
          <div>
            <div className={styles.label}>Business analytics & AI</div>
            <h1 id="name" className={styles.heroName}>
              Ian Allish<span>.</span>
            </h1>
            <p className={styles.heroStatement}>
              I turn messy operational data into decisions.
            </p>
            <p className={styles.bio}>
              I studied aerospace engineering and spent five years diagnosing
              computer failures. Now I’m pursuing a master’s in business
              analytics and AI at the University of Tennessee.
            </p>
            <p className={styles.location}>
              Knoxville, TN <span> / </span> Expected graduation May 2027
            </p>
            <Group gap="sm">
              <Button
                component="a"
                href="#projects"
                size="md"
                rightSection={<IconArrowDownRight size={19} />}
              >
                View projects
              </Button>
              <ResumeButton
                variant="default"
                size="md"
                leftSection={<IconFileText size={18} />}
              >
                Resume
              </ResumeButton>
            </Group>
          </div>
          <div className={styles.frame}>
            <div className={styles.portrait}>
              <Image
                src="/IanAllish.jpg"
                alt="Ian Allish"
                fill
                preload
                sizes="(max-width: 767px) 100px, 360px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
        <figure className={styles.impact}>
          <figcaption>
            <div className={styles.label}>Best Buy / Repair operations</div>
            <strong>60% shorter turnaround</strong>
            <p>
              I traced delays to the diagnostic workflow and cut average repair
              time by 2.4 days.
            </p>
          </figcaption>
          <div aria-label="Average repair time">
            {[4, 1.6].map((days, i) => (
              <div className={styles.bar} key={days}>
                {i ? "After" : "Before"}
                <svg width="100%" height="14" aria-hidden="true">
                  <rect
                    width={(days / 4) * 100 + "%"}
                    height="14"
                    rx="2"
                    fill={i ? "#ff8200" : "#aaa399"}
                  />
                </svg>
                <b>{days.toFixed(1)} days</b>
              </div>
            ))}
          </div>
        </figure>
      </Container>
    </section>
  );
}

"use client";
import {
  IconDatabase,
  IconGitMerge,
  IconCloudRain,
  IconChartBar,
} from "@tabler/icons-react";
import classes from "@/app/home.module.css";

const steps = [
  {
    title: "Ingest",
    icon: IconDatabase,
    detail:
      "Collect daily sales records on an automated schedule with GitHub Actions.",
  },
  {
    title: "Match",
    icon: IconGitMerge,
    detail:
      "Use fuzzy matching to connect products whose names changed during catalog migration.",
  },
  {
    title: "Enrich",
    icon: IconCloudRain,
    detail:
      "Fetch weather observations from Open-Meteo and join them to sales records in SQL.",
  },
  {
    title: "Analyze",
    icon: IconChartBar,
    detail:
      "Compare sales across weather conditions to identify candidates for seasonal promotions.",
  },
];

export function PipelineDiagram() {
  return (
    <div className={classes.pipeline}>
      <div className={classes.label}>Daily sales pipeline</div>
      {steps.map(({ title, icon: Icon, detail }, index) => (
        <details name="pipeline" key={title} open={index === 1}>
          <summary>
            <Icon size={21} />
            {title}
          </summary>
          <p>{detail}</p>
        </details>
      ))}
    </div>
  );
}

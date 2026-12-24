import { Text } from "@mantine/core";
import classes from "@/app/home.module.css";

const steps = [
  { title: "Ingest", detail: "Daily retail sales" },
  { title: "Match", detail: "Fuzzy matching across product catalogs" },
  { title: "Enrich", detail: "Open-Meteo weather data, joined in SQL" },
  { title: "Analyze", detail: "Weather-sensitive inventory and promotions" },
];

export function PipelineDiagram() {
  return (
    <div className={`${classes.media} ${classes.pipeline}`}>
      <ol className={classes.pipelineSteps} aria-label="Pipeline stages">
        {steps.map((step) => (
          <li key={step.title} className={classes.pipelineStep}>
            <Text fw={700} lh={1.35}>
              {step.title}
            </Text>
            <Text size="sm" c="dimmed" lh={1.4}>
              {step.detail}
            </Text>
          </li>
        ))}
      </ol>
    </div>
  );
}

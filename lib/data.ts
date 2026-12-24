// ============================================================
// Portfolio Data
// ============================================================

// ---------- Types ----------

export interface Experience {
  role: string;
  organization: string;
  websiteUrl: string;
  location: string;
  period: string;
  description: string;
  results?: { value: string; label: string }[];
  tags: string[];
}

export interface Education {
  degree: string;
  institution: string;
  websiteUrl: string;
  location: string;
  period: string;
  description: string;
  activities?: string[];
}

export interface Project {
  title: string;
  context: string;
  description: string;
  tags: string[];
  image?: { src: string; alt: string };
  /** Closer crop that stays readable at phone width */
  phoneImage?: { src: string; alt: string };
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  courseUrl?: string;
  codeNote?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

// ---------- Contact ----------

export const EMAIL = "contact@ianallish.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/ian-allish";
export const GITHUB_URL = "https://github.com/iallish";

// ---------- Experiences ----------

export const experiences: Experience[] = [
  {
    role: "Graduate Teaching Assistant (STAT 207)",
    organization: "University of Tennessee — Haslam College of Business",
    websiteUrl: "https://haslam.utk.edu/business-analytics-statistics/",
    location: "Knoxville, TN",
    period: "Aug 2026 – Present",
    description:
      "Supporting Honors Introduction to Statistics in the Department of Business Analytics and Statistics: facilitating instruction, mentoring undergraduates in quantitative problem-solving, and reinforcing core analytics principles.",
    tags: [
      "STAT 207",
      "Statistical Analysis",
      "Business Analytics",
      "Instruction",
      "Quantitative Modeling",
    ],
  },
  {
    role: "Advanced Repair Agent",
    organization: "Best Buy",
    websiteUrl: "https://connect.bestbuy.com/",
    location: "Knoxville, TN",
    period: "Aug 2021 – June 2026",
    description:
      "Interpreted diagnostic logs, system performance metrics, and hardware telemetry for clients. Performed root-cause analysis on hardware and software failures while maintaining compliance with strict data privacy standards. Cut average repair turnaround by identifying bottlenecks and optimizing diagnostic workflows.",
    results: [
      { value: "60%", label: "faster turnaround, from 4.0 to 1.6 days" },
      { value: "3,000+", label: "clients served each year" },
    ],
    tags: [
      "Diagnostic Telemetry",
      "Root-Cause Analysis",
      "Workflow Optimization",
      "Systems Diagnostics",
    ],
  },
  {
    role: "Volunteer TechSmart Instructor",
    organization: "Knoxville-Knox County CAC",
    websiteUrl:
      "https://www.knoxseniors.org/our-services/tech-smart-knox-seniors/",
    location: "Knoxville, TN",
    period: "Aug 2024 – Dec 2025",
    description:
      "Delivered digital literacy and digital security instruction to over 60 adult learners. Taught practical concepts including secure personal data management, multi-factor account authentication, and fraud prevention practices.",
    tags: [
      "Technical Instruction",
      "Data Privacy",
      "Digital Literacy",
      "Community",
    ],
  },
  {
    role: "NanoHELP Research Intern",
    organization: "University of Tennessee Space Institute",
    websiteUrl: "https://nanohelp.utk.edu/",
    location: "Tullahoma, TN",
    period: "June 2018 – Aug 2018",
    description:
      "Collaborated with a multidisciplinary research team evaluating additive manufacturing constraints using experimental test data. Conducted comparative analysis of flow plate geometries (evaluating pressure drop, current density, and mass transport efficiency) and validated experimental datasets across prototype iterations.",
    tags: [
      "Additive Manufacturing",
      "Fluid Mechanics",
      "Data Analysis",
      "MATLAB",
    ],
  },
];

// ---------- Education ----------

export const education: Education[] = [
  {
    degree:
      "Master of Science in Business Analytics and Artificial Intelligence",
    institution: "University of Tennessee — Haslam College of Business",
    websiteUrl: "https://haslam.utk.edu/",
    location: "Knoxville, TN",
    period: "Expected May 2027",
    description:
      "Rigorous graduate curriculum focused on machine learning, predictive modeling, data pipelines, business intelligence, and quantitative decision systems.",
  },
  {
    degree: "Bachelor of Science in Aerospace Engineering",
    institution: "University of Tennessee — Tickle College of Engineering",
    websiteUrl: "https://tickle.utk.edu/",
    location: "Knoxville, TN",
    period: "Dec 2021",
    description:
      "Comprehensive engineering foundation in aerodynamics, thermodynamics, numerical simulation methods, SOLIDWORKS CAD modeling, and computational problem solving.",
    activities: [
      "Tickle College Engineering Mentor (2019–2020)",
      "AIAA Member (2017–2023)",
    ],
  },
];

// ---------- Projects ----------

export const featuredProject: Project = {
  title: "Hotel Booking Cancellation Explorer",
  context: "BZAN 532: Communication and Storytelling with Data · Summer 2026",
  description:
    "An interactive R Shiny dashboard that helps hospitality managers see why bookings get cancelled. Filters for lead time, pricing, and customer segment show where the risk sits and where revenue can be protected.",
  tags: ["R", "R Shiny", "dplyr", "Data Visualization", "EDA"],
  image: {
    src: "/projects/hotel-dashboard-overview.webp",
    alt: "Dashboard with booking filters, summary figures, and charts of bookings and cancellation rate by month",
  },
  phoneImage: {
    src: "/projects/hotel-dashboard-chart.webp",
    alt: "Line chart from the dashboard showing cancellation rate by arrival month, highest in April and lowest in November",
  },
  liveUrl: "https://iallishutk.shinyapps.io/BZAN_532_Final_Project/",
  liveLabel: "Open dashboard",
  courseUrl:
    "https://catalog.utk.edu/preview_course_nopop.php?catoid=57&coid=391135&",
  codeNote: "Code available upon request",
};

// Shown with a pipeline diagram in place of a screenshot.
export const pipelineProject: Project = {
  title: "Retail Sales & Weather Pipeline",
  context: "BZAN 545: Data Engineering for Business · Summer 2026",
  description:
    "An automated ETL pipeline that ingests daily retail sales, resolves product catalog migrations with fuzzy matching, and adds Open-Meteo weather data in SQL to identify weather-sensitive inventory and better-timed promotions.",
  tags: ["Python", "SQL", "REST APIs", "GitHub Actions"],
  courseUrl:
    "https://catalog.utk.edu/preview_course_nopop.php?catoid=57&coid=377846&",
  codeNote: "Code available upon request",
};

export const clientProject: Project = {
  title: "Trevan Seay Portfolio",
  context: "Client website",
  description:
    "A portfolio and interactive gallery designed and built for an architecture professional, with dynamic carousels, responsive layouts, and optimized media delivery.",
  tags: ["Next.js", "TypeScript", "Mantine UI", "Cloudinary"],
  image: {
    src: "/projects/trevan-seay-gallery.webp",
    alt: "Project gallery on trevanseay.com, showing colorful architecture boards on a dark background",
  },
  liveUrl: "https://trevanseay.com",
  liveLabel: "Visit site",
  codeNote: "Code available upon request",
};

export const PORTFOLIO_REPO_URL =
  "https://github.com/iallish/portfolio_website";

// ---------- Skills ----------

export const skillGroups: SkillGroup[] = [
  {
    title: "Analytics & machine learning",
    skills: [
      "Python (Pandas, Pyomo)",
      "R and R Shiny",
      "SQL",
      "Tableau and Power BI",
      "PyTorch and TensorFlow",
      "predictive modeling",
      "statistical inference",
      "advanced Excel",
    ],
  },
  {
    title: "Web & software",
    skills: [
      "TypeScript and JavaScript",
      "Next.js and React",
      "Mantine UI",
      "HTML and CSS Modules",
      "REST APIs",
      "Cloudinary",
      "C++",
    ],
  },
  {
    title: "Engineering & diagnostics",
    skills: [
      "MATLAB",
      "SOLIDWORKS CAD",
      "computational simulation",
      "experimental data validation",
      "additive manufacturing analysis",
      "fluid mechanics and thermodynamics",
      "workflow optimization",
    ],
  },
];

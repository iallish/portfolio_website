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
  id: string;
  question?: string;
  finding?: string;
  highlights?: { month: string; label: string; x: number; y: number }[];
  title: string;
  context: string;
  description: string;
  tags: string[];
  image?: { src: string; alt: string };
  /** Original chart used for interactive annotations */
  chartImage?: { src: string; alt: string };
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  courseUrl?: string;
  codeNote?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
  example: { id: string; title: string };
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
    period: "Aug 2026 – Dec 2026",
    description:
      "I guided honors students through coding exercises and helped them interpret their statistical results. I also worked with faculty to design grading rubrics and gave students feedback on labs, assignments and exams.",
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
      "I used diagnostic logs and hardware tests to pinpoint computer failures and explain repair options to clients. I streamlined hardware testing and cut average repair time from 4.0 to 1.6 days.",
    results: [{ value: "3,000+", label: "clients served each year" }],
    tags: [
      "Diagnostic Telemetry",
      "Root-Cause Analysis",
      "Workflow Optimization",
      "Systems Diagnostics",
    ],
  },
  {
    results: [{ value: "60+", label: "adult learners" }],
    role: "Volunteer TechSmart Instructor",
    organization: "Knoxville-Knox County CAC",
    websiteUrl:
      "https://www.knoxseniors.org/our-services/tech-smart-knox-seniors/",
    location: "Knoxville, TN",
    period: "Aug 2024 – Dec 2025",
    description:
      "I designed and led workshops where adults practiced spotting online scams and setting up multi-factor authentication on their devices. The goal was to help participants use online services independently.",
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
      "I compared conventionally manufactured and 3D-printed flow plates. I checked test data across successive prototypes and used pressure drop and current density measurements to identify flow problems the team could address in the next design.",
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
      "At Haslam, I study deep learning, natural language processing and generative AI. Through team case studies, I practice turning analysis into business recommendations and explaining the evidence behind them. In my final semester, I’ll work with a team to solve a problem for an industry partner and present our findings to company executives.",
  },
  {
    degree: "Bachelor of Science in Aerospace Engineering",
    institution: "University of Tennessee — Tickle College of Engineering",
    websiteUrl: "https://tickle.utk.edu/",
    location: "Knoxville, TN",
    period: "Dec 2021",
    description:
      "I studied aerodynamics, thermodynamics and numerical simulation, and used SOLIDWORKS for 3D design. During my internship at the UT Space Institute, I applied fluid mechanics to compare how well different flow plate designs performed.",
    activities: [
      "Tickle College Engineering Mentor (2019–2020)",
      "AIAA Member (2017–2023)",
    ],
  },
];

// ---------- Projects ----------

export const featuredProject: Project = {
  id: "hotel",
  question: "When are hotel guests most likely to cancel?",
  finding:
    "In this dashboard view, bookings for April had the highest cancellation rate and November the lowest. I’d compare the mix of customer segments before changing a cancellation policy.",
  // Percent coordinates of the markers in the original chart screenshot.
  highlights: [
    { month: "April", label: "Highest rate", x: 36.9, y: 25.1 },
    { month: "November", label: "Lowest rate", x: 85.2, y: 57.5 },
  ],
  title: "Hotel Booking Cancellation Explorer",
  context: "BZAN 532: Communication and Storytelling with Data · Summer 2026",
  description:
    "I built an R Shiny dashboard so hotel managers can compare cancellation rates by arrival month, booking lead time, price and customer segment.",
  tags: ["R", "R Shiny", "dplyr", "Data Visualization", "EDA"],
  image: {
    src: "/projects/hotel-dashboard-overview.webp",
    alt: "Dashboard with booking filters, summary figures, and charts of bookings and cancellation rate by month",
  },
  chartImage: {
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
  id: "retail",
  question: "How does weather affect what shoppers buy?",
  title: "Retail Sales & Weather Pipeline",
  context: "BZAN 545: Data Engineering for Business · Summer 2026",
  description:
    "I built an automated pipeline that matches products across catalog changes and joins daily sales with local weather records. Retailers can use it to investigate which items to stock or promote as conditions change.",
  tags: ["Python", "SQL", "REST APIs", "GitHub Actions"],
  courseUrl:
    "https://catalog.utk.edu/preview_course_nopop.php?catoid=57&coid=377846&",
  codeNote: "Code available upon request",
};

export const svhnProject: Project = {
  id: "svhn",
  title: "Street View House Numbers",
  question: "Can a neural network read an entire house number?",
  context: "BZAN 554 · Deep Learning · Group 6",
  description:
    "Our team trained a neural network with eight convolutional layers on cropped street photos. It read 11,812 of 13,068 test numbers exactly right (90.4%). A single wrong digit counted as a miss.",
  finding:
    "Accuracy fell to 34.9% on the 146 four-digit numbers. For an automated workflow, I’d flag longer numbers for review.",
  tags: ["Python", "TensorFlow", "Keras", "Computer vision"],
  liveUrl: "/projects/svhn/slides.html",
  liveLabel: "View animated slides"
};

export const clientProject: Project = {
  id: "client",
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
    title: "Analysis & visualization",
    skills: [
      "R",
      "Shiny",
      "Tableau",
      "Power BI",
      "Excel",
      "Statistical inference",
    ],
    example: featuredProject,
  },
  {
    title: "Data engineering",
    skills: ["Python", "Pandas", "SQL", "REST APIs", "GitHub Actions"],
    example: pipelineProject,
  },
  {
    title: "Machine learning & optimization",
    skills: ["Predictive modeling", "PyTorch", "TensorFlow", "Pyomo"],
    example: svhnProject,
  },
  {
    title: "Web development",
    skills: ["TypeScript", "Next.js", "React", "Mantine", "Cloudinary"],
    example: clientProject,
  },
  {
    title: "Engineering & modeling",
    skills: [
      "MATLAB",
      "SOLIDWORKS",
      "Simulation",
      "Experimental data validation",
    ],
    example: { id: "experience", title: "Research and diagnostics" },
  },
];

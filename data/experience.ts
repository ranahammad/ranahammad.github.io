/**
 * Career history, newest first. Source: LinkedIn profile.
 */

export type Role = {
  title: string;
  period: string;
};

export type Stat = { value: string; label: string };

export type Position = {
  company: string;
  /** Employer of record, when work was through a consultancy. */
  via?: string;
  location: string;
  period: string;
  /** Short title for summaries; defaults to the first role. */
  headline?: string;
  roles: Role[];
  summary: string;
  highlights: string[];
  tags: string[];
  stats?: Stat[];
};

export const experience: Position[] = [
  {
    company: "Mindvalley",
    location: "Kuala Lumpur · Remote",
    period: "Aug 2024 – Present",
    roles: [
      { title: "Technical Engineering Manager", period: "Jun 2025 – Present" },
      { title: "Engineering Manager", period: "Aug 2024 – Jun 2025" },
    ],
    summary:
      "Led three teams across B2B, AI & Innovation and BlinkLife, shipping AI-powered learning products on web, iOS, Android and Microsoft 365.",
    highlights: [
      "Scaled EVE, Mindvalley's AI guide, past 100,000 users and launched the Learning Assistant across 80+ programmes",
      "Took BlinkLife from web launch to the App Store and Google Play",
      "Shipped Workway inside Microsoft Teams and Microsoft 365 Copilot",
      "Moved teams to an AI-native, agent-first way of building",
    ],
    tags: ["AI products", "Elixir / Phoenix", "Mobile", "Agents", "MCP"],
    stats: [
      { value: "100K+", label: "users on EVE, the AI guide my team scaled" },
      { value: "12+", label: "product launches in 28 months" },
      { value: "430+", label: "pull requests authored, 850+ reviewed" },
      { value: "3", label: "engineers on my teams named Employee of the Quarter" },
    ],
  },
  {
    company: "Danica Pension",
    via: "Inscale Asia",
    location: "Kuala Lumpur, Malaysia",
    period: "Jun 2018 – Aug 2024",
    roles: [
      { title: "Development Team Lead", period: "May 2022 – Aug 2024" },
      { title: "Senior Software Engineer", period: "Jun 2018 – May 2022" },
      { title: "Scrum Master", period: "Jun 2018 – Jan 2020" },
    ],
    summary:
      "Led a team of about 10 engineers delivering web and mobile solutions for pension, life and insurance customers, as a core contributor to Danica Digital Next Generation.",
    highlights: [
      "Modernised legacy modules and moved the architecture towards microservices and a React front end",
      "Delivered self-service and policy-management features for the flagship customer portal",
      "Aligned engineering between Copenhagen HQ and Kuala Lumpur",
      "Coached and onboarded engineers; partnered on hiring and team scaling",
    ],
    tags: [".NET", "React", "RabbitMQ", "Azure", "Agile"],
  },
  {
    company: "SEB Pension",
    via: "Inscale Asia",
    headline: "Senior Software Developer & Scrum Master",
    location: "Kuala Lumpur, Malaysia",
    period: "Apr 2012 – Jun 2018",
    roles: [
      { title: "Scrum Master", period: "Dec 2015 – Jun 2018" },
      { title: "Senior Software Developer (Mobile/Web)", period: "Apr 2012 – Jun 2018" },
    ],
    summary:
      "Designed and built enterprise and mobile apps for SEB Pension's sales and marketing divisions, used by financial advisors and clients across the Nordics.",
    highlights: [
      "SEB Blanketter: turned paper forms into iPad workflows, cutting paper processing by 80%",
      "ePensionsTjek: rebuilt a Silverlight app as a React / Node.js single-page app",
      "SEB Mobil e-Pension: React Native app with real-time pension breakdowns",
      "Introflow and Pension Toolbox: client onboarding and projection tools for field sales",
    ],
    tags: ["React Native", "React", "Node.js", "iOS", "Scrum"],
  },
  {
    company: "Mindstorm Studios",
    location: "Lahore, Pakistan",
    period: "Dec 2010 – Apr 2012",
    roles: [{ title: "Lead Engineer", period: "Dec 2010 – Apr 2012" }],
    summary:
      "Led the mobile engineering team for games including MafiaFarm, Kingdom of Heroes and Whacksy Taxi.",
    highlights: [
      "Owned development end to end, from gameplay mechanics to backend integrations",
      "Optimised performance for iOS and Android",
    ],
    tags: ["iOS", "Android", "Games"],
  },
  {
    company: "Earlier career",
    headline: "Software engineer at Vahzay, Tricastmedia, Techlogix and Intagleo",
    location: "Lahore, Pakistan",
    period: "2005 – 2010",
    roles: [
      { title: "Senior Software Engineer, Vahzay", period: "2008 – 2010" },
      { title: "Senior Software Engineer, Tricastmedia", period: "2007 – 2008" },
      { title: "Software Engineer, Techlogix", period: "2006 – 2007" },
      { title: "Software Engineer, Intagleo Systems", period: "2005 – 2006" },
    ],
    summary:
      "Started in computer vision and applied research, then moved into industrial automation, mobile email and mobile consultancy.",
    highlights: [
      "Started and led Vahzay's mobile development practice, delivering multiple iOS apps",
      "Built modules for a high-precision industrial automation system for Parker Hannifin",
      "Prototyped computer-vision algorithms in MATLAB and shipped them in C++ / .NET with OpenCV",
    ],
    tags: ["C++", ".NET", "OpenCV", "iOS"],
  },
];

export const education = [
  {
    school: "University of the Punjab (PUCIT), Lahore",
    degree: "BSc (Hons), Computer Science",
    period: "2001 – 2005",
    notes: "CGPA 3.85 / 4.0 · Gold Medal, Governor of Punjab · Certificate of Merit",
  },
];

export const certifications = [
  "Advanced Certified ScrumMaster (A-CSM), Scrum Alliance · to be renewed",
  "Certified ScrumMaster (CSM), Scrum Alliance · to be renewed",
  "Certified Scrum Product Owner (CSPO), Scrum Alliance · to be renewed",
  "ICAgile Certified Professional (ICP)",
];

/** Credentials being prepared for: not awarded. Keep in step with the "In progress" group in certifications.ts. */
export const certificationsInProgress = ["Project Management Professional (PMP), PMI · preparation underway"];

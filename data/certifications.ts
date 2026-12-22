export type CredentialKind =
  | "Certification"
  | "Programme"
  | "Simulation"
  | "Workshop"
  | "Masterclass"
  | "Course"
  | "Award"
  | "Recognition";

export type Credential = {
  title: string;
  issuer: string;
  kind: CredentialKind;
  /** Display date, e.g. "Jul 2020". Omit when unknown. */
  date?: string;
  description?: string;
  verifyUrl?: string;
  /** Short status shown as a badge, e.g. "To be renewed". */
  status?: string;
  /** Certificate scans or photos; the first is shown large, any others as thumbnails. */
  images?: CredentialImage[];
};

export type CredentialImage = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  /** Link the image to the full-size file. */
  zoom?: boolean;
};

/** A certificate scan in /public/images/certificates/, opened full size on click. */
function scan(file: string, alt: string, height = 989, width = 1400, caption?: string): CredentialImage {
  return { src: `/images/certificates/${file}`, alt, width, height, caption, zoom: true };
}

export type CredentialGroup = {
  id: string;
  title: string;
  summary: string;
  items: Credential[];
  /** Keep the group in the data but leave it off the site and the profile. */
  hidden?: boolean;
};

export const credentialGroups: CredentialGroup[] = [
  {
    id: "certifications",
    title: "Professional certifications",
    summary:
      "Formal agile certifications from my years as a scrum master and team lead. The Scrum Alliance credentials are due for renewal.",
    items: [
      {
        title: "Advanced Certified ScrumMaster (A-CSM)",
        issuer: "Scrum Alliance",
        kind: "Certification",
        date: "Jul 2020",
        status: "To be renewed",
        images: [
          scan(
            "scrum-alliance-a-csm.jpg",
            "Scrum Alliance Advanced Certified ScrumMaster certificate, marked “To be renewed”.",
            1082,
          ),
        ],
      },
      {
        title: "Certified Scrum Product Owner (CSPO)",
        issuer: "Scrum Alliance",
        kind: "Certification",
        date: "May 2020",
        status: "To be renewed",
        images: [
          scan(
            "scrum-alliance-cspo.jpg",
            "Scrum Alliance Certified Scrum Product Owner certificate, marked “To be renewed”.",
            1082,
          ),
        ],
      },
      {
        title: "Certified ScrumMaster (CSM)",
        issuer: "Scrum Alliance",
        kind: "Certification",
        date: "Apr 2020",
        status: "To be renewed",
        images: [
          scan(
            "scrum-alliance-csm.jpg",
            "Scrum Alliance Certified ScrumMaster certificate, marked “To be renewed”.",
            1082,
          ),
        ],
      },
      {
        title: "ICAgile Certified Professional (ICP)",
        issuer: "ICAgile",
        kind: "Certification",
      },
    ],
  },
  {
    id: "leadership",
    title: "Leadership development",
    summary: "Programmes, simulations and workshops on leading people, run by employers and partners.",
    items: [
      {
        title: "Managers Accelerator Programme",
        issuer: "Danica Pension with Necole",
        kind: "Programme",
        description: "Leadership traits, behaviours and practices for new and growing managers.",
        images: [scan("danica-managers-accelerator.jpg", "Danica Pension and Necole Managers Accelerator Programme certificate.")],
      },
      {
        title: "Stepping into a Leadership Role",
        issuer: "LeadPro",
        kind: "Simulation",
        date: "Nov 2022",
        verifyUrl: "http://leadprosim.com/users/verify/TZ1Q4Y8Y",
        images: [scan("leadpro-stepping-into-leadership.jpg", "LeadPro certificate of completion for the Stepping into Leadership Role simulation.", 325, 520)],
      },
      {
        title: "Behavioural and Virtual Interview",
        issuer: "Mind Resources · WorkWise",
        kind: "Workshop",
        date: "Feb 2023",
        description: "Two-day workshop on structured behavioural interviewing, run for Inscale Asia.",
        images: [scan("behavioural-virtual-interview.jpg", "Mind Resources certificate for the Behavioural and Virtual Interview workshop.")],
      },
    ],
  },
  {
    id: "training",
    title: "Technical training",
    summary: "Completed courses and masterclasses, from web frameworks to AI automation. These are training, not certifications.",
    items: [
      {
        title: "Beyond Simple Agents: Build an AI Automation Pipeline",
        issuer: "Simplilearn",
        kind: "Masterclass",
        date: "Aug 2026",
        images: [scan("simplilearn-ai-automation-pipeline.jpg", "Simplilearn certificate of participation for the AI Automation Pipeline masterclass.", 992)],
      },
      {
        title: "Developing ASP.NET MVC 4 Web Applications (20486)",
        issuer: "Microsoft",
        kind: "Course",
        description: "Microsoft Official Course, delivered by a Microsoft Gold Learning partner.",
        images: [scan("microsoft-20486-aspnet-mvc4.jpg", "Microsoft certificate of achievement for course 20486, Developing ASP.NET MVC 4 Web Applications.")],
      },
    ],
  },
  {
    id: "awards",
    title: "Awards and recognition",
    summary: "Academic honours and giving back to the next generation of engineers.",
    items: [
      {
        title: "Judge, PIXEL",
        issuer: "School of Computer Sciences, Universiti Sains Malaysia",
        kind: "Recognition",
        date: "2024 – 2026",
        description:
          "Judged student project submissions at PIXEL, run by the Computer Science Society, three years running.",
        images: [
          scan("usm-pixel-2026-judge.jpg", "Certificate of appreciation for judging PIXEL 2026, Universiti Sains Malaysia.", 990, 1400, "2026"),
          scan("usm-pixel-2025-judge.jpg", "Certificate of appreciation for judging PIXEL 2025, Universiti Sains Malaysia.", 989, 1400, "2025"),
          scan("usm-pixel-2024-judge.jpg", "Certificate of appreciation for judging PIXEL 2024, Universiti Sains Malaysia.", 992, 1400, "2024"),
        ],
      },
      {
        title: "Gold Medal",
        issuer: "University of the Punjab (PUCIT)",
        kind: "Award",
        description:
          "Awarded by the Governor of Punjab at PUCIT’s first degree-awarding ceremony.",
        images: [
          {
            src: "/images/gold-medal-pucit.jpg",
            alt: "Newspaper photo of the Governor of Punjab shaking hands with Rana Hammad, who wears a gold medal, at PUCIT's first degree-awarding ceremony.",
            caption: "Newspaper clipping from the ceremony in Lahore.",
            width: 960,
            height: 838,
            zoom: true,
          },
        ],
      },
      {
        title: "Certificate of Merit",
        issuer: "University of the Punjab (PUCIT)",
        kind: "Award",
        date: "Nov 2007",
        description: "For academic excellence: 3rd position in the BCS S01 class.",
        images: [scan("pucit-certificate-of-merit.jpg", "PUCIT Certificate of Merit for academic excellence, 3rd position in BCS S01.", 1073)],
      },
    ],
  },
  {
    id: "in-progress",
    title: "In progress",
    hidden: true,
    summary: "Credentials I'm preparing for. Not yet awarded.",
    items: [
      {
        title: "Project Management Professional (PMP)",
        issuer: "Project Management Institute (PMI)",
        kind: "Certification",
        status: "Preparation underway",
      },
    ],
  },
];

export type DevelopmentArea = {
  title: string;
  body: string;
  /** Where the practice shows up in real work. */
  evidence?: { label: string; href: string };
};

/**
 * Ongoing, hands-on professional development: practice areas, not credentials.
 * Shown after the credential groups on /certifications/.
 */
export const developmentAreas: DevelopmentArea[] = [
  {
    title: "Agentic AI engineering",
    body: "Designing agents that take real engineering work, from ticket to pull request, with tests and documentation.",
    evidence: { label: "Making engineering teams AI-native", href: "/work/ai-native-engineering/" },
  },
  {
    title: "AI-assisted software engineering",
    body: "Daily use of Claude Code and Cursor in production codebases, and the team practices that keep the quality bar where it was.",
    evidence: { label: "Making engineering teams AI-native", href: "/work/ai-native-engineering/" },
  },
  {
    title: "Agent orchestration and evaluation",
    body: "Automated review and triage routines with quality gates, and human sign-off for sensitive changes such as auth and migrations.",
  },
  {
    title: "Reliable, production-oriented AI systems",
    body: "Staged rollouts, feature flags, load tests and graceful degradation for LLM-powered features used by real customers.",
    evidence: { label: "EVE and the Learning Assistant", href: "/work/eve-learning-assistant/" },
  },
];

/** Groups with at least one item, in display order. */
export const visibleCredentialGroups = credentialGroups.filter((g) => !g.hidden && g.items.length > 0);

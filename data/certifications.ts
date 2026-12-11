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
  /** `zoom` links the image to the full-size file. */
  image?: { src: string; alt: string; caption: string; width: number; height: number; zoom?: boolean };
};

export type CredentialGroup = {
  id: string;
  title: string;
  summary: string;
  items: Credential[];
};

export const credentialGroups: CredentialGroup[] = [
  {
    id: "agile",
    title: "Agile & Scrum",
    summary: "Formal Scrum and agile training from my years as a scrum master and team lead.",
    items: [
      {
        title: "Advanced Certified ScrumMaster (A-CSM)",
        issuer: "Scrum Alliance",
        kind: "Certification",
        date: "Jul 2020",
        status: "To be renewed",
        image: {
          src: "/images/certificates/scrum-alliance-a-csm.jpg",
          alt: "Scrum Alliance Advanced Certified ScrumMaster certificate for Rana Hammad Hussain, marked “To be renewed”.",
          caption: "Certificate, marked “To be renewed”.",
          width: 1400,
          height: 1082,
          zoom: true,
        },
      },
      {
        title: "Certified Scrum Product Owner (CSPO)",
        issuer: "Scrum Alliance",
        kind: "Certification",
        date: "May 2020",
        status: "To be renewed",
        image: {
          src: "/images/certificates/scrum-alliance-cspo.jpg",
          alt: "Scrum Alliance Certified Scrum Product Owner certificate for Rana Hammad Hussain, marked “To be renewed”.",
          caption: "Certificate, marked “To be renewed”.",
          width: 1400,
          height: 1082,
          zoom: true,
        },
      },
      {
        title: "Certified ScrumMaster (CSM)",
        issuer: "Scrum Alliance",
        kind: "Certification",
        date: "Apr 2020",
        status: "To be renewed",
        image: {
          src: "/images/certificates/scrum-alliance-csm.jpg",
          alt: "Scrum Alliance Certified ScrumMaster certificate for Rana Hammad Hussain, marked “To be renewed”.",
          caption: "Certificate, marked “To be renewed”.",
          width: 1400,
          height: 1082,
          zoom: true,
        },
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
    title: "Leadership & people",
    summary: "Programmes and practice in leading people, run by employers and partners.",
    items: [
      {
        title: "Managers Accelerator Programme",
        issuer: "Danica Pension with Necole",
        kind: "Programme",
        description: "Leadership traits, behaviours and practices for new and growing managers.",
      },
      {
        title: "Stepping into a Leadership Role",
        issuer: "LeadPro",
        kind: "Simulation",
        date: "Nov 2022",
        verifyUrl: "http://leadprosim.com/users/verify/TZ1Q4Y8Y",
      },
      {
        title: "Behavioural and Virtual Interview",
        issuer: "Mind Resources · WorkWise",
        kind: "Workshop",
        date: "Feb 2023",
        description: "Two-day workshop on structured behavioural interviewing, run for Inscale Asia.",
      },
    ],
  },
  {
    id: "technology",
    title: "Technology & AI",
    summary: "Hands-on technical learning, from web frameworks to AI automation.",
    items: [
      {
        title: "Beyond Simple Agents: Build an AI Automation Pipeline",
        issuer: "Simplilearn",
        kind: "Masterclass",
        date: "Aug 2026",
      },
      {
        title: "Developing ASP.NET MVC 4 Web Applications (20486)",
        issuer: "Microsoft",
        kind: "Course",
        description: "Microsoft Official Course, delivered by a Microsoft Gold Learning partner.",
      },
    ],
  },
  {
    id: "honours",
    title: "Honours & community",
    summary: "Academic honours and giving back to the next generation of engineers.",
    items: [
      {
        title: "Judge, PIXEL 2026",
        issuer: "School of Computer Sciences, Universiti Sains Malaysia",
        kind: "Recognition",
        date: "Jun 2026",
        description: "Certificate of appreciation for judging the Computer Science Society's student showcase.",
      },
      {
        title: "Gold Medal",
        issuer: "University of the Punjab (PUCIT)",
        kind: "Award",
        description:
          "Awarded by the Governor of Punjab at PUCIT’s first degree-awarding ceremony.",
        image: {
          src: "/images/gold-medal-pucit.jpg",
          alt: "Newspaper photo of the Governor of Punjab shaking hands with Rana Hammad, who wears a gold medal, at PUCIT's first degree-awarding ceremony.",
          caption: "Newspaper clipping from the ceremony in Lahore.",
          width: 960,
          height: 838,
        },
      },
      {
        title: "Certificate of Merit",
        issuer: "University of the Punjab (PUCIT)",
        kind: "Award",
        description: "For academic excellence.",
      },
    ],
  },
];

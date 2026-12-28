/**
 * Site navigation. The header shows `mainNav`; the "Explore" drawer on the left
 * edge (and the Explore group in the phone menu) shows `exploreNav`. Contact, Share
 * and the CV downloads live in the drawers on the right edge.
 */

export type NavItem = { href: string; label: string; description?: string };

export const mainNav: NavItem[] = [
  { href: "/work/", label: "Work" },
  { href: "/experience/", label: "Experience" },
  { href: "/recommendations/", label: "Recommendations" },
];

export const exploreLabel = "Explore";

export const exploreNav: NavItem[] = [
  { href: "/ai-engineering/", label: "AI Engineering", description: "How I build with agents and AI tooling" },
  { href: "/certifications/", label: "Certifications", description: "Credentials, training and awards" },
  { href: "/journal/", label: "Journal", description: "Monthly logs and yearly reviews" },
];

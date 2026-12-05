import type { Project } from "./types";

// Placeholder copy — outcome-led one-liners pending Grifo's final content,
// real screenshots, metrics, and live links. `draft: true` flags these.
export const projects: Project[] = [
  {
    slug: "arverdor",
    name: "Arverdor",
    outcome: "Turned safari inquiries into booked trips.",
    tags: ["Tourism", "Next.js", "Supabase"],
    status: "live",
    liveUrl: "https://arverdor.com",
    screens: [
      "/work/arverdor/1.jpg",
      "/work/arverdor/2.jpg",
      "/work/arverdor/3.jpg",
    ],
    featured: true,
    order: 1,
    draft: true,
  },
  {
    slug: "frameworx",
    name: "FrameWorx",
    outcome: "Delivered photographers' galleries, client-ready.",
    tags: ["Creative tools", "SaaS", "Next.js"],
    status: "live",
    liveUrl: "",
    featured: true,
    order: 3,
    draft: true,
  },
  {
    slug: "african-el-suites",
    name: "African El Suites",
    outcome: "Ran a property's bookings without the back-and-forth.",
    tags: ["Hospitality", "SaaS", "Supabase"],
    status: "live",
    liveUrl: "",
    screens: [
      "/work/african-el-suites/1.jpg",
      "/work/african-el-suites/2.jpg",
      "/work/african-el-suites/3.jpg",
    ],
    featured: true,
    order: 2,
    draft: true,
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export const allProjects = [...projects].sort((a, b) => a.order - b.order);

/**
 * All portfolio copy lives here. Edit this file to update the site.
 * A `url` of null renders as a "coming soon" placeholder: paste a real link to activate it.
 */

import cutoutAsset from "@/assets/anna-cutout.webp.asset.json";
import portraitAsset from "@/assets/anna-portrait.jpeg.asset.json";

export const profile = {
  name: "Anna Joy V J",
  heroLines: ["ANNA JOY V J"],
  tagline: "I turn questions into discoveries and discoveries into solutions",
  /** Brief description shown under the name at the top. */
  intro:
    "A Computer Science Engineering student passionate about combining creativity with technology, through UI/UX design, web development, Python programming, and AI-powered solutions.",
  roles: [
    "Creative Designer",
    "UI/UX Designer",
    "Python Developer",
    "AI Enthusiast",
    "Prompt Engineer",
  ],
  status: "Open to collaborations",
  email: "axna46@gmail.com",
  location: "Aluva, Ernakulam, Kerala, India",
  /** Set to null to show the portrait placeholder instead. */
  portrait: portraitAsset.url as string | null,
  /** Background-removed photo that stands in front of the name at the top. Null hides it. */
  cutout: cutoutAsset.url as string | null,
};

export const about = {
  heading: "A LITTLE ABOUT ME",
  paragraphs: [
    "I'm Anna Joy V J, a Computer Science Engineering student passionate about combining creativity with technology. I enjoy transforming ideas into meaningful digital experiences through UI/UX design, web development, Python programming, and AI-powered solutions.",
    "I love experimenting with interfaces, solving real-world problems, exploring emerging technologies, and building things that make everyday life easier.",
  ],
  labels: ["Creative Thinker", "Problem Solver", "Tech Explorer", "Constant Learner"],
};

export type ProjectPreview = "travel" | "finance" | "community";

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
  preview: ProjectPreview;
  url: string | null;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "WanderSync",
    description:
      "A travel itinerary planning application focused on personalized travel experiences, route optimization, and itinerary generation.",
    tech: ["Python", "MCTS", "TSP", "LKH", "Web Development"],
    highlights: ["Personalized travel experiences", "Route optimization", "Itinerary generation"],
    preview: "travel",
    url: null,
  },
  {
    id: "02",
    title: "Expense Calculator",
    description:
      "A Python-based expense management application designed to track, organize, and manage daily expenses.",
    tech: ["Python"],
    highlights: ["Track daily expenses", "Organize spending", "Manage it in one place"],
    preview: "finance",
    url: null,
  },
  {
    id: "03",
    title: "Campus Lost & Found",
    description:
      "A web application that helps students report, track, and recover misplaced items within the campus.",
    tech: ["Web Development"],
    highlights: ["Report misplaced items", "Track their status", "Recover them on campus"],
    preview: "community",
    url: null,
  },
];

export type ConceptKind = "mobile" | "dashboard" | "landing" | "experimental" | "type" | "prototype";

export const concepts: { kind: ConceptKind; title: string; note: string }[] = [
  { kind: "mobile", title: "Mobile application", note: "App screens and flows" },
  { kind: "dashboard", title: "Web dashboard", note: "Data-dense layouts" },
  { kind: "landing", title: "Landing page", note: "Story-led marketing pages" },
  { kind: "experimental", title: "Experimental interface", note: "Motion and form studies" },
  { kind: "type", title: "Typography & colour", note: "Type pairings and palettes" },
  { kind: "prototype", title: "Interactive prototype", note: "Clickable flows" },
];

export const designPlatforms: { name: string; note: string; url: string | null }[] = [
  { name: "Behance", note: "Case studies", url: null },
  { name: "Figma", note: "Files & prototypes", url: null },
  { name: "Dribbble", note: "Shots & explorations", url: null },
];

export const skillGroups: { id: string; title: string; skills: string[] }[] = [
  {
    id: "development",
    title: "Development",
    skills: ["Python", "HTML", "Web Development", "Core Programming", "Problem Solving"],
  },
  {
    id: "design",
    title: "Design",
    skills: ["UI/UX Design", "UI Design", "Visual Design", "Interface Design"],
  },
  {
    id: "ai",
    title: "AI & Technology",
    skills: [
      "Prompt Engineering",
      "AI Concepts",
      "Optimization Algorithms",
      "MCTS",
      "TSP",
      "LKH Concepts",
    ],
  },
  {
    id: "other",
    title: "Other",
    skills: [
      "Data Analytics",
      "IoT Fundamentals",
      "Cloud Computing Basics",
      "Edge Computing",
      "Communication",
      "Team Collaboration",
    ],
  },
];

export const experience: { title: string; org?: string; description: string; tags?: string[] }[] = [
  {
    title: "Advanced Programming in Python Intern",
    description:
      "Completed internship training in Python programming, problem-solving, and application development.",
  },
  {
    title: "Python Intern",
    org: "STEM Robotics",
    description:
      "Worked on Python-based applications, automation logic, and practical problem-solving workflows.",
  },
  {
    title: "Execom, Communication Team",
    org: "muLearn ASIET",
    description:
      "Contributed to student outreach, communication initiatives, and campus engagement.",
  },
  {
    title: "Execom, Documentation Team",
    org: "CSI ASIET",
    description:
      "Supported documentation, content organization, and reporting for student-led activities.",
  },
  {
    title: "Campus Events & Coordination",
    description: "Helped bring campus events to life.",
    tags: ["Brahma", "Ashwamedha", "Build with AI", "Proxpo", "Mument 2.0", "Open Mic"],
  },
];

export const education: { title: string; place: string; when: string }[] = [
  {
    title: "B.Tech Computer Science Engineering",
    place: "Adi Shankara Institute of Engineering and Technology",
    when: "Expected 2027",
  },
  { title: "Higher Secondary Education", place: "Vidyadhiraja Vidyabhavan HSS", when: "2023" },
  { title: "Secondary Education", place: "Christava Mahilalayam HSS", when: "2021" },
];

export const achievements: string[] = [
  "Hackathons and ideathons",
  "Innovation and pitching competitions",
  "PyData Prodigy Bootcamp",
  "IoT with Cloud and Edge Computing Bootcamp",
  "Web development and UI/UX learning activities",
];

export const socials: { name: string; url: string | null }[] = [
  { name: "LinkedIn", url: null },
  { name: "GitHub", url: null },
  { name: "Behance", url: null },
];

export const contact = {
  heading: "HAVE AN IDEA? LET'S BUILD SOMETHING.",
  cta: "SEND ME A MESSAGE",
  footerLine: "DESIGNED WITH CURIOSITY. BUILT WITH PURPOSE.",
};

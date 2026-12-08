export type TeamMember = {
  name: string;
  title: string;
  description: string;
  portraitIndex: number;
};

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: "Robert R. Henry",
    title: "Team Director & Web Development Lead",
    description: "Leads website development and coordinates the technical delivery of Draft Zenith's digital projects.",
    portraitIndex: 0,
  },
  {
    name: "Elowen Maris",
    title: "Marketing & Visibility Strategist",
    description: "Supports marketing and visibility planning, connecting each author's goals with relevant promotional activity.",
    portraitIndex: 1,
  },
  {
    name: "Elowen Harper R.",
    title: "Author Sales Funnel Strategist",
    description: "Plans clear pathways that help visitors move from learning about a book to taking the author's intended next step.",
    portraitIndex: 2,
  },
  {
    name: "Melissa Moore",
    title: "Reader Engagement Specialist",
    description: "Supports reader-focused content and engagement activity that helps authors communicate with their audiences.",
    portraitIndex: 3,
  },
  {
    name: "Funmi K.",
    title: "Author Relations & Publishing Specialist",
    description: "Supports author enquiries and coordinates publishing-related information and assistance.",
    portraitIndex: 4,
  },
  {
    name: "Serah Brian A.",
    title: "Book Discovery & Recommendations Coordinator",
    description: "Coordinates book recommendations and researches relevant reading categories and discovery channels.",
    portraitIndex: 5,
  },
  {
    name: "Brandon Lee",
    title: "Translation Services Director",
    description: "Coordinates book translation services to help authors consider access to additional language markets.",
    portraitIndex: 6,
  },
];

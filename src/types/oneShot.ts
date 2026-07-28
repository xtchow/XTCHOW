export interface OneShot {
  slug: string;
  title: string;
  tagline?: string;
  techStack: string[];
  thumbnail?: string;
  status: OneShotStatus;
  links: {
    live?: string;
    github?: string;
  };
  date?: string;
}

export type OneShotStatus = "shipped" | "in-progress";

export const oneShotStatusLabels: Record<OneShotStatus, string> = {
  shipped: "Live",
  "in-progress": "Coming soon",
};

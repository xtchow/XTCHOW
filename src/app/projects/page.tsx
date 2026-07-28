import { Suspense } from "react";
import { projects } from "@/data/projects";
import { oneShots } from "@/data/oneShots";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { OneShotGrid } from "@/components/one-shots/OneShotGrid";
import "./projects.scss";

export const metadata = {
  title: "Experience | Sarah Chow",
  description: "Work experience, software engineering projects, and one-shot builds",
};

interface ProjectsPageProps {
  searchParams: Promise<{ tech?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const tech = params.tech;

  const filteredProjects = tech
    ? projects.filter((p) => p.techStack.includes(tech))
    : projects;

  return (
    <main className="projects-page">
      <div className="container">
        <header className="projects-page__header">
          <h1>Experience</h1>
          <p>Work experience and projects I&apos;ve built.</p>
        </header>

        <Suspense fallback={null}>
          <ProjectFilter />
        </Suspense>

        <ProjectGrid projects={filteredProjects} />

        <section id="one-shots" className="projects-page__one-shots">
          <header className="projects-page__section-header">
            <h2>One-Shots</h2>
            <p>Small builds and games, shipped in a sitting.</p>
          </header>

          <OneShotGrid oneShots={oneShots} />
        </section>
      </div>
    </main>
  );
}

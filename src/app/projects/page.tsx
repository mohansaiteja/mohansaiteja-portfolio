import Link from "next/link";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Projects",
  description: "Academic and practical projects — ML systems, analytics platforms, and data-driven solutions.",
};

export default function ProjectsPage() {
  return (
    <Section>
      <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
        Projects
      </h1>
      <p className="mb-12 text-slate-600 dark:text-slate-300">
        Academic and practical work—ML systems, analytics platforms, and data-driven solutions.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {siteConfig.projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      <p className="mt-12 text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Want to work together? Get in touch →
        </Link>
      </p>
    </Section>
  );
}

import Link from "next/link";
import { Section } from "@/components/Section";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationTimeline } from "@/components/EducationTimeline";

export const metadata = {
  title: "Experience & Education",
  description: "Professional experience and education — roles, degrees, and milestones.",
};

export default function ExperiencePage() {
  return (
    <div className="space-y-16">
      <Section>
        <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Experience
        </h1>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Roles and milestones so far.
        </p>
        <ExperienceTimeline />
      </Section>
      <Section className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Education
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Degrees and coursework.
        </p>
        <EducationTimeline />
      </Section>
      <Section>
        <p className="text-center">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            Download my full resume →
          </Link>
        </p>
      </Section>
    </div>
  );
}

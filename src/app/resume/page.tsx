import Link from "next/link";
import { Section } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { siteConfig } from "@/lib/site-config";
import { FileDown } from "lucide-react";

export const metadata = {
  title: "Resume",
  description: "Download Mohan Sai Teja Chebrolu's resume — education, experience, skills, and projects.",
};

export default function ResumePage() {
  return (
    <Section>
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-display mb-4 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Resume
        </h1>
        <p className="mb-8 text-slate-600 dark:text-slate-300">
          One-page overview of my education, experience, skills, and projects. For a concise snapshot, download the PDF below. For projects and more detail, explore the rest of the site.
        </p>
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-primary transition hover:bg-sky-300"
        >
          <FileDown className="h-5 w-5" />
          Download Resume (PDF)
        </a>
        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Don&apos;t have a PDF yet? Place your resume at <code className="rounded bg-slate-200 px-1 dark:bg-slate-700">public/resume.pdf</code> or update <code className="rounded bg-slate-200 px-1 dark:bg-slate-700">resumeUrl</code> in <code className="rounded bg-slate-200 px-1 dark:bg-slate-700">src/lib/site-config.ts</code>.
        </p>
        <p className="mt-8">
          <Link href="/experience" className="text-sm font-medium text-accent hover:underline">
            View experience timeline →
          </Link>
        </p>
      </div>
    </Section>
  );
}

import Link from "next/link";
import { Section } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";

export const metadata = {
  title: "About",
  description: "About Mohan Sai Teja Chebrolu — Graduate researcher & developer in ML, data, and full-stack.",
};

export default function AboutPage() {
  return (
    <>
      <Section>
        <h1 className="font-display mb-6 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          About Me
        </h1>
        <p className="mb-6 max-w-2xl text-slate-600 dark:text-slate-300">
          I&apos;m a graduate student in Computer Science with a strong focus on machine learning, data analytics, and full-stack development. I&apos;m currently at CSU Long Beach, where I work on research and real-world projects that combine deep learning, cloud, and clean engineering.
        </p>
        <ul className="mb-8 list-disc space-y-2 pl-6 text-slate-600 dark:text-slate-300">
          <li>MS in Computer Science, CSU Long Beach (2025–2026)</li>
          <li>BS in Computer Science and Engineering, K L University (2020–2024)</li>
          <li>Research in Speech Emotion Recognition using MFCCs and deep learning</li>
          <li>Published co-author in International Journal of Engineering Research & Technology</li>
          <li>AWS Certified Developer – Associate & Cloud Practitioner; Microsoft Azure Fundamentals</li>
        </ul>
      </Section>

      <Section className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-6 text-2xl font-semibold text-primary dark:text-text-light">
          What Drives Me
        </h2>
        <p className="mb-6 max-w-2xl text-slate-600 dark:text-slate-300">
          I care about building systems that are both technically solid and useful—whether it&apos;s improving emotion classification accuracy, making dashboards that reduce manual analysis, or writing code that scales on the cloud.
        </p>
        <CTAButton href="/projects">See my projects →</CTAButton>
      </Section>
    </>
  );
}

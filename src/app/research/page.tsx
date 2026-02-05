import Link from "next/link";
import { Section } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";

export const metadata = {
  title: "Research",
  description: "Research & publication — Speech Emotion Recognition, IJERT, and academic work.",
};

export default function ResearchPage() {
  return (
    <Section>
      <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
        Research & Publication
      </h1>
      <p className="mb-12 text-slate-600 dark:text-slate-300">
        Academic work and published output.
      </p>

      <div className="space-y-10">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-secondary">
          <h2 className="font-display mb-2 text-xl font-semibold text-primary dark:text-text-light">
            Evaluation and Control of Speech Processing Quality in Indian Languages
          </h2>
          <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
            International Journal of Engineering Research & Technology (IJERT)
          </p>
          <p className="text-slate-600 dark:text-slate-300">
            Co-authored research on evaluating and controlling speech processing quality in Indian languages, supporting better robustness and quality in multilingual speech systems.
          </p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-secondary">
          <h2 className="font-display mb-2 text-xl font-semibold text-primary dark:text-text-light">
            Speech Emotion Recognition with Deep Learning
          </h2>
          <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
            CSU Long Beach (2025–2026)
          </p>
          <p className="text-slate-600 dark:text-slate-300">
            Building an end-to-end Speech Emotion Recognition system using MFCCs and CNN/LSTM architectures—focus on preprocessing, feature extraction, and model comparison (accuracy, F1, confusion matrices).
          </p>
        </article>
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <CTAButton href="/projects">See projects</CTAButton>
        <CTAButton href="/resume" variant="outline">
          Download resume
        </CTAButton>
      </div>
    </Section>
  );
}

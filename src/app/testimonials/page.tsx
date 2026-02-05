import { Section } from "@/components/Section";
import { TestimonialCard } from "@/components/TestimonialCard";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Testimonials",
  description: "Feedback from advisors, peers, and collaborators.",
};

export default function TestimonialsPage() {
  return (
    <Section>
      <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
        What Others Say
      </h1>
      <p className="mb-12 text-slate-600 dark:text-slate-300">
        Feedback from advisors, peers, and collaborators. Placeholder copy until you have real quotes.
      </p>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.testimonials.map((t, i) => (
          <TestimonialCard
            key={i}
            quote={t.quote}
            author={t.author}
            role={t.role}
            index={i}
          />
        ))}
      </div>
    </Section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { SkillBadge } from "@/components/SkillBadge";
import { siteConfig } from "@/lib/site-config";

const groups = [
  { title: "Programming", items: siteConfig.skills.programming },
  { title: "Frameworks & Libraries", items: siteConfig.skills.frameworks },
  { title: "Database & Cloud", items: siteConfig.skills.database },
  { title: "Tools", items: siteConfig.skills.tools },
];

export default function SkillsPage() {
  return (
    <Section>
      <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
        Skills & Technologies
      </h1>
      <p className="mb-12 text-slate-600 dark:text-slate-300">
        Languages, frameworks, databases, and tools I use to build and ship products.
      </p>
      <div className="space-y-10">
        {groups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <h2 className="font-display mb-4 text-lg font-semibold text-primary dark:text-text-light">
              {group.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {group.items.map((name, j) => (
                <SkillBadge key={name} name={name} variant={j === 0 ? "accent" : "default"} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-12">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Check out how I use these in my projects →
        </Link>
      </p>
    </Section>
  );
}

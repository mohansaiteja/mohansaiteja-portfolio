"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { siteConfig } from "@/lib/site-config";
import { Award } from "lucide-react";

export default function CertificationsPage() {
  return (
    <Section>
      <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
        Certifications
      </h1>
      <p className="mb-12 text-slate-600 dark:text-slate-300">
        Cloud and foundational credentials.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.certifications.map((cert, i) => (
          <motion.article
            key={cert.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-secondary"
          >
            <Award className="h-8 w-8 shrink-0 text-accent" />
            <div>
              <h2 className="font-display mb-2 font-semibold text-primary dark:text-text-light">
                {cert.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {cert.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-12">
        <Link
          href="/experience"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          View my experience and skills →
        </Link>
      </p>
    </Section>
  );
}

"use client";

import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  index?: number;
}

export function TestimonialCard({ quote, author, role, index = 0 }: TestimonialCardProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-secondary"
    >
      <p className="text-slate-700 dark:text-slate-300">&ldquo;{quote}&rdquo;</p>
      <footer className="mt-4">
        <cite className="not-italic">
          <span className="font-semibold text-primary dark:text-text-light">{author}</span>
          {role && (
            <span className="text-sm text-slate-500 dark:text-slate-400"> — {role}</span>
          )}
        </cite>
      </footer>
    </motion.blockquote>
  );
}

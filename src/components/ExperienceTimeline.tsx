"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { Briefcase } from "lucide-react";

export function ExperienceTimeline() {
  return (
    <div className="relative">
      <ul className="space-y-0">
        {siteConfig.experience.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="group relative flex gap-6 pb-10 last:pb-0"
          >
            {/* Left: icon + line */}
            <div className="relative flex shrink-0 flex-col items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-bg-light text-accent dark:bg-bg-dark">
                <Briefcase className="h-5 w-5" />
              </div>
              {index < siteConfig.experience.length - 1 && (
                <div className="absolute top-10 left-1/2 h-[calc(100%+1.5rem)] w-px -translate-x-px bg-slate-200 dark:bg-slate-700" />
              )}
            </div>

            {/* Right: content card */}
            <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-700 dark:bg-secondary/50 group-hover:border-slate-300 dark:group-hover:border-slate-600">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-primary dark:text-text-light">
                  {item.role}
                </h3>
                <span className="text-sm font-medium text-accent">{item.date}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {item.org}
                {item.location && (
                  <span className="text-slate-500 dark:text-slate-400">
                    {" "}
                    · {item.location}
                  </span>
                )}
              </p>
              {"bullets" in item && item.bullets && item.bullets.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {item.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

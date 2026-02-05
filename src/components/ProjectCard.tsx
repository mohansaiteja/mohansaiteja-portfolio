"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SkillBadge } from "./SkillBadge";

export interface ProjectCardData {
  id: string;
  title: string;
  role?: string;
  description: string;
  impact?: string[];
  tech: string[];
  href?: string;
}

interface ProjectCardProps {
  project: ProjectCardData;
  index?: number;
  className?: string;
}

export function ProjectCard({ project, index = 0, className }: ProjectCardProps) {
  const content = (
    <>
      <div className="p-6">
        {project.role && (
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-accent">
            {project.role}
          </p>
        )}
        <h3 className="font-display mb-2 text-xl font-semibold text-primary dark:text-text-light">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <SkillBadge key={t} name={t} variant="outline" />
          ))}
        </div>
        {project.href && (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            View details
            <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </div>
    </>
  );

  const cardClass = cn(
    "group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-secondary",
    className
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      {project.href ? (
        <Link href={project.href} className={cardClass}>
          {content}
        </Link>
      ) : (
        <div className={cardClass}>{content}</div>
      )}
    </motion.div>
  );
}

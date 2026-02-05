"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { SkillBadge } from "@/components/SkillBadge";
import { ProjectCard } from "@/components/ProjectCard";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { EducationTimeline } from "@/components/EducationTimeline";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";
import { FileDown, Mail, Phone, Linkedin, Github, Award } from "lucide-react";

const skillGroups = [
  { title: "Core Computer Science", items: siteConfig.skills.coreComputerScience },
  { title: "Programming", items: siteConfig.skills.programming },
  { title: "Frameworks & Libraries", items: siteConfig.skills.frameworks },
  { title: "Database & Cloud", items: siteConfig.skills.database },
  { title: "Tools", items: siteConfig.skills.tools },
];

export default function HomePage() {
  return (
    <>
      {/* Hero with image and combined intro */}
      <section
        id="home"
        className="flex min-h-[85vh] flex-col items-center justify-center px-6 py-20 text-center md:flex-row md:gap-12 md:text-left"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-8 h-48 w-48 shrink-0 overflow-hidden rounded-full border-4 border-accent/30 shadow-xl md:mb-0 md:h-56 md:w-56"
        >
          <Image
            src="/profile.png"
            alt={siteConfig.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 192px, 224px"
          />
        </motion.div>
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display mb-4 text-4xl font-bold tracking-tight text-primary dark:text-text-light md:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m {siteConfig.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-3 text-lg text-slate-600 dark:text-slate-300 md:text-xl"
          >
            Graduate researcher & developer with <strong className="text-primary dark:text-text-light">2.5+ years</strong> of experience—turning data and code into clear, impactful solutions.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mb-4 text-slate-600 dark:text-slate-400"
          >
            I&apos;m a graduate student in Computer Science at CSU Long Beach, focused on machine learning, data analytics, and full-stack development. I work on research and real-world projects that combine deep learning, cloud, and clean engineering.
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-4 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300"
          >
            <li>MS in Computer Science, CSU Long Beach · BS from K L University</li>
            <li>Research in Speech Emotion Recognition (MFCCs & deep learning)</li>
            <li>Published co-author in IJERT · AWS & Azure certified</li>
          </motion.ul>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-6 text-slate-600 dark:text-slate-400"
          >
            I care about building systems that are both technically solid and useful—from emotion classification and fraud detection to dashboards and code that scales on the cloud. Based in Long Beach.
          </motion.p>
          <motion.a
            href="#resume"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-primary transition hover:bg-sky-300"
          >
            <FileDown className="h-4 w-4" />
            Download Resume
          </motion.a>
        </div>
      </section>

      {/* Skills - including Core Computer Science */}
      <Section id="skills" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Skills & Technologies
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Core computer science foundations, languages, frameworks, databases, and tools I use to build and ship products.
        </p>
        <div className="space-y-10">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <h3 className="font-display mb-4 text-lg font-semibold text-primary dark:text-text-light">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((name, j) => (
                  <SkillBadge key={name} name={name} variant={j === 0 ? "accent" : "default"} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Projects
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Academic and practical work—ML systems, analytics platforms, and data-driven solutions.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {siteConfig.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={{ ...project, href: undefined }}
              index={index}
            />
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Experience
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Roles and milestones—Long Beach and beyond.
        </p>
        <ExperienceTimeline />
      </Section>

      {/* Education */}
      <Section id="education" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Education
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Degrees and coursework.
        </p>
        <EducationTimeline />
      </Section>

      {/* Research */}
      <Section id="research" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Research & Publication
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
          Academic work and published output.
        </p>
        <div className="space-y-8">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-secondary">
            <h3 className="font-display mb-2 text-xl font-semibold text-primary dark:text-text-light">
              Evaluation and Control of Speech Processing Quality in Indian Languages
            </h3>
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
              International Journal of Engineering Research & Technology (IJERT)
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              Co-authored research on evaluating and controlling speech processing quality in Indian languages, supporting better robustness and quality in multilingual speech systems.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-secondary">
            <h3 className="font-display mb-2 text-xl font-semibold text-primary dark:text-text-light">
              Speech Emotion Recognition with Deep Learning
            </h3>
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
              CSU Long Beach (2025–2026)
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              Building an end-to-end Speech Emotion Recognition system using MFCCs and CNN/LSTM architectures—focus on preprocessing, feature extraction, and model comparison (accuracy, F1, confusion matrices).
            </p>
          </article>
        </div>
      </Section>

      {/* Certifications */}
      <Section id="certifications" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Certifications
        </h2>
        <p className="mb-10 text-slate-600 dark:text-slate-300">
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
                <h3 className="font-display mb-2 font-semibold text-primary dark:text-text-light">
                  {cert.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" className="border-t border-slate-200 dark:border-slate-700">
        <h2 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
          Get in Touch
        </h2>
        <p className="mb-4 text-slate-600 dark:text-slate-300">
          Have a project in mind, a research idea, or just want to connect? Drop a message.
        </p>
        <p className="mb-10 text-slate-600 dark:text-slate-400">
          I&apos;m open to research collaboration, internships, and full-time roles in ML, data, and full-stack. Based in Long Beach. I usually reply within a couple of days.
        </p>
        <div className="grid gap-12 md:grid-cols-2">
          <ContactForm />
          <div>
            <h3 className="font-display mb-4 text-lg font-semibold text-primary dark:text-text-light">
              Contact info
            </h3>
            <ul className="space-y-4 text-slate-600 dark:text-slate-300">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 hover:text-accent">
                  <Mail className="h-5 w-5 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="flex items-center gap-3 hover:text-accent">
                  <Phone className="h-5 w-5 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedIn} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent">
                  <Linkedin className="h-5 w-5 shrink-0" />
                  linkedin.com/in/mohan-sai-teja
                </a>
              </li>
              <li>
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent">
                  <Github className="h-5 w-5 shrink-0" />
                  github.com/mohansaiteja
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}

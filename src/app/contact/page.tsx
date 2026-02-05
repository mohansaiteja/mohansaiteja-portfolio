import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";
import { Mail, Phone, Linkedin } from "lucide-react";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Mohan Sai Teja Chebrolu — collaboration, internships, and full-time roles.",
};

export default function ContactPage() {
  return (
    <Section>
      <h1 className="font-display mb-2 text-3xl font-bold text-primary dark:text-text-light md:text-4xl">
        Get in Touch
      </h1>
      <p className="mb-2 text-slate-600 dark:text-slate-300">
        Have a project in mind, a research idea, or just want to connect? Drop a message.
      </p>
      <p className="mb-12 text-slate-600 dark:text-slate-400">
        I&apos;m open to research collaboration, internships, and full-time roles in ML, data, and full-stack development. I usually reply within a couple of days.
      </p>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <ContactForm />
        </div>
        <div>
          <h2 className="font-display mb-4 text-lg font-semibold text-primary dark:text-text-light">
            Contact info
          </h2>
          <ul className="space-y-4 text-slate-600 dark:text-slate-300">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 hover:text-accent"
              >
                <Mail className="h-5 w-5 shrink-0" />
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-3 hover:text-accent"
              >
                <Phone className="h-5 w-5 shrink-0" />
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent"
              >
                <Linkedin className="h-5 w-5 shrink-0" />
                linkedin.com/in/mohan-sai-teja
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Cloud and foundational credentials — Azure, AWS Cloud Practitioner, AWS Developer Associate.",
};

export default function CertificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fernando Perozo-Cediel | About",
  description:
    "My personal journey through engineering, research, technology, and exploration.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
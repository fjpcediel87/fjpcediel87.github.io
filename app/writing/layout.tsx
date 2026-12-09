import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fernando Perozo-Cediel | Writing",
  description:
    "Personal reflections and articles about engineering, science, technology, learning, and exploration.",
};

export default function WritingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
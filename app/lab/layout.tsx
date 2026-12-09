import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fernando Perozo-Cediel | Learning Lab",
  description:
    "A space for experiments, programming, scientific computing, and continuous learning.",
};

export default function LearningLabLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fernando Perozo-Cediel | Research",
  description:
    "Exploring chemical engineering, scientific research, simulations, and emerging technologies.",
};

export default function ResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
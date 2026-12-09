import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fernando Perozo-Cediel | Observatory",
  description:
    "Exploring scientific discoveries, emerging technologies, global trends, and data visualization.",
};

export default function ObservatoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
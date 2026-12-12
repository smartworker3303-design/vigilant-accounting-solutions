import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submissions Portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SameerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE LAMB — Visual Storyteller",
  description: "Filmmaker, editor, and photographer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

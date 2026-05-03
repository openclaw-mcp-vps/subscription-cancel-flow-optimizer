import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CancelShield – Optimize Cancellation Flows to Reduce Churn",
  description:
    "A/B test cancellation flows, exit surveys, and retention offers to minimize subscription cancellations. Built for SaaS founders and growth teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="9c310bdd-158a-4725-a6d2-ad6a584dcc76"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

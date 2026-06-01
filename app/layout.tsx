import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CancelFlow – Optimize SaaS Cancellation Flows to Reduce Churn",
  description: "A/B test cancellation flow designs to maximize retention offer acceptance and gather better exit feedback. Reduce churn starting at $17/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e6f538de-f0b4-41ad-bf23-ef94320d94b6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

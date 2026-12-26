import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'QUARANTINED — Legacy EPAM B1 Study App (Do Not Use for Cox Facts)',
  description: 'Quarantined legacy study workbench. Use engineering-foundations/00-control/MASTER_ARCHITECT_SYLLABUS.md and COX_REALITY_CAPTURE_TEMPLATE.md as source of truth.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        <div className="bg-rose-950 border-b-2 border-rose-500 text-rose-100 px-4 py-3 text-center text-xs sm:text-sm font-bold tracking-wide">
          QUARANTINED LEGACY APP — DO NOT USE FOR COX AUTOMOTIVE FACTS OR B1 SUBMISSION. Real Cox stack is AWS + Node/TS + DynamoDB ONLY (NO Aurora, Fargate, EventBridge, OpenSearch, or ElastiCache). Populate metrics strictly from CloudWatch/Grafana in 00-control/COX_REALITY_CAPTURE_TEMPLATE.md.
        </div>
        <Navbar />
        <main className="flex-1 max-w-[1750px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}

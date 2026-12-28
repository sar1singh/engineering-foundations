import ProjectDetail, { generateStaticParams } from "@/components/case-studies/ProjectDetail";

export { generateStaticParams };

export default function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return <ProjectDetail params={params} indexHref="/case-studies" indexLabel="Case studies" />;
}
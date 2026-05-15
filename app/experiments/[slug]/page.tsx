import { notFound } from "next/navigation";
import Link from "next/link";
import { allExperiments } from "@/data/experiments";
import * as allExps from "@/data/experiments";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return allExperiments.map((slug) => ({
    slug,
  }));
}

export default async function ExperimentPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const expSlugName = params.slug.replace(/-/g, "");
  const exp = (allExps as any)[expSlugName];

  if (!exp) {
    notFound();
  }

  // Find prev/next
  const currentIndex = allExperiments.findIndex((slug) => slug === params.slug);
  const prevExp = currentIndex > 0 ? (allExps as any)[allExperiments[currentIndex - 1].replace(/-/g, "")] : null;
  const nextExp = currentIndex < allExperiments.length - 1 ? (allExps as any)[allExperiments[currentIndex + 1].replace(/-/g, "")] : null;

  return (
    <div className="py-12 px-6 max-w-[720px] mx-auto w-full pb-32">
      <div className="mb-8" data-gsap="fade-up">
        <div className="text-[12px] font-mono text-tertiary mb-6">
          <Link href="/" className="hover:text-secondary">Home</Link> /{" "}
          <Link href="/experiments" className="hover:text-secondary">Experiments</Link> /{" "}
          <span className="text-secondary">{exp.title}</span>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-accent-amber font-bold text-[20px]">
            EXP {exp.id.toString().padStart(2, "0")}
          </span>
          <Badge>{exp.topic}</Badge>
        </div>

        <h1 className="font-mono text-[40px] font-bold text-primary mb-6 leading-tight">
          {exp.title}
        </h1>

        <div className="h-[1px] w-full bg-dim border-t border-dim shadow-[0_1px_0_rgba(0,255,200,0.08)] mb-10" />
      </div>

      <div className="space-y-12">
        {exp.theory.map((section: any, idx: number) => (
          <div key={idx} data-gsap="fade-up" className="scroll-mt-20">
            <h2 className="font-syne text-[20px] font-semibold text-primary mb-4">
              {section.heading}
            </h2>
            <div className="font-sans text-[16px] leading-[1.7] text-secondary mb-6 whitespace-pre-wrap">
              {section.body}
            </div>

            {section.codeBlock && (
              <div className="bg-elevated border-l-[3px] border-accent-cyan rounded-r-sm p-4 overflow-x-auto mb-6">
                <pre className="font-code text-[14px] text-accent-cyan whitespace-pre-wrap">
                  {section.codeBlock}
                </pre>
              </div>
            )}

            {section.table && (
              <div className="bg-surface border border-dim rounded-sm overflow-hidden mb-6">
                <table className="w-full text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-accent-cyan bg-elevated">
                      {section.table.headers.map((h: string, i: number) => (
                        <th key={i} className="py-3 px-4 font-mono font-bold text-primary">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row: string[], i: number) => (
                      <tr key={i} className={i % 2 === 0 ? "bg-surface" : "bg-elevated"}>
                        {row.map((cell: string, j: number) => (
                          <td key={j} className="py-3 px-4 font-code text-secondary border-b border-dim last:border-b-0">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {params.slug === "disk-scheduling" && (
        <div className="mt-16 bg-surface border border-accent-cyan p-8 rounded-sm relative shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]" data-gsap="fade-up">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent-cyan" />
          <h3 className="font-syne text-[18px] font-semibold text-primary mb-2">Interactive Simulator Available</h3>
          <p className="font-sans text-secondary text-[14px] mb-6">
            This experiment has an interactive simulator to visualize the scheduling algorithms in real-time.
          </p>
          <Link href="/simulator">
            <Button>OPEN DISK SCHEDULING SIMULATOR &rarr;</Button>
          </Link>
        </div>
      )}

      <div className="mt-16 pt-8 border-t border-dim flex items-center justify-between" data-gsap="fade-up">
        {prevExp ? (
          <Link href={`/experiments/${prevExp.slug}`}>
            <Button variant="ghost">&larr; PREVIOUS</Button>
          </Link>
        ) : <div />}
        
        {nextExp ? (
          <Link href={`/experiments/${nextExp.slug}`}>
            <Button variant="ghost">NEXT &rarr;</Button>
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}

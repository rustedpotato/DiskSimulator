"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Terminal, Cpu, Database, Network } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import * as allExps from "@/data/experiments";

const experiments = allExps.allExperiments.map(name => (allExps as any)[name.replace(/-/g, '')]);
const topExperiments = experiments.slice(0, 4);

// Mock data for the hero chart (SCAN pattern)
const mockData = [
  { step: 0, val: 53 },
  { step: 1, val: 65 },
  { step: 2, val: 67 },
  { step: 3, val: 98 },
  { step: 4, val: 122 },
  { step: 5, val: 124 },
  { step: 6, val: 183 },
  { step: 7, val: 199 },
  { step: 8, val: 37 },
  { step: 9, val: 14 },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Block */}
      <section className="relative min-h-[100svh] flex flex-col justify-center px-6 py-20 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-[1200px] mx-auto w-full z-10">
          
          <div data-gsap="fade-up">
            <div className="flex items-center gap-3 mb-6">
              <Badge className="bg-accent-cyan text-void border-none font-bold text-[12px] px-3 py-1">SYS</Badge>
              <span className="font-mono text-tertiary text-[12px] uppercase tracking-widest">v2.0.25</span>
            </div>
            
            <h1 className="font-mono text-[40px] lg:text-[56px] font-bold text-primary leading-[1.1] mb-6">
              DISK SIM OS
            </h1>
            
            <p className="font-sans text-[18px] text-secondary leading-relaxed max-w-[480px] mb-10">
              Operating Systems Laboratory — 2025-26. <br />
              An interactive learning environment for core OS concepts and disk scheduling algorithms.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/simulator">
                <Button>OPEN SIMULATOR &rarr;</Button>
              </Link>
              <Link href="/experiments">
                <Button variant="ghost">BROWSE EXPERIMENTS</Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block relative h-[400px] border border-dim bg-surface/50 p-6 rounded-sm shadow-[inset_0_0_40px_rgba(0,0,0,0.6)] animate-pulse-slow" data-gsap="fade-up">
            <div className="absolute top-4 left-4 text-[10px] font-mono text-accent-cyan/50 uppercase tracking-widest">Preview Mode</div>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <XAxis dataKey="step" hide />
                <YAxis domain={[0, 200]} hide />
                <Line
                  type="linear"
                  dataKey="val"
                  stroke="var(--accent-cyan)"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "var(--accent-cyan)" }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ticker Strip */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden border-y border-dim bg-surface/50 flex py-3">
          <div className="whitespace-nowrap flex animate-ticker font-mono text-accent-amber text-[13px] tracking-[0.2em] opacity-80">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="mx-8">FCFS — SSTF — SCAN — C-SCAN — LOOK — C-LOOK</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-24 px-6 border-b border-dim">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-dim">
          <div className="md:pr-12" data-gsap="fade-up">
            <Terminal className="text-accent-cyan mb-6" size={32} />
            <h3 className="font-syne text-[20px] font-semibold text-primary mb-3">Six Algorithms</h3>
            <p className="font-sans text-[15px] text-secondary leading-relaxed">
              Visualize FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK on a unified interactive graph.
            </p>
          </div>
          <div className="pt-12 md:pt-0 md:px-12" data-gsap="fade-up">
            <Cpu className="text-accent-amber mb-6" size={32} />
            <h3 className="font-syne text-[20px] font-semibold text-primary mb-3">Live Visualization</h3>
            <p className="font-sans text-[15px] text-secondary leading-relaxed">
              Watch the disk head movement path draw out in real-time as the simulator calculates the optimal route.
            </p>
          </div>
          <div className="pt-12 md:pt-0 md:pl-12" data-gsap="fade-up">
            <Database className="text-accent-red mb-6" size={32} />
            <h3 className="font-syne text-[20px] font-semibold text-primary mb-3">Seek Time Analysis</h3>
            <p className="font-sans text-[15px] text-secondary leading-relaxed">
              Compare the total seek distance for each algorithm on a given queue with dynamic bar charts.
            </p>
          </div>
        </div>
      </section>

      {/* Experiments Preview */}
      <section className="py-24 px-6 max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12" data-gsap="fade-up">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="font-mono text-[24px] font-bold text-primary">EXPERIMENTS DIRECTORY</h2>
              <Badge className="bg-void text-accent-cyan border-accent-cyan">10</Badge>
            </div>
            <p className="font-sans text-[16px] text-secondary max-w-[500px]">
              Access our curated collection of interactive lab modules and theoretical study guides.
            </p>
          </div>
          <Link href="/experiments" className="mt-6 md:mt-0">
            <Button variant="ghost">VIEW ALL EXPERIMENTS &rarr;</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-gsap="fade-up">
          {topExperiments.map((exp) => (
            <div
              key={exp.id}
              className="bg-surface border border-dim p-6 flex flex-col items-start hover:border-accent-cyan/50 transition-colors duration-300"
            >
              <div className="flex items-center justify-between w-full mb-4">
                <span className="font-mono text-accent-amber font-bold text-[18px]">
                  {exp.id.toString().padStart(2, "0")}
                </span>
                <Badge>{exp.topic}</Badge>
              </div>
              <h3 className="font-syne text-[20px] font-semibold text-primary mb-2">
                {exp.title}
              </h3>
              <p className="font-sans text-secondary text-[14px] mb-6 flex-1">
                {exp.theory[0].body.substring(0, 80)}...
              </p>
              <Link href={`/experiments/${exp.slug}`} className="mt-auto">
                <span className="font-mono text-[12px] text-accent-cyan font-bold hover:underline">
                  READ MODULE &rarr;
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dim py-8 px-6 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between font-mono text-[12px] text-tertiary max-w-[1200px] mx-auto w-full">
        <p>Operating Systems Laboratory</p>
        <div className="flex items-center gap-4 mt-4 lg:mt-0">
          <Link href="#" className="hover:text-primary">GitHub</Link>
          <span>|</span>
          <Link href="#" className="hover:text-primary">Documentation</Link>
        </div>
      </footer>
    </div>
  );
}

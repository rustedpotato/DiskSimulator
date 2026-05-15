"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import * as allExps from "@/data/experiments";

const experiments = allExps.allExperiments.map(name => (allExps as any)[name.replace(/-/g, '')]);
const topics = Array.from(new Set(experiments.map((e) => e.topic)));

export default function ExperimentsPage() {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredExperiments = activeTopic
    ? experiments.filter((e) => e.topic === activeTopic)
    : experiments;

  useEffect(() => {
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" }
      );
    }
  }, [activeTopic]);

  return (
    <div className="py-12 px-6">
      <div className="mb-10" data-gsap="fade-up">
        <h1 className="font-mono text-[40px] font-bold text-primary mb-2">EXPERIMENTS DIRECTORY</h1>
        <p className="text-secondary font-sans text-[16px]">Explore core Operating System concepts and interactive modules.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8" data-gsap="fade-up">
        <Button
          variant={activeTopic === null ? "primary" : "ghost"}
          onClick={() => setActiveTopic(null)}
          className="text-[11px] py-1 px-3 min-w-0"
        >
          ALL TOPICS
        </Button>
        {topics.map((topic) => (
          <Button
            key={topic}
            variant={activeTopic === topic ? "primary" : "ghost"}
            onClick={() => setActiveTopic(topic)}
            className="text-[11px] py-1 px-3 min-w-0"
          >
            {topic.toUpperCase()}
          </Button>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredExperiments.map((exp) => (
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
            <h2 className="font-syne text-[20px] font-semibold text-primary mb-2">
              {exp.title}
            </h2>
            <p className="font-sans text-secondary text-[14px] mb-6 flex-1">
              {exp.theory[0].body.substring(0, 80)}...
            </p>
            <Link href={`/experiments/${exp.slug}`} className="mt-auto">
              <Button variant="ghost" className="text-[12px] py-2 px-4">
                READ MODULE &rarr;
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

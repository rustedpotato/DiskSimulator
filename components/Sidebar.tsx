"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Play, Menu, X, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

const EXPERIMENTS = [
  { id: 1, slug: "linux-basics", title: "Linux Commands" },
  { id: 2, slug: "process-management", title: "Process Management" },
  { id: 3, slug: "cpu-scheduling", title: "CPU Scheduling" },
  { id: 4, slug: "inter-process-communication", title: "IPC" },
  { id: 5, slug: "deadlock", title: "Deadlock Detection" },
  { id: 6, slug: "memory-management", title: "Memory Management" },
  { id: 7, slug: "virtual-memory", title: "Virtual Memory" },
  { id: 8, slug: "file-systems", title: "File Systems" },
  { id: 9, slug: "io-management", title: "I/O Management" },
  { id: 10, slug: "disk-scheduling", title: "Disk Scheduling" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const sidebarRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sidebarRef.current) {
      gsap.fromTo(
        sidebarRef.current,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6 }
      );
    }
  }, []);

  // Close sidebar on navigation (mobile)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <button
        className="fixed top-4 left-4 z-50 p-2 bg-elevated border border-dim rounded-md lg:hidden text-primary"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside
        ref={sidebarRef}
        className={cn(
          "fixed top-0 left-0 h-full w-60 bg-surface border-r border-dim flex flex-col z-40 transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Subtle scanline overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: "repeating-linear-gradient(transparent, transparent 2px, #E8EDF5 3px, transparent 3px)",
            backgroundSize: "100% 4px"
          }}
        />
        
        <div className="p-6 flex items-center gap-3 border-b border-dim relative z-10">
          <div className="w-8 h-8 bg-void border border-accent-cyan flex items-center justify-center rounded-sm text-accent-cyan">
            <Terminal size={16} />
          </div>
          <Link href="/" className="font-mono font-bold text-[14px] text-primary tracking-wider hover:text-accent-cyan transition-colors">
            DISK SIM OS
          </Link>
        </div>

        <div className="px-4 py-6 border-b border-dim relative z-10">
          <Link
            href="/simulator"
            className={cn(
              "font-syne text-[13px] font-bold py-3 px-4 flex items-center justify-center gap-2 rounded-md transition-all duration-300 relative overflow-hidden group",
              pathname === "/simulator"
                ? "bg-accent-cyan text-void shadow-[0_0_20px_rgba(0,255,200,0.4)]"
                : "bg-surface border border-accent-cyan text-accent-cyan hover:bg-accent-cyan hover:text-void hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,255,200,0.4)]"
            )}
          >
            <Play size={14} className={cn("transition-colors duration-300", pathname === "/simulator" ? "text-void" : "text-accent-cyan group-hover:text-void")} />
            RUN SIMULATOR
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1 relative z-10">
          <div className="text-[10px] font-mono text-tertiary mb-3 px-4 tracking-widest">EXPERIMENTS</div>
          {EXPERIMENTS.map((exp) => {
            const isActive = pathname === `/experiments/${exp.slug}`;
            return (
              <Link
                key={exp.id}
                href={`/experiments/${exp.slug}`}
                className={cn(
                  "font-syne text-[13px] py-2 px-4 flex items-center gap-3 transition-colors rounded-sm group",
                  isActive
                    ? "text-primary border-l-2 border-accent-cyan bg-accent-cyan/5"
                    : "text-tertiary hover:text-secondary border-l-2 border-transparent hover:border-dim"
                )}
              >
                <span className={cn("font-mono text-[11px]", isActive ? "text-accent-amber" : "text-tertiary group-hover:text-secondary")}>
                  {exp.id.toString().padStart(2, "0")}
                </span>
                {exp.title}
              </Link>
            );
          })}
        </nav>

      </aside>
      
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-void/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

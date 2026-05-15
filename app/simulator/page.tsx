"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Grid3X3 } from "lucide-react";
import { fcfs, sstf, scan, cscan, look, clook, AlgorithmOutput } from "@/lib/diskScheduling";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { cn } from "@/lib/utils";

const ALGORITHMS = [
  { id: "fcfs", name: "FCFS", color: "var(--chart-fcfs)" },
  { id: "sstf", name: "SSTF", color: "var(--chart-sstf)" },
  { id: "scan", name: "SCAN", color: "var(--chart-scan)" },
  { id: "cscan", name: "C-SCAN", color: "var(--chart-cscan)" },
  { id: "look", name: "LOOK", color: "var(--chart-look)" },
  { id: "clook", name: "C-LOOK", color: "var(--chart-clook)" },
];

export default function SimulatorPage() {
  const [diskSize, setDiskSize] = useState(200);
  const [head, setHead] = useState(53);
  const [seekRate, setSeekRate] = useState(5);
  const [queueInput, setQueueInput] = useState("98, 183, 37, 122, 14, 124, 65, 67");
  const [direction, setDirection] = useState<"left" | "right">("right");

  const [activeAlgos, setActiveAlgos] = useState<Set<string>>(new Set(ALGORITHMS.map((a) => a.id)));
  const [activeTab, setActiveTab] = useState<"movement" | "comparison">("movement");
  const [results, setResults] = useState<Record<string, AlgorithmOutput> | null>(null);

  const randomizeQueue = () => {
    const numRequests = Math.floor(Math.random() * 8) + 5; // 5 to 12 requests
    const newQueue = Array.from({ length: numRequests }, () => Math.floor(Math.random() * diskSize));
    setQueueInput(newQueue.join(", "));
  };

  const toggleAlgo = (id: string) => {
    const newSet = new Set(activeAlgos);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setActiveAlgos(newSet);
  };

  const runSimulation = () => {
    const queue = queueInput
      .split(",")
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n));

    const input = { diskSize, head, queue, direction };

    setResults({
      fcfs: fcfs(input),
      sstf: sstf(input),
      scan: scan(input),
      cscan: cscan(input),
      look: look(input),
      clook: clook(input),
    });
  };

  // Format data for LineChart
  const getLineData = () => {
    if (!results) return [];
    
    // Find max path length to know how many time steps
    const maxLen = Math.max(...Object.values(results).map((r) => r.path.length));
    
    const data = [];
    for (let i = 0; i < maxLen; i++) {
      const step: any = { step: i };
      ALGORITHMS.forEach((algo) => {
        if (activeAlgos.has(algo.id) && results[algo.id].path[i] !== undefined) {
          step[algo.id] = results[algo.id].path[i];
        }
      });
      data.push(step);
    }
    return data;
  };

  // Format data for BarChart
  const getBarData = () => {
    if (!results) return [];
    return ALGORITHMS.filter((a) => activeAlgos.has(a.id)).map((algo) => ({
      name: algo.name,
      totalSeekTime: results[algo.id].totalSeekTime,
      color: algo.color,
    }));
  };

  const rankedResults = results
    ? ALGORITHMS.map((a) => ({
        ...a,
        totalSeekTime: results[a.id].totalSeekTime,
      })).sort((a, b) => a.totalSeekTime - b.totalSeekTime)
    : [];

  return (
    <div className="py-12 px-6 flex flex-col lg:flex-row gap-8">
      {/* Left Panel */}
      <div className="w-full lg:w-[400px] shrink-0 space-y-6">
        <div data-gsap="fade-up">
          <Badge className="mb-4">MINI PROJECT 04</Badge>
          <h1 className="font-mono text-[28px] font-bold text-primary">DISK SCHEDULING VISUALIZER</h1>
          <p className="text-secondary mt-1">Seek Time Analyzer — Algorithm Benchmark Engine</p>
        </div>

        <Card data-gsap="fade-up">
          <h2 className="font-syne text-[14px] font-semibold text-accent-cyan mb-4">DISK PARAMETERS</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-[12px] text-tertiary font-syne mb-1">Disk Size</label>
                <Input
                  type="number"
                  value={diskSize}
                  onChange={(e) => setDiskSize(parseInt(e.target.value) || 0)}
                />
              </div>
              <div>
                <label className="block text-[12px] text-tertiary font-syne mb-1">Init Head</label>
                <Input
                  type="number"
                  value={head}
                  onChange={(e) => setHead(parseInt(e.target.value) || 0)}
                />
              </div>
              <div>
                <label className="block text-[12px] text-tertiary font-syne mb-1">Seek Rate (ms)</label>
                <Input
                  type="number"
                  value={seekRate}
                  onChange={(e) => setSeekRate(parseInt(e.target.value) || 0)}
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] text-tertiary font-syne mb-1">Direction (SCAN/LOOK)</label>
              <div className="flex bg-void border border-dim rounded-sm overflow-hidden p-1">
                <button
                  className={cn("flex-1 text-[12px] py-1.5 font-mono transition-colors rounded-sm", direction === "left" ? "bg-accent-cyan/20 text-accent-cyan" : "text-tertiary hover:text-secondary")}
                  onClick={() => setDirection("left")}
                >
                  LEFT
                </button>
                <button
                  className={cn("flex-1 text-[12px] py-1.5 font-mono transition-colors rounded-sm", direction === "right" ? "bg-accent-cyan/20 text-accent-cyan" : "text-tertiary hover:text-secondary")}
                  onClick={() => setDirection("right")}
                >
                  RIGHT
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[12px] text-tertiary font-syne">Request Queue</label>
                <button onClick={randomizeQueue} className="text-[11px] font-mono text-accent-cyan hover:text-accent-amber transition-colors">
                  [RANDOMIZE]
                </button>
              </div>
              <Input
                value={queueInput}
                onChange={(e) => setQueueInput(e.target.value)}
                placeholder="98, 183, 37, 122, 14, 124, 65, 67"
              />
              <p className="text-[12px] text-tertiary mt-2">Enter track numbers separated by commas</p>
            </div>
          </div>
        </Card>

        <Card data-gsap="fade-up">
          <h2 className="font-syne text-[14px] font-semibold text-accent-cyan mb-4">SELECT ALGORITHMS</h2>
          <div className="grid grid-cols-2 gap-3">
            {ALGORITHMS.map((algo) => (
              <button
                key={algo.id}
                onClick={() => toggleAlgo(algo.id)}
                className={cn(
                  "flex items-center gap-2 p-3 border rounded-sm transition-all duration-200 text-left font-mono text-[13px]",
                  activeAlgos.has(algo.id)
                    ? "border-accent-cyan bg-accent-cyan/10 text-primary"
                    : "border-dim text-tertiary hover:border-accent-cyan/50"
                )}
                style={{ borderColor: activeAlgos.has(algo.id) ? algo.color : undefined }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: algo.color }}
                />
                {algo.name}
              </button>
            ))}
          </div>
        </Card>

        <Button className="w-full" onClick={runSimulation} data-gsap="fade-up">
          RUN ALL ALGORITHMS
        </Button>

        {results && (
          <Card data-gsap="fade-up">
            <h2 className="font-syne text-[14px] font-semibold text-accent-cyan mb-4">RESULTS SUMMARY</h2>
            <div className="space-y-2">
              <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 text-[11px] text-tertiary font-mono mb-2 pb-2 border-b border-dim">
                <div>Algorithm</div>
                <div>Head Movement</div>
                <div>Seek Time (ms)</div>
                <div>Rank</div>
              </div>
              {rankedResults.map((algo, idx) => (
                <div
                  key={algo.id}
                  className={cn(
                    "grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center text-[13px] py-1",
                    idx === 0 && "border-l-[3px] border-accent-cyan pl-2 -ml-2"
                  )}
                >
                  <div className="flex items-center gap-2 font-syne">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: algo.color }}
                    />
                    {algo.name}
                  </div>
                  <div className="font-code text-primary">{algo.totalSeekTime}</div>
                  <div className="font-code text-accent-amber">{algo.totalSeekTime * seekRate}</div>
                  <div className="text-tertiary font-mono">#{idx + 1}</div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col gap-6" data-gsap="fade-up">
        {results ? (
          <>
            <div className="flex gap-6 border-b border-dim">
              <button
                className={cn(
                  "pb-3 font-syne text-[14px] font-semibold transition-colors relative",
                  activeTab === "movement" ? "text-primary" : "text-tertiary hover:text-secondary"
                )}
                onClick={() => setActiveTab("movement")}
              >
                HEAD MOVEMENT
                {activeTab === "movement" && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-cyan shadow-[0_1px_8px_rgba(0,255,200,0.5)]" />
                )}
              </button>
              <button
                className={cn(
                  "pb-3 font-syne text-[14px] font-semibold transition-colors relative",
                  activeTab === "comparison" ? "text-primary" : "text-tertiary hover:text-secondary"
                )}
                onClick={() => setActiveTab("comparison")}
              >
                ALGORITHM COMPARISON
                {activeTab === "comparison" && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-cyan shadow-[0_1px_8px_rgba(0,255,200,0.5)]" />
                )}
              </button>
            </div>

            <div className="flex-1 bg-surface border border-dim rounded-sm p-6 relative shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]">
              {activeTab === "movement" ? (
                <div className="h-[420px] w-full">
                  <div className="flex gap-2 mb-4">
                    {ALGORITHMS.filter((a) => activeAlgos.has(a.id)).map((algo) => (
                      <span
                        key={algo.id}
                        className="text-[11px] font-mono px-2 py-1 rounded-sm border border-dim"
                        style={{ color: algo.color, borderColor: `${algo.color}40` }}
                      >
                        {algo.name}
                      </span>
                    ))}
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={getLineData()} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                      <CartesianGrid stroke="#1E2530" strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="step"
                        tick={{ fill: "#4A5568", fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }}
                        tickLine={false}
                        axisLine={{ stroke: "#1E2530" }}
                      />
                      <YAxis
                        domain={[0, diskSize]}
                        tick={{ fill: "#4A5568", fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }}
                        tickLine={false}
                        axisLine={{ stroke: "#1E2530" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#161B22",
                          borderColor: "#1E2530",
                          fontFamily: "var(--font-jetbrains-mono)",
                          fontSize: "12px",
                        }}
                        itemStyle={{ color: "#E8EDF5" }}
                        labelStyle={{ color: "#8892A4", marginBottom: "4px" }}
                      />
                      {ALGORITHMS.map((algo) =>
                        activeAlgos.has(algo.id) ? (
                          <Line
                            key={algo.id}
                            type="linear"
                            dataKey={algo.id}
                            stroke={algo.color}
                            strokeWidth={2}
                            dot={{ r: 3, fill: algo.color }}
                            activeDot={{ r: 5 }}
                            animationDuration={1200}
                            animationEasing="ease-out"
                          />
                        ) : null
                      )}
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[360px] w-full mt-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getBarData()} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                      <CartesianGrid stroke="#1E2530" strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#4A5568", fontFamily: "var(--font-space-mono)", fontSize: 11 }}
                        tickLine={false}
                        axisLine={{ stroke: "#1E2530" }}
                      />
                      <YAxis
                        tick={{ fill: "#4A5568", fontFamily: "var(--font-jetbrains-mono)", fontSize: 11 }}
                        tickLine={false}
                        axisLine={{ stroke: "#1E2530" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#161B22",
                          borderColor: "#1E2530",
                          fontFamily: "var(--font-jetbrains-mono)",
                          fontSize: "12px",
                        }}
                        cursor={{ fill: "rgba(255,255,255,0.02)" }}
                      />
                      <Bar
                        dataKey="totalSeekTime"
                        radius={[3, 3, 0, 0]}
                        animationDuration={800}
                        animationEasing="ease-out"
                      >
                        {getBarData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-dim rounded-sm min-h-[500px]">
            <Grid3X3 size={48} className="text-tertiary/30 mb-4" />
            <p className="font-mono text-tertiary text-[13px] tracking-widest text-center">
              CONFIGURE INPUTS AND RUN SIMULATION
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Cpu, Monitor, Database, Paintbrush, Brain } from "lucide-react";
import { profileData } from "@/data/profile";

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);

  // Tab Icon mapper
  const getTabIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "frontend development":
        return <Monitor size={16} />;
      case "backend & database":
        return <Database size={16} />;
      case "ai & data":
        return <Brain size={16} />;
      case "creative & design":
        return <Paintbrush size={16} />;
      default:
        return <Cpu size={16} />;
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-zinc-950">
      {/* Visual background lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Cpu size={12} />
            Skills & Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            What I Bring To The Table
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
        </div>

        {/* Dynamic Category Selector Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {profileData.skills.map((categoryObj, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all border cursor-pointer ${
                activeTab === index
                  ? "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-400/5"
                  : "bg-zinc-900/40 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-900/60"
              }`}
            >
              {getTabIcon(categoryObj.category)}
              {categoryObj.category}
            </button>
          ))}
        </div>

        {/* Skills Performance Meter Grid */}
        <div className="max-w-3xl mx-auto bg-zinc-900/25 border border-white/5 backdrop-blur-md p-8 rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {profileData.skills[activeTab].skills.map((skill, index) => (
              <div key={index} className="space-y-2 group">
                
                {/* Info Text */}
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-zinc-200 group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs font-medium text-cyan-400 bg-cyan-950/40 border border-cyan-900/30 px-2 py-0.5 rounded-md">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar background */}
                <div className="h-2 w-full bg-zinc-800/70 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-1000 ease-out shadow-sm shadow-cyan-400/30"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

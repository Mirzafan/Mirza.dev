"use client";

import { User, BookOpen } from "lucide-react";
import { profileData } from "@/data/profile";

export default function AboutSection() {
  const { story, stats, education } = profileData.about;

  return (
    <section id="about" className="relative py-24 bg-zinc-950/50">
      {/* Decorative Orbs */}
      <div className="absolute top-[10%] right-[5%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <User size={12} />
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            My Engineering Journey & Background
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Story & Stats */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-zinc-900/30 border border-white/5 backdrop-blur-md p-8 rounded-2xl relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent" />
              <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
                {story}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/20 border border-white/5 p-6 rounded-xl text-center hover:border-cyan-500/25 transition-all group"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-cyan-400 transition-colors mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 mb-2 px-2">
              <BookOpen size={20} className="text-cyan-400" />
              <h3 className="text-lg font-bold text-white tracking-wide">
                Education History
              </h3>
            </div>

            <div className="relative border-l border-zinc-800 ml-4 pl-6 space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="relative group">
                  
                  {/* Timeline Node Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center group-hover:border-cyan-400 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-cyan-400 transition-colors" />
                  </div>

                  <div className="bg-zinc-900/35 border border-white/5 p-6 rounded-xl hover:border-cyan-500/20 transition-all">
                    <div className="flex items-center justify-between gap-4 mb-2 flex-wrap">
                      <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider bg-cyan-950/30 border border-cyan-900/30 px-2.5 py-1 rounded-md">
                        {edu.period}
                      </span>
                    </div>
                    
                    <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {edu.degree}
                    </h4>
                    
                    <p className="text-sm text-zinc-400 font-medium mb-3">
                      {edu.institution}
                    </p>
                    
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {edu.details}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

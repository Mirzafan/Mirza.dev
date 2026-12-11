"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 bg-zinc-950/50">
      {/* Visual background lights */}
      <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase size={12} />
            Professional Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Work & Career Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-zinc-850 space-y-12">
          {profileData.experiences.map((exp, index) => (
            <div key={index} className="relative group">
              
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1 w-7 h-7 rounded-full bg-zinc-950 border-2 border-zinc-800 flex items-center justify-center group-hover:border-cyan-400 transition-colors shadow-md">
                <Briefcase size={12} className="text-zinc-500 group-hover:text-cyan-400 transition-colors" />
              </div>

              {/* Card Container */}
              <div className="bg-zinc-900/30 border border-white/5 p-6 sm:p-8 rounded-2xl backdrop-blur-md hover:border-cyan-500/20 transition-all relative">
                {/* Accent border top line */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent rounded-t-2xl" />

                {/* Header Information */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-zinc-400">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                    <span className="flex items-center gap-1 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-md">
                      <Calendar size={12} className="text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-md">
                      <MapPin size={12} className="text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="list-disc list-outside ml-5 space-y-2 text-sm text-zinc-400 mb-6 leading-relaxed">
                  {exp.description.map((desc, dIdx) => (
                    <li key={dIdx}>{desc}</li>
                  ))}
                </ul>

                {/* Skills/Tools Badges */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs bg-zinc-950 border border-white/5 text-zinc-400 hover:text-cyan-400 px-2.5 py-1 rounded-full hover:border-cyan-900/50 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

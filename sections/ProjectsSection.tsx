"use client";

import { useState } from "react";
import { FolderGit2, Eye } from "lucide-react";
import { Github } from "@/app/components/Icons";
import { profileData } from "@/data/profile";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Web Development", "Machine Learning & AI"];

  const filteredProjects = activeCategory === "All"
    ? profileData.projects
    : profileData.projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 bg-zinc-950">
      {/* Decorative Orbs */}
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <FolderGit2 size={12} />
            My Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Featured Projects & Applications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border cursor-pointer ${
                activeCategory === category
                  ? "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-md shadow-cyan-400/5"
                  : "bg-zinc-900/40 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-900/60"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col bg-zinc-900/20 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md hover:border-cyan-500/20 transition-all duration-300"
            >
              
              {/* Card Thumbnail / Custom Gradient Background */}
              <div
                className="h-48 w-full relative flex items-center justify-center transition-all duration-500 group-hover:scale-102"
                style={{ background: project.image }}
              >
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/20 to-black/10" />

                {/* Grid Dot Overlay */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />

                {/* Category Badge */}
                <span className="absolute top-4 left-4 text-[10px] font-bold tracking-wider uppercase bg-black/60 border border-white/10 px-2.5 py-1 rounded-md text-white">
                  {project.category}
                </span>

                {/* Action links on Hover */}
                <div className="absolute inset-0 bg-zinc-950/75 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-all duration-300 backdrop-blur-sm">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-cyan-400 rounded-full text-black hover:bg-cyan-300 transition-colors shadow-lg"
                      title="Live Demo"
                    >
                      <Eye size={18} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-zinc-900 border border-white/10 rounded-full text-white hover:bg-zinc-800 hover:border-cyan-400 transition-all shadow-lg"
                      title="GitHub Code"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-semibold bg-zinc-950 border border-white/5 text-zinc-400 px-2 py-0.5 rounded-md"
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

"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Terminal, Brain, Layers } from "lucide-react";
import Image from "next/image";
import { profileData } from "@/data/profile";

export default function HeroSection() {
  const { name, titles, subBio } = profileData.personalInfo;
  
  // Custom typing animation hook
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activeTitle = titles[currentTitleIdx];

    if (isDeleting) {
      if (currentText === "") {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
          setTypingSpeed(150);
        }, 500);
      } else {
        timer = setTimeout(() => {
          setCurrentText((prev) => prev.slice(0, -1));
          setTypingSpeed(75);
        }, typingSpeed);
      }
    } else {
      if (currentText === activeTitle) {
        timer = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(75);
        }, 2000);
      } else {
        timer = setTimeout(() => {
          setCurrentText((prev) => activeTitle.slice(0, prev.length + 1));
          setTypingSpeed(150);
        }, typingSpeed);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIdx, titles, typingSpeed]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950"
    >
      {/* 1. Grid Background Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none" />
      
      {/* 2. Radical Ambient Light Gradients */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-cyan-500/15 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[140px] animate-pulse-slow pointer-events-none" />
      
      {/* 3. Subtle horizontal overlay divider line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Text Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Open to Projects & Collaboration
          </div>

          <h2 className="text-zinc-400 text-lg md:text-xl font-medium tracking-wide mb-3">
            Hello, I am
          </h2>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
            {name}
          </h1>

          {/* Typing Role Header */}
          <div className="h-10 md:h-12 flex items-center mb-6">
            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {currentText}
            </span>
            <span className="w-1.5 h-6 md:h-8 bg-cyan-400 ml-1 animate-pulse" />
          </div>

          <p className="text-base sm:text-lg text-zinc-400 max-w-xl mb-8 leading-relaxed">
            {subBio}
          </p>

          {/* Action Callouts */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-400 hover:bg-cyan-300 text-black font-semibold rounded-full transition-all shadow-lg shadow-cyan-400/10 group cursor-pointer"
            >
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white font-semibold rounded-full transition-all cursor-pointer"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right Floating Visual Column */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          
          {/* Main Floating Orb Card */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-md flex items-center justify-center p-4 animate-float shadow-2xl">
            
            {/* Visual Design Elements inside the card */}
            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />
            
            {/* Overlay icons */}
            <div className="absolute top-6 left-6 w-10 h-10 rounded-xl bg-zinc-950/80 border border-white/5 flex items-center justify-center text-cyan-400 shadow-md z-20">
              <Terminal size={20} />
            </div>
            
            <div className="absolute bottom-6 right-6 w-10 h-10 rounded-xl bg-zinc-950/80 border border-white/5 flex items-center justify-center text-pink-400 shadow-md z-20">
              <Brain size={20} />
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 blur-xl pointer-events-none" />

            {/* Profile Photo Display */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 group shadow-lg">
              {profileData.personalInfo.avatarUrl ? (
                <Image
                  src={profileData.personalInfo.avatarUrl}
                  alt={name}
                  width={400}
                  height={400}
                  priority
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-zinc-950/60 flex flex-col items-center justify-center text-center p-6">
                  <Layers size={40} className="text-cyan-400 mb-4 animate-bounce" />
                  <span className="text-white font-bold text-lg mb-1">Creative Coder</span>
                  <span className="text-zinc-400 text-xs">Full-Stack & AI/ML</span>
                </div>
              )}
            </div>

            {/* Back Floating elements */}
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/20 animate-float-delayed blur-sm" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-cyan-500/10 border border-cyan-500/20 animate-float blur-sm" />
          </div>

        </div>

      </div>
    </section>
  );
}

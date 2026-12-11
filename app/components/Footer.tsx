"use client";

import { ArrowUp, Mail } from "lucide-react";
import { Github, Linkedin, Instagram, Twitter, Facebook } from "@/app/components/Icons";
import { profileData } from "@/data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-zinc-950 border-t border-white/5 py-12 mt-auto">
      {/* Visual Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-cyan-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        
        {/* Info Column */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-white mb-2"
          >
            {profileData.personalInfo.firstName}
            <span className="text-cyan-400">.dev</span>
          </a>
          <p className="text-sm text-zinc-400 max-w-sm">
            {profileData.personalInfo.bio}
          </p>
        </div>

        {/* Socials & Top Column */}
        <div className="flex flex-col items-center md:items-end gap-4">
          
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href={profileData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 hover:bg-zinc-900/50 transition-all"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={profileData.personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 hover:bg-zinc-900/50 transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profileData.personalInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 hover:bg-zinc-900/50 transition-all"
              aria-label="Instagram Profile"
            >
              <Instagram size={20} />
            </a>
            <a
              href={profileData.personalInfo.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 hover:bg-zinc-900/50 transition-all"
              title="X Profile"
              aria-label="X (Twitter) Profile"
            >
              <Twitter size={20} />
            </a>
            <a
              href={profileData.personalInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 hover:bg-zinc-900/50 transition-all"
              title="Facebook Profile"
              aria-label="Facebook Profile"
            >
              <Facebook size={20} />
            </a>
            <a
              href={`mailto:${profileData.personalInfo.email}`}
              className="p-2 rounded-full bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 hover:bg-zinc-900/50 transition-all"
              aria-label="Send Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Copyright and Back-to-Top */}
          <div className="flex items-center gap-6">
            <span className="text-xs text-zinc-500">
              &copy; {currentYear} {profileData.personalInfo.name}. All rights reserved.
            </span>
            <button
              onClick={handleScrollToTop}
              className="p-2 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
              title="Back to Top"
              aria-label="Scroll to Top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section tracking for active highlights
      const sections = ["home", "about", "skills", "experience", "projects", "certificates", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menus = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Certificates", href: "#certificates", id: "certificates" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-zinc-950/75 border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight text-white group"
        >
          {profileData.personalInfo.firstName}
          <span className="text-cyan-400 group-hover:text-blue-400 transition-colors">
            .dev
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menus.map((menu) => (
            <a
              key={menu.name}
              href={menu.href}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                activeSection === menu.id ? "text-cyan-400" : "text-zinc-400"
              }`}
            >
              {menu.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black bg-cyan-400 rounded-full hover:bg-cyan-300 transition-all shadow-md shadow-cyan-400/20"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-zinc-950/95 border-b border-white/5 backdrop-blur-lg px-6 py-4 flex flex-col gap-4">
          {menus.map((menu) => (
            <a
              key={menu.name}
              href={menu.href}
              className={`text-base font-medium py-2 border-b border-white/5 transition-colors ${
                activeSection === menu.id ? "text-cyan-400" : "text-zinc-400"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {menu.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3 text-sm font-semibold text-black bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
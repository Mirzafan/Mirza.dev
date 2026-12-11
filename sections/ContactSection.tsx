"use client";

import { useState } from "react";
import { Mail, MapPin, Send, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";
import { Github, Linkedin, Instagram, Twitter, Facebook } from "@/app/components/Icons";
import { profileData } from "@/data/profile";

export default function ContactSection() {
  const { email, location, github, linkedin, instagram, twitter, facebook } = profileData.personalInfo;

  // Form states
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    setStatus("loading");

    // Simulate sending email API delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-zinc-950">
      {/* Background Grids & Orbs */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquare size={12} />
            Connect
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let&apos;s Collaborate On Something Big
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left: Contact Info Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-zinc-900/30 border border-white/5 p-8 rounded-2xl backdrop-blur-md space-y-8 flex-grow">
              <h3 className="text-xl font-bold text-white mb-2">
                Contact Details
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Have a project idea, collaboration inquiry, or just want to say hello? Drop me a message, and I&apos;ll get back to you within 24 hours.
              </p>

              <div className="space-y-4">
                
                {/* Email Item */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-center text-cyan-400">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-xs text-zinc-500">Email Me</span>
                    <a
                      href={`mailto:${email}`}
                      className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-white/5 flex items-center justify-center text-cyan-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="block text-xs text-zinc-500">Location</span>
                    <span className="text-sm font-semibold text-white">
                      {location}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Panel */}
            <div className="bg-zinc-900/30 border border-white/5 p-6 rounded-2xl backdrop-blur-md flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Follow My Repositories & Profiles
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow flex-1 min-w-[90px] flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-950 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 transition-all text-xs font-bold"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow flex-1 min-w-[90px] flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-950 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 transition-all text-xs font-bold"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow flex-1 min-w-[90px] flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-950 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 transition-all text-xs font-bold"
                >
                  <Instagram size={16} />
                  Instagram
                </a>
                <a
                  href={twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow flex-1 min-w-[90px] flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-950 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 transition-all text-xs font-bold"
                  title="X (Twitter)"
                >
                  <Twitter size={16} />
                  X
                </a>
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow flex-1 min-w-[90px] flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-950 border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-400 transition-all text-xs font-bold"
                  title="Facebook"
                >
                  <Facebook size={16} />
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-zinc-900/30 border border-white/5 p-8 rounded-2xl backdrop-blur-md flex flex-col relative">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent rounded-t-2xl" />

            {status === "success" ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center p-8">
                <CheckCircle size={56} className="text-cyan-400 mb-4 animate-bounce" />
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-zinc-450 text-sm max-w-sm">
                  Thank you for reaching out, Muhammad Mirza Fanani has received your note and will contact you shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-6 py-2 bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-bold rounded-lg uppercase tracking-wider cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">Send a Message</h3>
                  
                  {status === "error" && (
                    <div className="flex items-center gap-2 p-3 bg-red-950/40 border border-red-900/30 rounded-xl text-red-400 text-xs font-medium">
                      <AlertCircle size={16} />
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-semibold text-zinc-400">
                        Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-semibold text-zinc-400">
                        Email Address <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="text-xs font-semibold text-zinc-400">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      placeholder="Project Discussion"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-xs font-semibold text-zinc-400">
                      Message <span className="text-cyan-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                      placeholder="Hi Mirza, I'd love to chat about..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full mt-6 inline-flex items-center justify-center gap-2 py-3 bg-cyan-400 hover:bg-cyan-300 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-black font-semibold rounded-xl transition-all shadow-lg shadow-cyan-400/10 cursor-pointer"
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}

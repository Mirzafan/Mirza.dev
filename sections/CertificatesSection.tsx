"use client";

import { Award, ExternalLink, Calendar } from "lucide-react";
import { profileData } from "@/data/profile";

export default function CertificatesSection() {
  return (
    <section id="certificates" className="relative py-24 bg-zinc-950/50">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[30%] left-[20%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Award size={12} />
            Certifications
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Licenses & Credentials
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mt-4" />
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {profileData.certificates.map((certificate, index) => (
            <div
              key={index}
              className="group flex items-start gap-4 p-6 bg-zinc-900/30 border border-white/5 rounded-2xl hover:border-cyan-500/20 transition-all backdrop-blur-md relative"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-cyan-500/5 via-transparent to-transparent rounded-t-2xl" />

              {/* Award Icon Container */}
              <div className="p-3 bg-zinc-950 border border-white/5 text-cyan-400 rounded-xl group-hover:bg-cyan-950/40 group-hover:border-cyan-900/40 transition-all shrink-0">
                <Award size={24} className="group-hover:scale-110 transition-transform" />
              </div>

              {/* Text Info */}
              <div className="flex-grow space-y-1">
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {certificate.title}
                </h3>
                
                <p className="text-sm font-semibold text-zinc-400">
                  {certificate.issuer}
                </p>

                <div className="flex items-center gap-4 pt-2">
                  <span className="flex items-center gap-1 text-xs text-zinc-500">
                    <Calendar size={12} className="text-cyan-400" />
                    {certificate.date}
                  </span>

                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold group/link"
                    >
                      Verify
                      <ExternalLink size={10} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

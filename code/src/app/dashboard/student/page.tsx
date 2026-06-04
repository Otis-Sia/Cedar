"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

export default function StudentDashboard() {
  const sections = [
    {
      id: "identity",
      title: "Identity & Contacts",
      description: "Personal branding, social handles, and contact points.",
      icon: "person",
      status: "Completed",
      action: "edit"
    },
    {
      id: "summary",
      title: "Professional Summary",
      description: "A high-impact elevator pitch for your career journey.",
      icon: "description",
      status: "Not Started",
      action: "start"
    },
    {
      id: "projects",
      title: "Work Samples & Projects",
      description: "The heart of your portfolio. Upload your best work.",
      icon: "collections",
      status: "33% Done",
      progress: 33,
      action: "continue"
    },
    {
      id: "experience",
      title: "Work Experience",
      description: "Chronological history of your professional roles.",
      icon: "work",
      status: "Empty",
      action: "add"
    },
    {
      id: "education",
      title: "Education",
      description: "Degrees, certifications, and academic milestones.",
      icon: "school",
      status: "Empty",
      action: "add"
    },
    {
      id: "skills",
      title: "Skills & Tools",
      description: "Tag your expertise and the software you master.",
      icon: "handyman",
      status: "Empty",
      action: "add"
    },
    {
      id: "about",
      title: "About",
      description: "Showcase your personality, hobbies, and vision.",
      icon: "face",
      status: "Not Started",
      action: "start"
    },
    {
      id: "testimonials",
      title: "Testimonials",
      description: "Build trust with endorsements from peers and clients.",
      icon: "format_quote",
      status: "Empty",
      action: "add"
    },
    {
      id: "contact",
      title: "Contact & Availability",
      description: "Define how and when you want to be reached.",
      icon: "event_available",
      status: "Empty",
      action: "add"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 md:px-12 py-12">
      <header className="mb-12">
        <h1 className="font-headline text-3xl md:text-4xl text-cedar-midnight font-bold mb-2">Build your showcase</h1>
        <p className="font-body text-cedar-slate text-base md:text-lg">
          Complete these sections to launch your professional portfolio. We&apos;ve optimized the flow for maximum creative impact.
        </p>
      </header>

      {/* Section Completion List */}
      <div className="space-y-4">
        {sections.map((section, index) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group bg-white border border-black/5 p-6 rounded-2xl hover:shadow-[0_4px_20px_rgba(27,48,34,0.08)] hover:border-cedar-forest/20 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0"
          >
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-cedar-alabaster flex items-center justify-center text-cedar-forest shrink-0">
                <span className="material-symbols-outlined">{section.icon}</span>
              </div>
              <div>
                <h3 className="font-headline text-xl text-cedar-midnight font-bold">{section.title}</h3>
                <p className="text-cedar-slate font-body text-sm mt-1">{section.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-end mt-2 md:mt-0">
              {section.status === "Completed" && (
                <span className="text-cedar-forest font-bold text-xs uppercase tracking-wider bg-cedar-forest/10 px-3 py-1 rounded-full">
                  Completed
                </span>
              )}
              
              {section.status === "Not Started" && (
                <span className="text-cedar-slate font-bold text-xs uppercase tracking-wider bg-cedar-alabaster border border-black/5 px-3 py-1 rounded-full">
                  Not Started
                </span>
              )}

              {section.progress !== undefined && (
                <>
                  <div className="w-24 h-2 bg-cedar-alabaster rounded-full overflow-hidden border border-black/5 hidden sm:block">
                    <div className="h-full bg-cedar-forest" style={{ width: `${section.progress}%` }}></div>
                  </div>
                  <span className="text-cedar-slate font-bold text-xs tracking-wider uppercase">
                    {section.status}
                  </span>
                </>
              )}

              {section.action === "edit" && (
                <button className="text-cedar-forest hover:bg-cedar-forest/10 p-2 rounded-full transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
              )}

              {section.action === "start" && (
                <button className="bg-cedar-forest text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-cedar-forest-dark transition-all shadow-sm">
                  Start
                </button>
              )}

              {section.action === "continue" && (
                <button className="text-cedar-forest hover:bg-cedar-forest/10 p-2 rounded-full transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              )}

              {section.action === "add" && (
                <button className="text-cedar-forest hover:bg-cedar-forest/10 p-2 rounded-full transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">add</span>
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 md:p-10 bg-cedar-forest text-white rounded-3xl relative overflow-hidden shadow-lg">
        <div className="relative z-10">
          <h2 className="font-headline text-3xl font-bold mb-4">Ready to go live?</h2>
          <p className="font-body text-white/80 text-base md:text-lg mb-8 max-w-lg">
            Your portfolio is almost complete. Preview your showcase to see how employers will view your creative work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-cedar-forest px-8 py-4 rounded-xl font-bold text-sm hover:bg-cedar-alabaster transition-all flex items-center justify-center gap-2 shadow-sm">
              <span className="material-symbols-outlined">visibility</span>
              Preview Showcase
            </button>
            <button className="border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-white/10 transition-all flex items-center justify-center">
              Copy Link
            </button>
          </div>
        </div>
        
        {/* Abstract Background Pattern */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cedar-bronze/20 rounded-full blur-2xl -ml-20 -mb-20"></div>
      </div>
    </div>
  );
}

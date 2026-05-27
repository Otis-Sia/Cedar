"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { DBTemplate } from "@/services/template.service";

export default function TemplateGallery({ templates }: { templates: DBTemplate[] }) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<"all" | "free" | "premium">("all");
  const [selectedTemplate, setSelectedTemplate] = useState<DBTemplate | null>(null);

  const filteredTemplates = useMemo(
    () => templates.filter((template) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "free") return !template.is_premium;
      if (activeFilter === "premium") return template.is_premium;
      return true;
    }),
    [activeFilter, templates]
  );

  const handleUseTemplate = (template: DBTemplate) => {
    localStorage.setItem("cedar:selected-template-id", template.id);
    localStorage.setItem("cedar:selected-template-label", template.name);
    // Backward compatibility for existing builder logic if it uses categories
    localStorage.setItem("cedar:selected-template", template.name.toLowerCase().replace(/\s+/g, "-"));
    router.push("/dashboard/portfolio-builder");
  };

  return (
    <section className="max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/5 text-cedar-bronze text-[10px] font-bold uppercase tracking-[0.3em] mb-4">
            Curated Designs
          </span>
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-cedar-midnight">
            Choose your template
          </h1>
          <p className="text-cedar-slate mt-4 max-w-2xl leading-relaxed">
            Select a foundation for your portfolio. Each template is meticulously crafted to showcase your unique professional story.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {(["all", "free", "premium"] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${
                activeFilter === filter 
                  ? "bg-cedar-forest text-white border-cedar-forest shadow-md" 
                  : "bg-white text-cedar-slate border-black/5 hover:text-cedar-midnight hover:border-black/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filteredTemplates.length === 0 ? (
        <div className="bg-white rounded-[28px] border border-black/5 p-12 text-center">
          <p className="text-cedar-slate font-medium">No templates found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {filteredTemplates.map((template, index) => (
            <article
              key={template.id}
              className={`group overflow-hidden rounded-[28px] bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 ${
                index === 0 && filteredTemplates.length > 2 ? "xl:col-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden ${index === 0 && filteredTemplates.length > 2 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                {template.image_url ? (
                  <Image
                    src={template.image_url}
                    alt={`${template.name} template preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index === 0}
                    className="object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-cedar-alabaster flex items-center justify-center">
                    <span className="text-cedar-slate/30 text-xs font-bold uppercase tracking-widest">No Preview</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-cedar-midnight/70 via-transparent to-transparent" />
                <div className={`absolute left-5 top-5 inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] ${
                  template.is_premium ? "bg-cedar-bronze text-white" : "bg-white/90 text-cedar-forest"
                }`}>
                  {template.is_premium ? "Premium" : "Standard"}
                </div>
              </div>

              <div className="p-6 md:p-7 flex flex-col gap-5">
                <div>
                  <h2 className="font-headline text-2xl font-bold text-cedar-midnight mb-2">
                    {template.name}
                  </h2>
                  <p className="text-cedar-slate text-sm leading-relaxed line-clamp-2">
                    {template.description || "A clean and professional layout for your portfolio."}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => handleUseTemplate(template)}
                    className="flex-1 rounded-2xl bg-cedar-forest px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-cedar-forest-dark"
                  >
                    Use in Builder
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(template)}
                    className="flex-1 rounded-2xl border border-black/10 px-5 py-3.5 text-sm font-semibold text-cedar-midnight transition-all hover:bg-cedar-alabaster"
                  >
                    Preview
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedTemplate && (
        <div className="fixed inset-0 z-[200] bg-cedar-midnight/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8">
          <button
            type="button"
            onClick={() => setSelectedTemplate(null)}
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Close preview"
          >
            <span className="material-symbols-outlined text-white text-2xl">close</span>
          </button>
          <div className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="bg-cedar-alabaster flex items-center gap-2 px-5 py-3 border-b border-black/5">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
              <span className="ml-4 text-xs text-cedar-slate font-medium">
                cedar.portfolio/preview/{selectedTemplate.id}
              </span>
            </div>
            <div className="relative overflow-y-auto max-h-[80vh]">
              {selectedTemplate.image_url ? (
                <img
                  src={selectedTemplate.image_url}
                  alt={`${selectedTemplate.name} preview`}
                  className="w-full h-auto"
                />
              ) : (
                <div className="p-20 text-center text-cedar-slate">No preview image available.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

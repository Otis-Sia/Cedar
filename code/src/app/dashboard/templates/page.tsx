import React from "react";
import { getTemplates } from "@/services/template.service";
import TemplateGallery from "@/components/dashboard/TemplateGallery";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const { data: templates = [] } = await getTemplates();

  return (
    <main className="px-4 sm:px-6 md:px-10 lg:px-12 py-8 md:py-10 bg-cedar-alabaster min-h-full">
      <TemplateGallery templates={templates} />
    </main>
  );
}

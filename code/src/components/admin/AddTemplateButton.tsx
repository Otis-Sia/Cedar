"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import AddTemplateModal from "./AddTemplateModal";

export default function AddTemplateButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition-all hover:bg-black/80"
      >
        <Plus size={18} />
        <span>New Template</span>
      </button>

      <AddTemplateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

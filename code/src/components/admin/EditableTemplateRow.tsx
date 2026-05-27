"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Template = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  is_premium: boolean;
  created_at: string | null;
};

export default function EditableTemplateRow({ template }: { template: Template }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState({
    name: template.name,
    description: template.description ?? "",
    image_url: template.image_url ?? "",
    is_premium: template.is_premium,
  });
  const router = useRouter();

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/admin/templates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: template.id,
          ...editData,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.error || "Failed to update template");
      } else {
        setIsEditing(false);
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  if (isEditing) {
    return (
      <tr className="align-top border-b border-black/5 last:border-0 bg-black/[0.01]">
        <td className="px-5 py-4 text-sm">
          <input
            type="text"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            className="w-full rounded-lg border border-black/10 bg-white px-2 py-1 text-xs"
          />
        </td>
        <td className="px-5 py-4 text-sm">
          <textarea
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            className="w-full rounded-lg border border-black/10 bg-white px-2 py-1 text-xs"
            rows={2}
          />
        </td>
        <td className="px-5 py-4 text-sm">
          <input
            type="text"
            value={editData.image_url}
            onChange={(e) => setEditData({ ...editData, image_url: e.target.value })}
            className="w-full rounded-lg border border-black/10 bg-white px-2 py-1 text-xs"
            placeholder="Image URL"
          />
        </td>
        <td className="px-5 py-4 text-sm">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={editData.is_premium}
              onChange={(e) => setEditData({ ...editData, is_premium: e.target.checked })}
              className="rounded border-black/10"
              id={`premium-${template.id}`}
            />
            <label htmlFor={`premium-${template.id}`} className="text-xs">Premium</label>
          </div>
        </td>
        <td className="px-5 py-4 text-sm text-[#6f685d]">
          {template.created_at ? new Date(template.created_at).toLocaleDateString() : "-"}
        </td>
        <td className="px-5 py-4 text-sm space-x-2 whitespace-nowrap">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white transition-all hover:bg-black/80 disabled:opacity-50"
          >
            {isSaving ? "..." : "Save"}
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#111111] transition-all hover:bg-black/5"
          >
            Cancel
          </button>
        </td>
      </tr>
    );
  }

  return (
    <tr className="align-top border-b border-black/5 last:border-0 hover:bg-black/[0.01] transition-colors">
      <td className="px-5 py-4 text-sm font-medium text-[#111111]">{template.name}</td>
      <td className="px-5 py-4 text-sm text-[#6f685d] max-w-xs truncate">{template.description ?? "-"}</td>
      <td className="px-5 py-4 text-sm">
        {template.image_url ? (
          <img src={template.image_url} alt={template.name} className="h-10 w-16 object-cover rounded border border-black/5" />
        ) : (
          <span className="text-[#6f685d]">-</span>
        )}
      </td>
      <td className="px-5 py-4 text-sm">
        <span className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${
          template.is_premium ? "bg-cedar-forest/10 text-cedar-forest" : "bg-black/5 text-cedar-slate"
        }`}>
          {template.is_premium ? "Premium" : "Free"}
        </span>
      </td>
      <td className="px-5 py-4 text-sm text-[#6f685d]">
        {template.created_at ? new Date(template.created_at).toLocaleDateString() : "-"}
      </td>
      <td className="px-5 py-4 text-sm">
        <button
          onClick={() => setIsEditing(true)}
          className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#111111] transition-all hover:bg-black hover:text-white"
        >
          Edit
        </button>
      </td>
    </tr>
  );
}

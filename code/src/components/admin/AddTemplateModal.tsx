"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { X, Code, FileText, ImageIcon, Upload, FileCode, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";
import { v4 as uuidv4 } from "uuid";

type Tab = "general" | "code" | "assets";

export default function AddTemplateModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<Tab>("general");
  const [isSaving, setIsSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image_url: "",
    is_premium: false,
    html: "",
    css: "",
    ts: "",
  });

  const [files, setFiles] = useState<{ name: string; url: string; size: number; type: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewInputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isPreview = false) => {
    const uploadedFiles = e.target.files;
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    if (!supabase) {
      alert("Supabase not configured");
      return;
    }

    setUploadProgress(0);
    const totalFiles = uploadedFiles.length;
    let completed = 0;

    for (let i = 0; i < totalFiles; i++) {
      const file = uploadedFiles[i];
      const fileExt = file.name.split(".").pop();
      const fileName = `${uuidv4()}.${fileExt}`;
      const filePath = fileName;

      // Use server-side admin upload API to bypass RLS
      const formDataUpload = new FormData();
      formDataUpload.append("file", file);
      formDataUpload.append("bucket", "Templates");
      formDataUpload.append("path", filePath);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formDataUpload,
      });

      if (!response.ok) {
        const errData = await response.json();
        alert(`Upload failed: ${errData.error}`);
        continue;
      }

      const { url: publicUrl } = await response.json();

      if (isPreview) {
        setFormData(prev => ({ ...prev, image_url: publicUrl }));
      } else {
        setFiles(prev => [...prev, {
          name: file.name,
          url: publicUrl,
          size: file.size,
          type: file.type
        }]);
      }
      
      completed++;
      setUploadProgress(Math.round((completed / totalFiles) * 100));
    }

    setTimeout(() => setUploadProgress(null), 1000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    setIsSaving(true);
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        image_url: formData.image_url,
        is_premium: formData.is_premium,
        default_config: {
          source: {
            html: formData.html,
            css: formData.css,
            ts: formData.ts,
          },
          assets: files,
        }
      };

      const response = await fetch("/api/admin/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        alert(data.error || "Failed to create template");
      } else {
        onClose();
        resetForm();
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      image_url: "",
      is_premium: false,
      html: "",
      css: "",
      ts: "",
    });
    setFiles([]);
    setActiveTab("general");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[32px] bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-black/5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#111111]">Multimodal Template Studio</h2>
            <p className="text-sm text-[#6f685d]">Build, code, and deploy template foundations.</p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-black/5 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex px-8 border-b border-black/5 bg-[#f9f7f2]/50">
          {[
            { id: "general", label: "General", icon: FileText },
            { id: "code", label: "Source Code", icon: Code },
            { id: "assets", label: "Assets & Files", icon: Upload },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-all border-b-2 ${
                activeTab === tab.id
                  ? "border-black text-black"
                  : "border-transparent text-[#6f685d] hover:text-black"
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <form id="template-form" onSubmit={handleSave} className="space-y-6">
            {activeTab === "general" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6f685d] mb-2">Template Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-2xl border border-black/10 bg-[#f9f7f2] px-4 py-3 text-sm focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all"
                      placeholder="e.g. Neo-Brutalist Portfolio"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6f685d] mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full rounded-2xl border border-black/10 bg-[#f9f7f2] px-4 py-3 text-sm focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all"
                      placeholder="Describe the aesthetic and target audience..."
                      rows={4}
                    />
                  </div>

                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-black/[0.02] border border-black/5">
                    <input
                      type="checkbox"
                      id="is_premium_new"
                      checked={formData.is_premium}
                      onChange={(e) => setFormData({ ...formData, is_premium: e.target.checked })}
                      className="w-5 h-5 rounded-lg border-black/10 text-black focus:ring-0"
                    />
                    <label htmlFor="is_premium_new" className="text-sm font-bold text-[#111111] cursor-pointer">
                      Mark as Premium Template
                    </label>
                  </div>
                </div>

                <div className="space-y-5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6f685d]">Preview Image</label>
                  <div 
                    onClick={() => previewInputRef.current?.click()}
                    className="aspect-video rounded-3xl border-2 border-dashed border-black/10 bg-[#f9f7f2] flex flex-col items-center justify-center cursor-pointer hover:border-black/20 hover:bg-black/[0.01] transition-all overflow-hidden relative group"
                  >
                    {formData.image_url ? (
                      <>
                        <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <p className="text-white text-xs font-bold uppercase tracking-widest">Change Image</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <ImageIcon size={32} className="text-black/20 mb-3" />
                        <p className="text-xs font-bold text-[#6f685d] uppercase tracking-widest">Upload Preview</p>
                      </>
                    )}
                    <input 
                      type="file" 
                      ref={previewInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={(e) => handleFileUpload(e, true)} 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#6f685d] mb-2">Or Image URL</label>
                    <input
                      type="text"
                      value={formData.image_url}
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      className="w-full rounded-xl border border-black/10 bg-[#f9f7f2] px-4 py-2 text-xs focus:border-black outline-none transition-all"
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "code" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-orange-400" />
                      <label className="text-xs font-bold uppercase tracking-wider text-[#6f685d]">HTML Structure</label>
                    </div>
                    <textarea
                      value={formData.html}
                      onChange={(e) => setFormData({ ...formData, html: e.target.value })}
                      className="w-full h-48 rounded-2xl border border-black/10 bg-[#1e1e1e] px-5 py-4 text-sm font-mono text-gray-300 focus:ring-2 focus:ring-orange-400/20 focus:border-orange-400/50 outline-none transition-all"
                      placeholder="<div>...</div>"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-blue-400" />
                        <label className="text-xs font-bold uppercase tracking-wider text-[#6f685d]">Styles (CSS)</label>
                      </div>
                      <textarea
                        value={formData.css}
                        onChange={(e) => setFormData({ ...formData, css: e.target.value })}
                        className="w-full h-64 rounded-2xl border border-black/10 bg-[#1e1e1e] px-5 py-4 text-sm font-mono text-gray-300 focus:ring-2 focus:ring-blue-400/20 focus:border-blue-400/50 outline-none transition-all"
                        placeholder=".template-root { ... }"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-yellow-400" />
                        <label className="text-xs font-bold uppercase tracking-wider text-[#6f685d]">Logic (TS/JS)</label>
                      </div>
                      <textarea
                        value={formData.ts}
                        onChange={(e) => setFormData({ ...formData, ts: e.target.value })}
                        className="w-full h-64 rounded-2xl border border-black/10 bg-[#1e1e1e] px-5 py-4 text-sm font-mono text-gray-300 focus:ring-2 focus:ring-yellow-400/20 focus:border-yellow-400/50 outline-none transition-all"
                        placeholder="export default function Init() { ... }"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "assets" && (
              <div className="space-y-6">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-12 rounded-[32px] border-2 border-dashed border-black/10 bg-[#f9f7f2] flex flex-col items-center justify-center cursor-pointer hover:border-black/20 hover:bg-black/[0.01] transition-all group"
                >
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Upload size={24} className="text-cedar-forest" />
                  </div>
                  <h3 className="text-lg font-bold text-cedar-midnight">Drop assets here</h3>
                  <p className="text-sm text-cedar-slate mt-1">Upload images, icons, or JSON configs.</p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    multiple 
                    onChange={(e) => handleFileUpload(e)} 
                  />
                </div>

                {uploadProgress !== null && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#6f685d]">
                      <span>Uploading Assets...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden">
                      <div className="h-full bg-black transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {files.map((file, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-black/5 bg-white shadow-sm">
                      <div className="w-10 h-10 rounded-xl bg-cedar-alabaster flex items-center justify-center shrink-0">
                        <FileCode size={20} className="text-cedar-forest" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#111111] truncate">{file.name}</p>
                        <p className="text-[10px] text-[#6f685d] uppercase font-semibold">{(file.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setFiles(prev => prev.filter((_, idx) => idx !== i))}
                        className="text-[#6f685d] hover:text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-black/5 bg-[#f9f7f2]/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {activeTab !== "general" && (
              <button 
                onClick={() => setActiveTab("general")}
                className="text-xs font-bold uppercase tracking-widest text-[#6f685d] hover:text-black transition-colors"
              >
                Back to General
              </button>
            )}
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-full border border-black/10 text-sm font-bold text-[#111111] hover:bg-black/5 transition-all"
            >
              Discard
            </button>
            <button
              form="template-form"
              type="submit"
              disabled={isSaving}
              className="px-8 py-3 rounded-full bg-black text-sm font-bold text-white hover:bg-black/80 disabled:opacity-50 flex items-center gap-2 transition-all shadow-lg"
            >
              {isSaving ? "Publishing..." : (
                <>
                  <CheckCircle2 size={18} />
                  <span>Publish Template</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Image from "next/image";

export default function BusinessDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 md:px-12 md:py-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="font-headline text-3xl md:text-4xl text-cedar-midnight font-bold mb-2">Business Management</h1>
          <p className="font-body text-cedar-slate text-base md:text-lg max-w-2xl">
            Refine your brand identity and organize your creative assets for global distribution.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="px-6 py-3 border border-black/5 bg-white text-cedar-midnight rounded-xl font-bold text-sm hover:shadow-sm transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">visibility</span>
            Preview Profile
          </button>
          <button className="px-6 py-3 bg-cedar-forest text-white rounded-xl font-bold text-sm hover:bg-cedar-forest-dark shadow-sm transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">save</span>
            Save Changes
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        
        {/* Profile Form Section (Spans 2 columns) */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <div className="bg-white border border-black/5 p-6 md:p-8 rounded-3xl shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-cedar-forest">
              <span className="material-symbols-outlined">badge</span>
              <h2 className="font-headline text-xl md:text-2xl font-bold text-cedar-midnight">Business Profile Details</h2>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-bold text-sm text-cedar-midnight">Legal Entity Name</label>
                  <input 
                    className="w-full px-4 py-3 bg-white border border-black/5 rounded-xl focus:ring-2 focus:ring-cedar-forest/20 focus:border-cedar-forest outline-none transition-all text-sm font-body" 
                    type="text" 
                    defaultValue="Studio Aurora Creative"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-bold text-sm text-cedar-midnight">Public Brand Name</label>
                  <input 
                    className="w-full px-4 py-3 bg-white border border-black/5 rounded-xl focus:ring-2 focus:ring-cedar-forest/20 focus:border-cedar-forest outline-none transition-all text-sm font-body" 
                    type="text" 
                    placeholder="e.g. Aurora"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="font-bold text-sm text-cedar-midnight">Mission Statement</label>
                <textarea 
                  className="w-full px-4 py-3 bg-white border border-black/5 rounded-xl focus:ring-2 focus:ring-cedar-forest/20 focus:border-cedar-forest outline-none transition-all text-sm font-body resize-none" 
                  rows={3}
                  defaultValue="Crafting digital experiences that prioritize human connection through minimal design and innovative technology."
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="font-bold text-sm text-cedar-midnight">Primary Category</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3 bg-white border border-black/5 rounded-xl focus:ring-2 focus:ring-cedar-forest/20 focus:border-cedar-forest outline-none transition-all appearance-none text-sm font-body">
                      <option>Design Studio</option>
                      <option>Software Agency</option>
                      <option>Consultancy</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-cedar-slate pointer-events-none">expand_more</span>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="font-bold text-sm text-cedar-midnight">Website URL</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-4 bg-cedar-alabaster border border-r-0 border-black/5 rounded-l-xl text-cedar-slate text-xs font-bold uppercase tracking-wider">
                      https://
                    </span>
                    <input 
                      className="w-full px-4 py-3 bg-white border border-black/5 rounded-r-xl focus:ring-2 focus:ring-cedar-forest/20 focus:border-cedar-forest outline-none transition-all text-sm font-body" 
                      type="text" 
                      defaultValue="studioaurora.io"
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Asset Manager Preview Section */}
          <div className="bg-white border border-black/5 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 md:p-8 border-b border-black/5 flex justify-between items-center bg-cedar-alabaster/50">
              <div className="flex items-center gap-2 text-cedar-forest">
                <span className="material-symbols-outlined">folder_open</span>
                <h2 className="font-headline text-xl font-bold text-cedar-midnight">Recent Assets</h2>
              </div>
              <button className="text-cedar-forest font-bold text-sm hover:text-cedar-forest-dark transition-colors flex items-center gap-1">
                Manage all <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="group relative aspect-square rounded-xl overflow-hidden border border-black/5 cursor-pointer">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop" 
                  alt="Abstract design asset"
                />
                <div className="absolute inset-0 bg-cedar-midnight/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">zoom_in</span>
                </div>
              </div>
              <div className="group relative aspect-square rounded-xl overflow-hidden border border-black/5 cursor-pointer">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop" 
                  alt="Tech setup asset"
                />
                <div className="absolute inset-0 bg-cedar-midnight/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">zoom_in</span>
                </div>
              </div>
              <div className="group relative aspect-square rounded-xl overflow-hidden border border-black/5 cursor-pointer">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop" 
                  alt="Architecture asset"
                />
                <div className="absolute inset-0 bg-cedar-midnight/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">zoom_in</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-black/10 rounded-xl bg-cedar-alabaster hover:bg-black/5 transition-all cursor-pointer group">
                <span className="material-symbols-outlined text-cedar-slate group-hover:text-cedar-forest transition-colors text-3xl">add_circle</span>
                <span className="font-bold text-xs uppercase tracking-wider text-cedar-slate mt-2">Upload New</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Stats & Actions */}
        <div className="space-y-6 md:space-y-8">
          
          {/* Brand Identity Card */}
          <div className="bg-cedar-forest text-white p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-headline text-xl font-bold mb-2">Brand Strength</h3>
              <p className="font-body text-xs text-white/80 mb-6 uppercase tracking-wider font-semibold">Your profile completion status</p>
              
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-headline font-bold">85%</span>
                <span className="text-white/70 font-bold text-sm pb-1">Excellent</span>
              </div>
              
              <div className="w-full bg-white/20 h-2 rounded-full mb-6 overflow-hidden">
                <div className="bg-cedar-bronze h-full w-[85%] rounded-full shadow-[0_0_10px_rgba(170,140,85,0.5)]"></div>
              </div>
              
              <ul className="space-y-4 font-bold text-sm">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-cedar-bronze" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Logo Uploaded
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-cedar-bronze" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  Team Bios Added
                </li>
                <li className="flex items-center gap-3 opacity-60">
                  <span className="material-symbols-outlined">circle</span>
                  Link Custom Domain
                </li>
              </ul>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          </div>

          {/* Template Quick Link */}
          <div className="bg-white border border-black/5 p-6 rounded-3xl hover:shadow-md transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-cedar-alabaster border border-black/5 rounded-xl text-cedar-forest">
                <span className="material-symbols-outlined text-3xl">dashboard_customize</span>
              </div>
              <span className="material-symbols-outlined text-cedar-slate group-hover:text-cedar-forest transition-colors">open_in_new</span>
            </div>
            <h3 className="font-headline text-xl font-bold text-cedar-midnight mb-1">Active Template</h3>
            <p className="font-body text-cedar-slate text-sm mb-6">"Minimalist Modern v2.4"</p>
            <button className="w-full py-3 border border-cedar-forest/20 text-cedar-forest font-bold text-sm rounded-xl group-hover:bg-cedar-forest group-hover:text-white transition-all shadow-sm">
              Change Template
            </button>
          </div>

          {/* Asset Breakdown Card */}
          <div className="bg-white border border-black/5 p-6 rounded-3xl shadow-sm">
            <h3 className="font-bold text-sm text-cedar-midnight mb-6 uppercase tracking-widest">Storage Usage</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between font-bold text-xs text-cedar-slate mb-2">
                  <span>Images</span>
                  <span className="text-cedar-midnight">1.2 GB / 5 GB</span>
                </div>
                <div className="w-full bg-cedar-alabaster h-2 rounded-full overflow-hidden">
                  <div className="bg-cedar-forest h-full w-[24%] rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between font-bold text-xs text-cedar-slate mb-2">
                  <span>Documents</span>
                  <span className="text-cedar-midnight">450 MB / 2 GB</span>
                </div>
                <div className="w-full bg-cedar-alabaster h-2 rounded-full overflow-hidden">
                  <div className="bg-cedar-bronze h-full w-[22%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

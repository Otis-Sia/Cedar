"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabaseClient";

export default function RoleSelectionPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleSelection = async (role: "user" | "business") => {
    setIsSubmitting(true);
    
    if (!supabase) {
      console.error("Supabase client is not initialized.");
      setIsSubmitting(false);
      return;
    }
    
    // Get the current session user
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session?.user) {
      // Update role in database
      const { error } = await supabase
        .from("users")
        .update({ role: role })
        .eq("id", session.user.id);
        
      if (error) {
        console.error("Failed to update role:", error);
        setIsSubmitting(false);
        return;
      }
      
      // Navigate to details collection with role param
      router.push(`/onboarding/details?role=${role}`);
    } else {
      // Redirect to login if not authenticated
      router.push("/login");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-cedar-alabaster items-center justify-center p-6 md:p-12 text-cedar-midnight antialiased font-body">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="block text-xs uppercase tracking-[0.3em] text-cedar-bronze font-semibold mb-4">
              Step 1 of 2
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-cedar-midnight mb-4">
              How will you use Cedar?
            </h1>
            <p className="text-cedar-slate text-lg max-w-xl mx-auto">
              Select the option that best describes your primary goal so we can tailor your experience.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* User Card */}
          <motion.button
            disabled={isSubmitting}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onClick={() => handleRoleSelection("user")}
            className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-[0_10px_40px_rgba(27,48,34,0.1)] hover:border-cedar-forest/20 transition-all text-left w-full h-full group overflow-hidden relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-cedar-forest transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            
            <div className="w-20 h-20 rounded-2xl bg-cedar-alabaster flex items-center justify-center mb-8 group-hover:bg-cedar-forest group-hover:text-white transition-colors duration-300">
              <span className="material-symbols-outlined text-[40px] text-cedar-forest group-hover:text-white transition-colors">
                person
              </span>
            </div>
            
            <h2 className="font-headline text-2xl font-bold text-cedar-midnight mb-3 text-center">
              Personal Use
            </h2>
            <p className="text-cedar-slate text-center text-sm leading-relaxed mb-6">
              I want to build my personal portfolio, share my work, and curate my professional legacy.
            </p>
            
            <div className="mt-auto flex items-center gap-2 text-cedar-forest font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              Select Personal <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </motion.button>

          {/* Business Card */}
          <motion.button
            disabled={isSubmitting}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => handleRoleSelection("business")}
            className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-[0_10px_40px_rgba(27,48,34,0.1)] hover:border-cedar-bronze/20 transition-all text-left w-full h-full group overflow-hidden relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-cedar-bronze transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

            <div className="w-20 h-20 rounded-2xl bg-cedar-alabaster flex items-center justify-center mb-8 group-hover:bg-cedar-bronze group-hover:text-white transition-colors duration-300">
              <span className="material-symbols-outlined text-[40px] text-cedar-bronze group-hover:text-white transition-colors">
                domain
              </span>
            </div>
            
            <h2 className="font-headline text-2xl font-bold text-cedar-midnight mb-3 text-center">
              Business
            </h2>
            <p className="text-cedar-slate text-center text-sm leading-relaxed mb-6">
              I represent a company or agency looking to manage our brand and discover talent.
            </p>

            <div className="mt-auto flex items-center gap-2 text-cedar-bronze font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              Select Business <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

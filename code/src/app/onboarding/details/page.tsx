"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { supabase } from "@/lib/supabaseClient";
import { LocationAutocomplete } from "@/components/LocationAutocomplete";
import { UniversityAutocomplete } from "@/components/UniversityAutocomplete";

function DetailsSelectionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [industryType, setIndustryType] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [role, setRole] = useState<string | null>(roleParam);
  const [isLoading, setIsLoading] = useState(true);

  const [isStudent, setIsStudent] = useState(false);
  const [studentForm, setStudentForm] = useState({
    student_email: "",
    school_name: "",
    course_particulars: "",
    graduation_date: "",
  });

  const handleStudentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStudentForm({
      ...studentForm,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    async function loadUser() {
      if (!supabase) return;
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: userData } = await supabase
          .from("users")
          .select("full_name, display_name, role, is_student")
          .eq("id", session.user.id)
          .maybeSingle();

        if (userData) {
          setName(userData.display_name || userData.full_name || "");
          // Use URL param as primary source, fall back to DB role
          if (!roleParam) {
            setRole(userData.role);
          }
          setIsStudent(userData.is_student || false);
        }
      } else {
        router.push("/login");
      }
      setIsLoading(false);
    }
    loadUser();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session?.user) {
      // If student, insert/upsert into student_profiles
      if (isStudent) {
        const { error: profileError } = await supabase.from("student_profiles").upsert({
          user_id: session.user.id,
          student_email: studentForm.student_email,
          school_name: studentForm.school_name,
          course_particulars: studentForm.course_particulars,
          graduation_date: studentForm.graduation_date || null,
        }, { onConflict: "user_id" });

        if (profileError) {
          console.error("Failed to save student profile:", profileError);
          setIsSubmitting(false);
          return;
        }
      }

      if (role === 'business') {
        const { error: businessError } = await supabase.from("business_profiles").upsert({
          user_id: session.user.id,
          industry_type: industryType,
          business_type: businessType,
        }, { onConflict: "user_id" });

        if (businessError) {
          console.error("Failed to save business profile:", businessError);
          setIsSubmitting(false);
          return;
        }
      }

      // Update name, student flag, location, and set onboarding as completed
      const { error } = await supabase
        .from("users")
        .update({ 
          display_name: name,
          is_student: isStudent,
          location: location,
          onboarding_completed: true 
        })
        .eq("id", session.user.id);
        
      if (error) {
        console.error("Failed to update details:", error);
        setIsSubmitting(false);
        return;
      }
      
      // Navigate to dashboard based on role
      if (role === "admin") {
        router.push("/admin/dashboard");
      } else if (role === "business") {
        router.push("/dashboard"); // Future: maybe /business/dashboard
      } else {
        router.push("/dashboard");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-cedar-alabaster items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-cedar-bronze/30 border-t-cedar-bronze animate-spin"></div>
      </div>
    );
  }

  const isFormValid = role === 'business'
    ? name.trim() && location.trim() && industryType.trim() && businessType.trim()
    : isStudent 
      ? name.trim() && studentForm.student_email.trim() && studentForm.school_name.trim() && studentForm.course_particulars.trim() && studentForm.graduation_date.trim() && location.trim()
      : name.trim() && location.trim();

  return (
    <div className="flex flex-col min-h-screen bg-cedar-alabaster items-center justify-center p-6 md:p-12 text-cedar-midnight antialiased font-body py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="block text-xs uppercase tracking-[0.3em] text-cedar-bronze font-semibold mb-4">
              Step 2 of 2
            </span>
            <h1 className="font-headline text-4xl font-bold text-cedar-midnight mb-4">
              {role === 'business' ? 'Business Details' : 'Confirm your details'}
            </h1>
            <p className="text-cedar-slate text-sm">
              {role === 'business' ? 'Tell us about your company.' : 'Almost done! What should we call you?'}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white p-8 rounded-3xl border border-black/5 shadow-[0_10px_40px_rgba(27,48,34,0.05)]"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2"
                htmlFor="name"
              >
                {role === 'business' ? 'Business Name' : 'Display Name'}
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 rounded-xl border border-black/10 bg-cedar-alabaster/50 font-body text-base outline-none focus:border-cedar-bronze focus:ring-4 focus:ring-cedar-bronze/10 transition-all text-cedar-midnight"
                placeholder={role === 'business' ? 'Acme Corp' : 'Sarah Jenkins'}
              />
            </div>

            <div>
              <label
                className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2"
                htmlFor="location"
              >
                {role === 'business' ? 'Business Location' : 'Location'}
              </label>
              <LocationAutocomplete
                placeholder="City, Country"
                defaultValue={location}
                onSelect={(loc) => setLocation(loc ? `${loc.name}, ${loc.country}` : '')}
              />
            </div>

            {role === 'business' && (
              <div className="space-y-6">
                <div>
                  <label
                    className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2"
                    htmlFor="industry"
                  >
                    Industry
                  </label>
                  <input
                    id="industry"
                    type="text"
                    required={role === 'business'}
                    value={industryType}
                    onChange={(e) => setIndustryType(e.target.value)}
                    className="w-full p-4 rounded-xl border border-black/10 bg-cedar-alabaster/50 font-body text-base outline-none focus:border-cedar-bronze focus:ring-4 focus:ring-cedar-bronze/10 transition-all text-cedar-midnight"
                    placeholder="e.g. Graphic Design, Tech, Architecture"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2"
                    htmlFor="businessType"
                  >
                    Business Type
                  </label>
                  <input
                    id="businessType"
                    type="text"
                    required={role === 'business'}
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full p-4 rounded-xl border border-black/10 bg-cedar-alabaster/50 font-body text-base outline-none focus:border-cedar-bronze focus:ring-4 focus:ring-cedar-bronze/10 transition-all text-cedar-midnight"
                    placeholder="e.g. LLC, Sole Proprietorship, Agency"
                  />
                </div>
              </div>
            )}

            {role !== 'business' && (
              <div className="flex items-center gap-3 py-2 border-t border-black/5">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isStudent}
                  onClick={() => setIsStudent(!isStudent)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-cedar-forest focus:ring-offset-2 ${
                    isStudent ? 'bg-cedar-forest' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isStudent ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
                <span className="text-sm font-medium text-cedar-midnight cursor-pointer select-none" onClick={() => setIsStudent(!isStudent)}>
                  Are you a student?
                </span>
              </div>
            )}

            <AnimatePresence>
              {isStudent && role !== 'business' && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: "hidden" }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2">
                      Student Email
                    </label>
                    <input
                      name="student_email"
                      type="email"
                      required={isStudent && role !== 'business'}
                      value={studentForm.student_email}
                      onChange={handleStudentChange}
                      className="w-full p-4 rounded-xl border border-black/10 bg-cedar-alabaster/50 font-body text-base outline-none focus:border-cedar-bronze focus:ring-4 focus:ring-cedar-bronze/10 transition-all text-cedar-midnight"
                      placeholder="you@university.edu"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2">
                      School Name
                    </label>
                    <UniversityAutocomplete
                      placeholder="University of Science"
                      defaultValue={studentForm.school_name}
                      onSelect={(val) => setStudentForm({ ...studentForm, school_name: val || "" })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2">
                      Course Particulars
                    </label>
                    <input
                      name="course_particulars"
                      type="text"
                      required={isStudent && role !== 'business'}
                      value={studentForm.course_particulars}
                      onChange={handleStudentChange}
                      className="w-full p-4 rounded-xl border border-black/10 bg-cedar-alabaster/50 font-body text-base outline-none focus:border-cedar-bronze focus:ring-4 focus:ring-cedar-bronze/10 transition-all text-cedar-midnight"
                      placeholder="B.Sc. Computer Science"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-cedar-midnight uppercase tracking-widest mb-2">
                      Graduation Date
                    </label>
                    <input
                      name="graduation_date"
                      type="date"
                      required={isStudent && role !== 'business'}
                      value={studentForm.graduation_date}
                      onChange={handleStudentChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full p-4 rounded-xl border border-black/10 bg-cedar-alabaster/50 font-body text-base outline-none focus:border-cedar-bronze focus:ring-4 focus:ring-cedar-bronze/10 transition-all text-cedar-midnight"
                    />
                  </div>


                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isSubmitting || !isFormValid}
              className="w-full flex justify-center items-center gap-2 bg-cedar-forest text-white py-4 rounded-xl font-bold text-base shadow-[0_4px_20px_rgba(27,48,34,0.15)] hover:bg-cedar-forest-dark hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {isSubmitting ? "Saving..." : "Complete Setup"}{" "}
              <span className="material-symbols-outlined text-[18px]">
                check
              </span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default function DetailsSelectionPage() {
  return (
    <React.Suspense fallback={
      <div className="flex min-h-screen bg-cedar-alabaster items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-cedar-bronze/30 border-t-cedar-bronze animate-spin"></div>
      </div>
    }>
      <DetailsSelectionContent />
    </React.Suspense>
  );
}

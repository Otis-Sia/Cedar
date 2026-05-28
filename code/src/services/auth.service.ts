import { supabase, supabaseConfigError } from "@/lib/supabaseClient";
import { logger } from "@/lib/logger";

const missingSupabaseError = { message: supabaseConfigError };

export const checkStudent = async (email: string) => {
  if (!supabase) {
    return false;
  }

  const domain = email.split("@")[1]?.toLowerCase().trim();
  if (!domain) {
    return false;
  }

  try {
    const { data, error } = await supabase
      .from("student_domains")
      .select("domain")
      .eq("domain", domain)
      .maybeSingle();

    if (error) {
      logger.warn("Student domain lookup failed", { error, domain });
      return false;
    }

    return Boolean(data);
  } catch (err) {
    logger.error("Error in checkStudent", { err, domain });
    return false;
  }
};

export const signUp = async (
  email: string,
  password: string,
  firstName: string,
  lastName: string
) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  const name = `${firstName} ${lastName}`.trim();
  logger.db("Supabase auth signUp", { email, name });
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        display_name: name,
      },
    },
  });

  if (error) logger.error("Supabase auth signUp failed", { error });
  else logger.info("Supabase auth signUp succeeded", { userId: data?.user?.id });

  return { data, error };
};

export const createUserProfile = async (
  user: { id: string; email?: string | null },
  displayName = "New User",
  isStudent = false
) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  const plan = isStudent ? "student" : "free";

  logger.db("Supabase upsert user profile", {
    id: user.id,
    plan,
    isStudent,
  });

  try {
    const response = await fetch("/api/auth/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: user.id,
        email: user.email,
        display_name: displayName,
        student_email: null,
        is_student: isStudent,
        plan,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      logger.error("Supabase upsert user profile failed via API", { error: result.error });
      return { data: null, error: { message: result.error || "Failed to create profile" } };
    }

    logger.info("Supabase upsert user profile succeeded via API", { id: result.data?.id });
    return { data: result.data, error: null };
  } catch (err) {
    logger.error("Supabase upsert user profile failed via API", { error: err });
    return { data: null, error: { message: "Internal server error" } };
  }
};

export const getUserProfile = async (userId: string) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase get user profile", { userId });
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) logger.error("Supabase get user profile failed", { error });
  else if (!data) logger.warn("Supabase get user profile not found", { userId });
  else logger.info("Supabase get user profile succeeded", { id: data.id });

  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase auth signIn", { email });
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) logger.error("Supabase auth signIn failed", { error });
  else logger.info("Supabase auth signIn succeeded", { userId: data?.user?.id });

  return { data, error };
};

export const signOut = async () => {
  if (!supabase) {
    return { error: missingSupabaseError };
  }

  logger.db("Supabase auth signOut");
  const { error } = await supabase.auth.signOut();

  if (error) logger.error("Supabase auth signOut failed", { error });
  else logger.info("Supabase auth signOut succeeded");

  return { error };
};

export const updateUserProfile = async (
  userId: string,
  updates: {
    display_name?: string;
    bio?: string;
    location?: string;
    website?: string;
    linkedin?: string;
    github?: string;
    avatar_url?: string;
    profile_picture_url?: string;
  }
) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase update user profile", { userId, updates });
  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", userId)
    .select()
    .maybeSingle();

  if (error) logger.error("Supabase update user profile failed", { error });
  else logger.info("Supabase update user profile succeeded", { id: data?.id });

  return { data, error };
};

export const getCurrentUser = async () => {
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

export const getStudentProfile = async (userId: string) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase get student profile", { userId });
  const { data, error } = await supabase
    .from("student_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) logger.error("Supabase get student profile failed", { error });
  else if (!data) logger.warn("Supabase get student profile not found", { userId });
  else logger.info("Supabase get student profile succeeded", { userId });

  return { data, error };
};

export const updateStudentProfile = async (
  userId: string,
  updates: {
    student_email?: string;
    school_name?: string;
    course_particulars?: string;
    graduation_date?: string;
  }
) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase update student profile", { userId, updates });
  
  // Need to upsert in case the profile doesn't exist
  const { data, error } = await supabase
    .from("student_profiles")
    .upsert({ user_id: userId, ...updates }, { onConflict: "user_id" })
    .select()
    .maybeSingle();

  if (error) logger.error("Supabase update student profile failed", { error });
  else logger.info("Supabase update student profile succeeded", { userId });

  return { data, error };
};

export const getBusinessProfile = async (userId: string) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase get business profile", { userId });
  const { data, error } = await supabase
    .from("business_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) logger.error("Supabase get business profile failed", { error });
  else if (!data) logger.warn("Supabase get business profile not found", { userId });
  else logger.info("Supabase get business profile succeeded", { userId });

  return { data, error };
};

export const updateBusinessProfile = async (
  userId: string,
  updates: {
    industry_type?: string;
    business_type?: string;
  }
) => {
  if (!supabase) {
    return { data: null, error: missingSupabaseError };
  }

  logger.db("Supabase update business profile", { userId, updates });
  
  // Need to upsert in case the profile doesn't exist
  const { data, error } = await supabase
    .from("business_profiles")
    .upsert({ user_id: userId, ...updates }, { onConflict: "user_id" })
    .select()
    .maybeSingle();

  if (error) logger.error("Supabase update business profile failed", { error });
  else logger.info("Supabase update business profile succeeded", { userId });

  return { data, error };
};

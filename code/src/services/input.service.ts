import { supabase } from "@/lib/supabaseClient";
import {  ProjectSchema } from "@/lib/schemas/input.schemas";

/**
 * UPDATE USER PROFILE
 */
export async function updateUserProfile(input: any) {
  if (!supabase) {
    return { error: "Supabase client not initialized" };
  }

  const { user_id, ...updates } = input;

  const { data, error } = await supabase
    .from("users")
    .update(updates)
    .eq("id", user_id)
    .select()
    .single();

  return { data, error };
}

/**
 * CREATE PROJECT
 */
export async function createProject(input: unknown) {
  if (!supabase) {
    return { error: "Supabase client not initialized" };
  }

  const parsed = ProjectSchema.safeParse(input);

  if (!parsed.success) {
    return { error: parsed.error.flatten() };
  }

  const { data: result, error } = await supabase
    .from("projects")
    .insert(parsed.data)
    .select()
    .single();

  return { data: result, error };
}
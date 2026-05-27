import { supabase } from "@/lib/supabaseClient";

export type DBTemplate = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  is_premium: boolean;
  default_config: any;
  created_at: string;
  updated_at: string;
};

export async function getTemplates() {
  if (!supabase) return { data: [], error: "Supabase not initialized" };

  const { data, error } = await supabase
    .from("templates")
    .select("*")
    .order("name", { ascending: true });

  return { data: data as DBTemplate[], error };
}

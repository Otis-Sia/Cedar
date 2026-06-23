import { supabase } from "@/lib/supabaseClient";

export async function saveParsedCV(
  userId: string,
  rawText: string,
  parsedData: any
) {
  if (!supabase) {
    throw new Error("Supabase not configured");
  }

  return supabase
    .from("parsed_cvs")
    .insert({
      user_id: userId,
      raw_text: rawText,
      parsed_data: parsedData,
    });
}
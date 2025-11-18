import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase environment variables are not properly configured");
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-key"
);

export type Database = {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: number;
          name: string;
          date: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          date: string;
          status: string;
          created_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          date?: string;
          status?: string;
          created_at?: string;
        };
      };
    };
  };
};

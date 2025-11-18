import { createClient } from "@/utils/supabase/server";

export interface User {
  id: string;
  email?: string;
  user_metadata?: Record<string, any>;
}

export async function getAuthUser(): Promise<User> {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  console.log("Current user:", user);

  if (userError || !user) {
    throw new Error("No user found");
  }

  return user;
}

export async function getUserById(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.admin.getUserById(userId);

  if (error) {
    console.error("Error fetching user:", error);
    throw new Error("Failed to fetch user");
  }

  return data;
}

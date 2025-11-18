import { supabase } from "@/lib/supabase";

export interface Restaurant {
  uuid: string;
  name: string;
  description: string;
  capacity: number;
  active_bookings: number;
  vacancy: number;
  location?: string;
  image_url?: string;
}

export async function getAllRestaurants() {
  const { data, error } = await supabase
    .from("restaurants_overview")
    .select("*");

  if (error) {
    console.error("Error fetching restaurants:", error);
    throw new Error("Failed to fetch restaurants");
  }

  return data || [];
}

export async function getRestaurantById(restaurantId: string) {
  const { data, error } = await supabase
    .from("restaurants_overview")
    .select("*")
    .eq("uuid", restaurantId)
    .single();

  if (error) {
    console.error("Error fetching restaurant:", error);
    throw new Error("Failed to fetch restaurant");
  }

  return data;
}

export async function getRestaurantOccupancy(restaurantId: string) {
  const { data, error } = await supabase
    .from("restaurants_overview")
    .select("capacity, active_bookings")
    .eq("uuid", restaurantId)
    .single();

  if (error) {
    console.error("Error fetching restaurant occupancy:", error);
    throw new Error("Failed to fetch restaurant occupancy");
  }

  return data;
}

export async function getAvailableRestaurants() {
  const { data, error } = await supabase
    .from("restaurants_overview")
    .select("*")
    .gt("vacancy", 0);

  if (error) {
    console.error("Error fetching available restaurants:", error);
    throw new Error("Failed to fetch available restaurants");
  }

  return data || [];
}

import { JSONFilePreset } from "lowdb/node";

export interface Restaurant {
  id: number;
  title: string;
  description: string;
  vacancy: number;
  cuisine: string;
  rating: number;
  image: string;
  location: string;
  priceRange: string;
}

interface DatabaseData {
  restaurants: Restaurant[];
  bookings: { id: number; name: string; date: string; status: string }[]; // Replaced 'any' with a specific type
}

const defaultData: DatabaseData = { restaurants: [], bookings: [] };

export async function getRestaurants(): Promise<Restaurant[]> {
  const db = await JSONFilePreset<DatabaseData>("db.json", defaultData);
  await db.read();
  return db.data.restaurants || [];
}

export async function getRestaurantById(
  id: number
): Promise<Restaurant | undefined> {
  const restaurants = await getRestaurants();
  return restaurants.find((restaurant) => restaurant.id === id);
}

export async function getFeaturedRestaurants(
  limit: number = 4
): Promise<Restaurant[]> {
  const restaurants = await getRestaurants();
  return restaurants.sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export async function getAvailableRestaurants(): Promise<Restaurant[]> {
  const restaurants = await getRestaurants();
  return restaurants.filter((restaurant) => restaurant.vacancy > 0);
}

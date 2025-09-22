"use server";

import { JSONFilePreset } from "lowdb/node";
import db from "../db";

interface Booking {
  id: number;
  name: string;
  date: string;
}

interface DatabaseData {
  bookings: Booking[];
}

// Read or create db.json
// const defaultData: DatabaseData = { bookings: [] };
// const db = await JSONFilePreset<DatabaseData>("db.json", defaultData);

export async function createBooking(restaurantName: string) {
  try {
    const db = await JSONFilePreset<DatabaseData>("booking.json", {
      bookings: [],
    });
    await db.update((data) =>
      data.bookings.push({
        id: Date.now(),
        name: restaurantName,
        date: new Date().toISOString(),
      })
    );

    return { success: true, message: `Booking created for ${restaurantName}` };
  } catch (error) {
    console.error("Error creating booking:", error);
    return { success: false, message: "Failed to create booking" };
  }
}

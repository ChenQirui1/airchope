import { createClient } from "@/utils/supabase/server";
import { getAuthUser } from "./userService";

export interface Booking {
  uuid: string;
  user_uuid: string;
  restaurant_uuid: string;
  status: string;
  created_at: string;
  updated_at?: string;
}

export async function getUserBookings(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("Bookings")
    .select("*")
    .eq("user_uuid", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching bookings:", error);
    throw new Error("Failed to fetch bookings");
  }

  return data || [];
}

export async function createBooking(restaurantId: string, userId: string) {
  const supabase = await createClient();

  console.log("Creating booking for restaurant ID:", restaurantId);

  // Check if the restaurant is full
  const { data: occupancy, error: occupancyError } = await supabase
    .from("restaurants_overview")
    .select("capacity, active_bookings")
    .eq("uuid", restaurantId)
    .limit(1)
    .maybeSingle();

  if (occupancyError) {
    console.error("Error fetching occupancy:", occupancyError);
    throw new Error("Failed to check restaurant availability");
  }

  if (!occupancy) {
    throw new Error("Restaurant not found");
  }

  const isEqual = occupancy.capacity === occupancy.active_bookings;
  let bookingStatus: string;

  if (isEqual) {
    console.log("Capacity equals active bookings: adding to waiting list");
    bookingStatus = "waiting";
  } else if (occupancy.capacity >= occupancy.active_bookings) {
    console.log("Capacity available");
    bookingStatus = "booked";
  } else {
    bookingStatus = "booked";
  }

  const { data, error } = await supabase
    .from("Bookings")
    .insert([
      {
        user_uuid: userId,
        status: bookingStatus,
        restaurant_uuid: restaurantId,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Error creating booking:", error);
    throw new Error("Failed to create booking");
  }

  return data;
}

export async function getBookingById(bookingId: string, userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("Bookings")
    .select("*")
    .eq("uuid", bookingId)
    .eq("user_uuid", userId)
    .single();

  if (error) {
    console.error("Error fetching booking:", error);
    throw new Error("Failed to fetch booking");
  }

  return data;
}

export async function getCurrentBooking(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("Bookings")
    .select("*")
    .eq("user_uuid", userId)
    .in("status", ["booked", "ongoing", "waiting"])
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Error fetching current booking:", error);
    throw new Error("Failed to fetch current booking");
  }

  return data;
}

export async function updateBookingStatus(
  bookingId: string,
  userId: string,
  status: string
): Promise<Booking> {
  const supabase = await createClient();

  console.log("Updating booking ID:", bookingId, "with status:", status);

  const { data: updatedBooking, error: updateError } = await supabase
    .from("Bookings")
    .update({ status: status })
    .eq("uuid", bookingId)
    .eq("user_uuid", userId)
    .select()
    .single();

  if (updateError) {
    console.error("Error updating booking status:", updateError);
    throw new Error("Failed to update booking status");
  }

  return updatedBooking as Booking;
}

export async function cancelBooking(bookingId: string, userId: string) {
  updateBookingStatus(bookingId, userId, "cancelled");
}

export async function startBooking(bookingId: string, userId: string) {
  return updateBookingStatus(bookingId, userId, "ongoing");
}

export async function completeBooking(bookingId: string, userId: string) {
  //update the booking status
  const updatedBooking = await updateBookingStatus(
    bookingId,
    userId,
    "completed"
  );

  const user = await getAuthUser();

  const supabase = await createClient();

  // check for any in waiting
  const { data: waitingBookings, error: waitingError } = await supabase
    .from("Bookings")
    .select("*")
    .eq("user_uuid", user.id)
    .eq("restaurant_uuid", updatedBooking.restaurant_uuid)
    .eq("status", "waiting")
    .order("created_at", { ascending: true });

  // fail to retrieve
  if (waitingError) {
    console.error("Error fetching waiting bookings:", waitingError);
  }

  //retrieve successful
  if (waitingBookings && waitingBookings.length > 0) {
    const earliestBooking = waitingBookings[0];
    const { data: bookedBooking, error: bookError } = await supabase
      .from("Bookings")
      .update({ status: "booked" })
      .eq("uuid", earliestBooking.uuid)
      .eq("user_uuid", user.id)
      .select()
      .single();

    if (bookError) {
      console.error("Error updating waiting booking to booked:", bookError);
      {
        error: "Failed to update waiting booking to booked";
      }
      {
        status: 500;
      }
    }
  }

  return updatedBooking;
}

import { NextResponse, NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function PATCH(req: NextRequest) {
  try {
    const { uuid } = await req.json();

    if (!uuid) {
      return NextResponse.json(
        { error: "Missing 'id' in request body." },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Get the authenticated user from the session
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    console.log("Current user:", user);

    if (userError || !user) {
      return NextResponse.json({ error: "No user found" }, { status: 401 });
    }

    console.log("Cancelling booking ID:", uuid);

    // update the booking status
    const { data: updatedBooking, error: updateError } = await supabase
      .from("Bookings")
      // .select("*")
      .update({ status: "completed" })
      .eq("uuid", uuid)
      .eq("user_uuid", user.id)
      .select()
      .single();

    if (updateError) {
      console.error("Error updating booking status:", updateError);
      return NextResponse.json(
        { error: "Failed to update booking status" },
        { status: 500 }
      );
    }

    //check for any in waiting bookings for the same restaurant and set the earliest one to booked
    const { data: waitingBookings, error: waitingError } = await supabase
      .from("Bookings")
      .select("*")
      .eq("user_uuid", user.id)
      .eq("restaurant_uuid", updatedBooking.restaurant_uuid)
      .eq("status", "waiting")
      .order("created_at", { ascending: true });

    if (waitingError) {
      console.error("Error fetching waiting bookings:", waitingError);
      return NextResponse.json(
        { error: "Failed to fetch waiting bookings" },
        { status: 500 }
      );
    }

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
        return NextResponse.json(
          { error: "Failed to update waiting booking to booked" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ booking: updatedBooking });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON in request body." },
      { status: 400 }
    );
  }
}

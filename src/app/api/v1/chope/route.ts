// app/api/chope/route.ts
import { NextRequest } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json(); // Parses the JSON body

    // Example: body = { rfid: 'ABCDEF1234' }
    console.log("Received RFID:", body.rfid);

    // Find the most recent confirmed booking and update it to ongoing
    const { data: confirmedBookings, error: fetchError } = await supabase
      .from("bookings")
      .select("*")
      .eq("status", "confirmed")
      .order("created_at", { ascending: false })
      .limit(1);

    if (fetchError) {
      console.error("Error fetching confirmed bookings:", fetchError);
      return new Response(
        JSON.stringify({
          success: false,
          error: "Failed to fetch bookings",
          details: fetchError.message,
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    if (!confirmedBookings || confirmedBookings.length === 0) {
      console.log("No confirmed booking found to update.");
      return new Response(
        JSON.stringify({
          success: false,
          message: "No confirmed booking found to update",
        }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const booking = confirmedBookings[0];

    // Update the booking status to "ongoing"
    const { data: updatedBooking, error: updateError } = await supabase
      .from("bookings")
      .update({ status: "ongoing" })
      .eq("id", booking.id)
      .select()
      .single();

    if (updateError) {
      console.error("Error updating booking status:", updateError);
      return new Response(
        JSON.stringify({
          success: false,
          error: "Failed to update booking status",
          details: updateError.message,
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    console.log(
      "Booking status updated to ongoing for booking ID:",
      booking.id
    );

    return new Response(
      JSON.stringify({
        success: true,
        received: body,
        booking: updatedBooking,
        message: `Booking ${booking.id} status updated to ongoing`,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error processing RFID request:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

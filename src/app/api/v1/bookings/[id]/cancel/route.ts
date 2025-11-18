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

    console.log("Completing booking ID:", uuid);

    // update the booking status
    const { data: updatedBooking, error: updateError } = await supabase
      .from("Bookings")
      // .select("*")
      .update({ status: "cancelled" })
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

    return NextResponse.json({ booking: updatedBooking });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid JSON in request body." },
      { status: 400 }
    );
  }
}

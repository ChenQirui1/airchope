import { NextResponse, NextRequest } from "next/server";
import { createClient } from "@/utils/supabase/server";

// update status of booking
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // request in the form of status

  try {
    const { id } = params;

    //get status from body
    const { status } = await req.json();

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

    console.log(
      "Completing update for booking ID: ",
      id,
      "with status:",
      status
    );

    // update the booking status
    const { data: updatedBooking, error: updateError } = await supabase
      .from("Bookings")
      // .select("*")
      .update({ status: status })
      .eq("uuid", id)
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

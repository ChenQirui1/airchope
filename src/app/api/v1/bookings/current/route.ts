import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/services/userService";
import { getCurrentBooking } from "@/lib/services/bookingService";

// Get the current user's ongoing booking
export async function GET() {
  try {
    const user = await getAuthUser();
    const currentBooking = await getCurrentBooking(user.id);

    return NextResponse.json({ booking: currentBooking });
  } catch (error) {
    console.error("Error fetching current booking:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch current booking",
      },
      {
        status:
          error instanceof Error && error.message === "No user found"
            ? 401
            : 500,
      }
    );
  }
}

import { NextResponse, NextRequest } from "next/server";
import { getAuthUser } from "@/lib/services/userService";
import { updateBookingStatus } from "@/lib/services/bookingService";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { status } = await req.json();

    if (!status) {
      return NextResponse.json(
        { error: "status is required" },
        { status: 400 }
      );
    }

    const user = await getAuthUser();
    const updatedBooking = await updateBookingStatus(id, user.id, status);

    return NextResponse.json({ booking: updatedBooking });
  } catch (error) {
    console.error("Error in PATCH /api/v1/bookings/[id]:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to update booking",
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

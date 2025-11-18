import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/services/userService";
import { getUserBookings, createBooking } from "@/lib/services/bookingService";

// GET /api/v1/bookings to fetch user booking history
export async function GET() {
  try {
    const user = await getAuthUser();
    const bookings = await getUserBookings(user.id);

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("Error in GET /api/v1/bookings:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to fetch bookings",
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

// POST /api/v1/bookings to create a new booking
export async function POST(req: NextRequest) {
  try {
    const { restaurantId } = await req.json();

    if (!restaurantId) {
      return NextResponse.json(
        { error: "restaurantId is required" },
        { status: 400 }
      );
    }

    const user = await getAuthUser();
    const booking = await createBooking(restaurantId, user.id);

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Error in POST /api/v1/bookings:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Failed to create booking",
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

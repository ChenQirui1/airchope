import { NextResponse } from "next/server";
import { getAllRestaurants } from "@/lib/services/spotService";

export async function GET() {
  try {
    const restaurants = await getAllRestaurants();
    return NextResponse.json({ restaurants });
  } catch (error) {
    console.error("Error in GET /api/v1/spots:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch restaurants",
      },
      { status: 500 }
    );
  }
}

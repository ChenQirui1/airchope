import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const { data, error } = await supabase
    .from("restaurants_overview")
    .select("uuid, name, description, capacity, active_bookings")
    .eq("uuid", id)
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 400 });

  // const total =
  //   data.Devices?.reduce((a: number, d: any) => a + d.occupancy, 0) ?? 0;
  // const vacancy = Math.max(0, 100 - total);

  return NextResponse.json({ data });
}

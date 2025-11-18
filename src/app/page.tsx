import SpotSection from "./components/SpotsSection";
import SpotCarousel from "./components/SpotCarousel";
import CurrentBookingModal from "./components/CurrentBookingModal";

export interface SpotResponse {
  uuid: string;
  name: string;
  description: string;
  capacity: number;
  activeBookings?: number;
  imageUrl: string;
  href?: string;
}

export interface Spot {
  uuid: string;
  title: string;
  vacancy: number;
  capacity: number;
  imageUrl: string;
  href?: string;
}

export default async function Home() {
  // Fetch spots from API

  const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/spots`, {
    cache: "no-store",
  });
  const { restaurants }: { restaurants: SpotResponse[] } =
    await response.json();

  // Transform API data to match component interface
  const spots: Spot[] = restaurants.map((restaurant) => ({
    uuid: restaurant.uuid,
    title: restaurant.name,
    vacancy: restaurant.capacity - (restaurant.activeBookings || 0),
    capacity: restaurant.capacity,
    imageUrl:
      restaurant.imageUrl ||
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    href: `/restaurant/${restaurant.uuid}`,
  }));

  console.log("Fetched spots data:", spots);

  // Fetch current booking (if any)
  const currentBooking = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/bookings/current`,
    {
      cache: "no-store",
    }
  )
    .then((res) => res.json())
    .then((data) => data.booking || null)
    .catch(() => null);

  console.log("Current booking data:", currentBooking);

  return (
    <div className="min-h-screen">
      {currentBooking && <CurrentBookingModal booking={currentBooking} />}

      {/* create a carousel */}
      <SpotCarousel
        slideSize="400px"
        slideGap="lg"
        height={400}
        withIndicators
        withControls
        restaurants={spots}
      />

      {/* create a spot for past order spots */}
      <SpotSection
        title="Featured Restaurants"
        subtitle="Top-rated dining experiences"
        restaurants={spots.slice(0, 4)}
      />

      {/* <SpotSection
        title="All Available Spots"
        subtitle="Browse through all our partner restaurants and cafes"
        restaurants={spots}
      /> */}
    </div>
  );
}

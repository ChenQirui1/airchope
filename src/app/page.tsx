import SpotSection from "./components/SpotsSection";
import SpotCarousel from "./components/SpotCarousel";
import {
  getFeaturedRestaurants,
  getAvailableRestaurants,
} from "./utils/restaurants";

export default async function Home() {
  const featuredRestaurants = await getFeaturedRestaurants(6);
  const availableRestaurants = await getAvailableRestaurants();

  return (
    <div className="min-h-screen">
      {/* create a carousel */}
      <SpotCarousel
        title="Premium Dining"
        subtitle="Detailed view of premium restaurant options"
        slideSize="400px"
        slideGap="lg"
        height={400}
        withIndicators
        withControls
        restaurants={featuredRestaurants}
      />

      {/* create a spot for past order spots */}
      <SpotSection
        title="Featured Restaurants"
        subtitle="Top-rated dining experiences"
        restaurants={featuredRestaurants.slice(0, 4)}
      />

      <SpotSection
        title="All Available Spots"
        subtitle="Browse through all our partner restaurants and cafes"
        restaurants={availableRestaurants}
      />
    </div>
  );
}

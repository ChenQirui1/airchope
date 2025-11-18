"use client";

import { Carousel } from "@mantine/carousel";
import { Container, Title, Text, Box, Card } from "@mantine/core";
import CarouselCard from "./CarouselCard";
import { useEffect, useState } from "react";
import type { Spot } from "../page";

interface SpotCarouselProps {
  spots?: Spot[];
  title?: string;
  subtitle?: string;
  slideSize?: string | number;
  slideGap?: string | number;
  withIndicators?: boolean;
  withControls?: boolean;
  height?: number;
}

// Sample data for demonstration
// const defaultSpots: Spot[] = [
//   {
//     id: "1",
//     title: "Maxwell Food Court",
//     vacancy: 2,
//     capacity: 10,
//     imageUrl:
//       "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
//     href: "#",
//   },
// ];

const SpotCarousel = ({
  spots: initialSpots,
  restaurants,
  // title = "Featured Dining Spots",
  // subtitle = "Discover trending restaurants with real-time availability",
  slideSize = "300px",
  slideGap = "sm",
  withIndicators = false,
  withControls = true,
  height = 320,
}: SpotCarouselProps & { restaurants?: Spot[] }) => {
  const [spots, setSpots] = useState<Spot[]>(initialSpots || restaurants || []);
  const [loading, setLoading] = useState(false);

  return (
    <Container size="xl" py="xl" px="xl">
      {/* Carousel */}
      <Carousel
        slideSize={slideSize}
        slideGap={slideGap}
        withIndicators={withIndicators}
        withControls={withControls}
        height={height}
        // loop={false}
        style={{ overflow: "visible" }}
      >
        {spots.map((spot) => (
          <Carousel.Slide key={spot.uuid}>
            <CarouselCard
              title={spot.title}
              vacancy={spot.vacancy}
              capacity={spot.capacity}
              imageUrl={spot.imageUrl}
              href={spot.href}
              imageHeight={160}
            />
          </Carousel.Slide>
        ))}
      </Carousel>

      {/* Empty State */}
      {spots.length === 0 && !loading && (
        <Box ta="center" py="xl">
          <Text size="lg" c="dimmed">
            No spots available to display.
          </Text>
        </Box>
      )}

      {/* Loading State */}
      {loading && (
        <Box ta="center" py="xl">
          <Text size="lg" c="dimmed">
            Loading spots...
          </Text>
        </Box>
      )}
    </Container>
  );
};

export default SpotCarousel;

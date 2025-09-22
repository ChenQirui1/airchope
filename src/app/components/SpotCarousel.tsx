"use client";

import { Carousel } from "@mantine/carousel";
import { Container, Title, Text, Box, Card } from "@mantine/core";
import CarouselCard from "./CarouselCard";

interface Spot {
  id: string;
  title: string;
  vacancy: number;
  capacity: number;
  imageUrl: string;
  href?: string;
}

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
const defaultSpots: Spot[] = [
  {
    id: "1",
    title: "Maxwell Food Court",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "2",
    title: "Spacious Restaurant",
    vacancy: 8,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "3",
    title: "Popular Cafe",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "4",
    title: "Fully Booked Restaurant",
    vacancy: 0,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "5",
    title: "Fine Dining Experience",
    vacancy: 6,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "6",
    title: "Cozy Neighborhood Bistro",
    vacancy: 1,
    capacity: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "7",
    title: "Street Food Market",
    vacancy: 15,
    capacity: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    id: "8",
    title: "Luxury Hotel Restaurant",
    vacancy: 3,
    capacity: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
];

const SpotCarousel = ({
  spots = defaultSpots,
  title = "Featured Dining Spots",
  subtitle = "Discover trending restaurants with real-time availability",
  slideSize = "300px",
  slideGap = "sm",
  withIndicators = false,
  withControls = true,
  height = 320,
}: SpotCarouselProps) => {
  return (
    <Container size="xl" py="xl">
      {/* Header Section */}
      {/* {(title || subtitle) && (
        <Box mb="xl">
          {title && (
            <Title order={2} size="h2" mb="xs">
              {title}
            </Title>
          )}
          {subtitle && (
            <Text c="dimmed" size="lg">
              {subtitle}
            </Text>
          )}
        </Box>
      )} */}

      {/* Carousel */}
      <Carousel
        slideSize={slideSize}
        slideGap={slideGap}
        withIndicators={withIndicators}
        withControls={withControls}
        height={height}
      >
        {spots.map((spot) => (
          <Carousel.Slide key={spot.id}>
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
      {spots.length === 0 && (
        <Box ta="center" py="xl">
          <Text size="lg" c="dimmed">
            No spots available to display.
          </Text>
        </Box>
      )}
    </Container>
  );
};

export default SpotCarousel;

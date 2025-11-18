"use client";

import {
  Container,
  Title,
  Text,
  Group,
  Button,
  ScrollArea,
} from "@mantine/core";
import { Search, Filter } from "lucide-react";
import SpotCard from "./SpotCard";
import type { Spot } from "../page";

interface SpotsViewProps {
  spots?: Spot[];
  title?: string;
  subtitle?: string;
}

// Sample data for demonstration
const defaultSpots: Spot[] = [
  {
    uuid: "1",
    title: "Maxwell Food Court",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    uuid: "2",
    title: "Spacious Restaurant",
    vacancy: 8,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    uuid: "3",
    title: "Popular Cafe",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    uuid: "4",
    title: "Fully Booked Restaurant",
    vacancy: 0,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    uuid: "5",
    title: "Fine Dining Experience",
    vacancy: 6,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
  {
    uuid: "6",
    title: "Cozy Neighborhood Bistro",
    vacancy: 1,
    capacity: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
];

const SpotsSection = ({
  // spots = defaultSpots,
  restaurants,
  title = "Featured Dining Spots",
  subtitle = "Discover trending restaurants with real-time availability",
}: SpotsViewProps & { restaurants?: Spot[] }) => {
  return (
    <Container size="xl" py="xl">
      {/* Header Section */}
      <div className="mb-8">
        <Title order={1} size="h2" mb="xs">
          {title}
        </Title>
        <Text c="dimmed" size="lg" mb="xl">
          {subtitle}
        </Text>

        {/* Action Buttons */}
        <Group gap="sm">
          <Button leftSection={<Search size={16} />} variant="outline">
            Search Spots
          </Button>
          <Button leftSection={<Filter size={16} />} variant="light">
            Filter
          </Button>
        </Group>
      </div>

      {/* Scrollable Spots Row */}
      <ScrollArea type="auto" scrollbarSize={8} offsetScrollbars>
        <Group gap="sm" wrap="nowrap">
          {restaurants?.map((spot) => (
            <SpotCard
              key={spot.uuid}
              id={spot.uuid}
              title={spot.title}
              vacancy={spot.vacancy}
              capacity={spot.capacity}
              imageUrl={spot.imageUrl}
              href={spot.href}
            />
          ))}
        </Group>
      </ScrollArea>

      {/* Empty State */}
      {restaurants?.length === 0 && (
        <div className="text-center py-16">
          <Text size="lg" c="dimmed">
            No dining spots available at the moment.
          </Text>
          <Button mt="md" variant="outline">
            Refresh
          </Button>
        </div>
      )}
    </Container>
  );
};

export default SpotsSection;

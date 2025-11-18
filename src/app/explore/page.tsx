"use client";
import { useState, useEffect } from "react";
import {
  Container,
  Title,
  Text,
  MultiSelect,
  TextInput,
  Group,
  Button,
} from "@mantine/core";
import ExploreCard from "../components/ExploreCard";
import { useRouter } from "next/navigation";

const sampleData = [
  {
    title: "Cozy Cafe",
    slug: "cozy-cafe",
    vacancy: 3,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://example.com",
    imageHeight: 160,
    tags: ["Cafe", "Outdoor"],
  },
  {
    title: "Popular Restaurant",
    slug: "popular-restaurant",
    vacancy: 0,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://example.com",
    imageHeight: 160,
    tags: ["Restaurant", "Family-Friendly"],
  },
  {
    title: "Spacious Hall",
    slug: "spacious-hall",
    vacancy: 15,
    capacity: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://example.com",
    imageHeight: 200,
    tags: ["Bar", "Outdoor"],
  },
];

const tags = ["Cafe", "Restaurant", "Bar", "Outdoor", "Family-Friendly"];

const ExplorePage = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [restaurants, setRestaurants] = useState(sampleData);

  // In a real app, you would fetch this data from an API endpoint
  // useEffect(() => {
  //   fetch('/api/restaurants')
  //     .then(res => res.json())
  //     .then(data => setRestaurants(data));
  // }, []);

  const handleCardClick = (slug: string) => {
    router.push(`/restaurant/${slug}`);
  };

  const filteredData = restaurants.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => item.tags?.includes(tag));

    return matchesSearch && matchesTags;
  });

  return (
    <Container>
      <Title order={1} mt="xl">
        Explore
      </Title>
      <Text mt="md">Discover new places and experiences here!</Text>

      <Group mt="lg" mb="md">
        <TextInput
          placeholder="Search by name"
          value={search}
          onChange={(event) => setSearch(event.currentTarget.value)}
        />
        <MultiSelect
          data={tags}
          placeholder="Filter by tags"
          value={selectedTags}
          onChange={setSelectedTags}
        />
        <Button
          onClick={() => {
            setSearch("");
            setSelectedTags([]);
          }}
        >
          Clear Filters
        </Button>
      </Group>

      <div style={{ marginTop: "24px" }}>
        {filteredData.map((item, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(item.slug)}
            style={{ cursor: "pointer" }}
            onMouseDown={(e) => e.preventDefault()} // Prevents image drag
          >
            <ExploreCard {...item} />
          </div>
        ))}
      </div>
    </Container>
  );
};

export default ExplorePage;

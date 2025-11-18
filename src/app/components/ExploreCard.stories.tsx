import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ExploreCard from "./ExploreCard";

const meta: Meta<typeof ExploreCard> = {
  title: "Components/ExploreCard",
  component: ExploreCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "The main title of the card",
    },
    imageUrl: {
      control: "text",
      description: "URL of the image to display",
    },
    href: {
      control: "text",
      description: "Link URL when card is clicked",
    },
    imageHeight: {
      control: { type: "range", min: 100, max: 300, step: 10 },
      description: "Height of the image in pixels",
    },
    vacancy: {
      control: { type: "number", min: 0, max: 20 },
      description: "Number of vacant spots",
    },
    capacity: {
      control: { type: "number", min: 1, max: 20 },
      description: "Total capacity",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Cozy Cafe",
    vacancy: 3,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://example.com",
    imageHeight: 160,
  },
};

export const FullyBooked: Story = {
  args: {
    title: "Popular Restaurant",
    vacancy: 0,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://example.com",
    imageHeight: 160,
  },
};

export const Spacious: Story = {
  args: {
    title: "Spacious Hall",
    vacancy: 15,
    capacity: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://example.com",
    imageHeight: 200,
  },
};

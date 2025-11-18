import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import CarouselCard from "./CarouselCard";

const meta: Meta<typeof CarouselCard> = {
  title: "Components/CarouselCard",
  component: CarouselCard,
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
    title: "Marina Bay Food Court",
    vacancy: 3,
    capacity: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://www.example.com",
  },
};

export const Available: Story = {
  args: {
    title: "Cozy Riverside Cafe",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const InDemand: Story = {
  args: {
    title: "Trendy Rooftop Bar",
    vacancy: 7,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const Full: Story = {
  args: {
    title: "Premium Sky Lounge",
    vacancy: 15,
    capacity: 15,
    imageUrl:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const ExpandedCard: Story = {
  args: {
    title: "Grand Hotel Ballroom",
    vacancy: 5,
    capacity: 20,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
    imageHeight: 220,
  },
};

export const CompactCard: Story = {
  args: {
    title: "Intimate Wine Bar",
    vacancy: 0,
    capacity: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
    imageHeight: 120,
  },
};

export const LongTitle: Story = {
  args: {
    title:
      "The Extraordinarily Magnificent and Luxurious Five-Star Dining Experience at the Premium Waterfront Location",
    vacancy: 8,
    capacity: 25,
    imageUrl:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const SmallVenue: Story = {
  args: {
    title: "Corner Coffee Shop",
    vacancy: 1,
    capacity: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
    imageHeight: 140,
  },
};

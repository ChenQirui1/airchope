import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import SpotCard from "./SpotCard";

const meta: Meta<typeof SpotCard> = {
  title: "Components/SpotCard",
  component: SpotCard,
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
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Maxwell Food Court",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
};

export const Available: Story = {
  args: {
    title: "Spacious Restaurant",
    vacancy: 2,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const InDemand: Story = {
  args: {
    title: "Popular Cafe",
    vacancy: 8,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const Full: Story = {
  args: {
    title: "Fully Booked Restaurant",
    vacancy: 10,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

export const ExpandedCard: Story = {
  args: {
    title: "Fine Dining Restaurant",
    vacancy: 6,
    capacity: 10,
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
    imageHeight: 200,
  },
};

export const CompactCard: Story = {
  args: {
    title: "Cozy Cafe",
    vacancy: 0,
    capacity: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
    imageHeight: 120,
  },
};

export const LongTitle: Story = {
  args: {
    title:
      "The Extraordinarily Long Named Fine Dining Restaurant with Multiple Adjectives and Descriptions",
    vacancy: 3,
    capacity: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
    href: "#",
  },
};

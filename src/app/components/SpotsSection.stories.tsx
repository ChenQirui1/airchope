import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import SpotsSection from "./SpotsSection";

const meta: Meta<typeof SpotsSection> = {
  title: "Components/SpotsView",
  component: SpotsSection,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Main title for the spots view",
    },
    subtitle: {
      control: "text",
      description: "Subtitle description for the spots view",
    },
    spots: {
      control: "object",
      description: "Array of spot objects to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const CustomTitle: Story = {
  args: {
    title: "Best Restaurants in Singapore",
    subtitle: "Hand-picked dining experiences with real-time availability",
  },
};

export const LimitedSpots: Story = {
  args: {
    title: "Limited Availability",
    subtitle: "Popular spots with limited seating",
    spots: [
      {
        id: "1",
        title: "Exclusive Fine Dining",
        vacancy: 1,
        capacity: 6,
        imageUrl:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
      {
        id: "2",
        title: "Rooftop Bar & Grill",
        vacancy: 0,
        capacity: 8,
        imageUrl:
          "https://images.unsplash.com/photo-1552566689-cf6d7bdbcc92?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
      {
        id: "3",
        title: "Chef's Table Experience",
        vacancy: 2,
        capacity: 4,
        imageUrl:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
    ],
  },
};

export const EmptyState: Story = {
  args: {
    title: "No Spots Available",
    subtitle: "Check back later for new dining opportunities",
    spots: [],
  },
};

export const ManySpots: Story = {
  args: {
    title: "All Available Spots",
    subtitle: "Browse through all our partner restaurants and cafes",
    spots: [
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
    ],
  },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import SpotCarousel from "./SpotCarousel";

const meta: Meta<typeof SpotCarousel> = {
  title: "Components/SpotCarousel",
  component: SpotCarousel,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Main title for the carousel",
    },
    subtitle: {
      control: "text",
      description: "Subtitle description for the carousel",
    },
    slideSize: {
      control: "text",
      description: "Size of each slide (px, %, or rem)",
    },
    slideGap: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Gap between slides",
    },
    withIndicators: {
      control: "boolean",
      description: "Show slide indicators",
    },
    withControls: {
      control: "boolean",
      description: "Show navigation controls",
    },
    height: {
      control: { type: "range", min: 200, max: 600, step: 20 },
      description: "Height of the carousel",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithIndicators: Story = {
  args: {
    withIndicators: true,
    title: "Trending Restaurants",
    subtitle: "Popular dining spots with available tables",
  },
};

export const NoControls: Story = {
  args: {
    withControls: false,
    withIndicators: true,
    title: "Featured Spots",
    subtitle: "Swipe to browse our featured dining locations",
  },
};

export const CompactCards: Story = {
  args: {
    slideSize: "250px",
    slideGap: "sm",
    height: 280,
    title: "Quick Browse",
    subtitle: "Compact view of available dining spots",
  },
};

export const LargeCards: Story = {
  args: {
    slideSize: "400px",
    slideGap: "lg",
    height: 400,
    title: "Premium Dining",
    subtitle: "Detailed view of premium restaurant options",
  },
};

export const LimitedSpots: Story = {
  args: {
    title: "Last Minute Availability",
    subtitle: "Limited spots available - book now!",
    spots: [
      {
        uuid: "1",
        title: "Exclusive Fine Dining",
        vacancy: 1,
        capacity: 6,
        imageUrl:
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
      {
        uuid: "2",
        title: "Rooftop Bar & Grill",
        vacancy: 0,
        capacity: 8,
        imageUrl:
          "https://images.unsplash.com/photo-1552566689-cf6d7bdbcc92?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
      {
        uuid: "3",
        title: "Chef's Table Experience",
        vacancy: 2,
        capacity: 4,
        imageUrl:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
      {
        uuid: "4",
        title: "Private Dining Room",
        vacancy: 1,
        capacity: 10,
        imageUrl:
          "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
    ],
  },
};

export const EmptyCarousel: Story = {
  args: {
    title: "No Spots Available",
    subtitle: "Check back later for new dining opportunities",
    spots: [],
  },
};

export const SingleSpot: Story = {
  args: {
    title: "Featured Restaurant",
    subtitle: "Special recommendation just for you",
    spots: [
      {
        id: "1",
        title: "Award-Winning Bistro",
        vacancy: 5,
        capacity: 12,
        imageUrl:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2550&q=80",
        href: "#",
      },
    ],
  },
};

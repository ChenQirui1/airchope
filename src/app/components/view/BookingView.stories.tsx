import type { Meta, StoryObj } from "@storybook/react";
import BookingView from "./BookingView";

const meta: Meta<typeof BookingView> = {
  title: "Views/BookingView",
  component: BookingView,
  parameters: {
    layout: "fullscreen",
    viewport: {
      defaultViewport: "iphone12promax",
    },
  },
  tags: ["autodocs"],
  argTypes: {
    arrivalTime: {
      control: "text",
      description: "The time to arrive at the restaurant",
    },
    arrivalPeriod: {
      control: { type: "select" },
      options: ["AM", "PM"],
      description: "AM or PM for arrival time",
    },
    etaMinutes: {
      control: { type: "range", min: 1, max: 60, step: 1 },
      description: "Estimated time of arrival in minutes",
    },
    restaurantName: {
      control: "text",
      description: "Name of the restaurant",
    },
    bookingStatus: {
      control: { type: "select" },
      options: ["confirmed", "arriving", "seated", "completed"],
      description: "Current booking status",
    },
    activeTab: {
      control: { type: "select" },
      options: ["HOME", "EXPLORE", "BOOKINGS"],
      description: "Currently active navigation tab",
    },
    showMap: {
      control: "boolean",
      description: "Whether to show the map section",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    arrivalTime: "02:00",
    arrivalPeriod: "PM",
    etaMinutes: 10,
    restaurantName: "Chope Restaurant",
    bookingStatus: "confirmed",
    activeTab: "EXPLORE",
    showMap: true,
  },
};

export const BookingConfirmed: Story = {
  args: {
    arrivalTime: "07:30",
    arrivalPeriod: "PM",
    etaMinutes: 15,
    restaurantName: "Maxwell Food Court",
    bookingStatus: "confirmed",
    activeTab: "BOOKINGS",
    showMap: true,
  },
};

export const CustomerArriving: Story = {
  args: {
    arrivalTime: "01:15",
    arrivalPeriod: "PM",
    etaMinutes: 5,
    restaurantName: "Fine Dining Restaurant",
    bookingStatus: "arriving",
    activeTab: "BOOKINGS",
    showMap: true,
  },
};

export const CustomerSeated: Story = {
  args: {
    arrivalTime: "12:30",
    arrivalPeriod: "PM",
    etaMinutes: 0,
    restaurantName: "Rooftop Bistro",
    bookingStatus: "seated",
    activeTab: "BOOKINGS",
    showMap: false,
  },
};

export const BookingCompleted: Story = {
  args: {
    arrivalTime: "08:45",
    arrivalPeriod: "PM",
    etaMinutes: 0,
    restaurantName: "The Gourmet Kitchen",
    bookingStatus: "completed",
    activeTab: "BOOKINGS",
    showMap: false,
  },
};

export const MorningBooking: Story = {
  args: {
    arrivalTime: "11:00",
    arrivalPeriod: "AM",
    etaMinutes: 8,
    restaurantName: "Brunch Cafe",
    bookingStatus: "confirmed",
    activeTab: "EXPLORE",
    showMap: true,
  },
};

export const LateNightBooking: Story = {
  args: {
    arrivalTime: "11:30",
    arrivalPeriod: "PM",
    etaMinutes: 20,
    restaurantName: "Night Market",
    bookingStatus: "confirmed",
    activeTab: "BOOKINGS",
    showMap: true,
  },
};

export const LongETA: Story = {
  args: {
    arrivalTime: "06:00",
    arrivalPeriod: "PM",
    etaMinutes: 45,
    restaurantName: "Distant Restaurant",
    bookingStatus: "confirmed",
    activeTab: "BOOKINGS",
    showMap: true,
  },
};

export const HomeTab: Story = {
  args: {
    arrivalTime: "01:30",
    arrivalPeriod: "PM",
    etaMinutes: 12,
    restaurantName: "Local Eatery",
    bookingStatus: "confirmed",
    activeTab: "HOME",
    showMap: true,
  },
};

export const NoMap: Story = {
  args: {
    arrivalTime: "05:15",
    arrivalPeriod: "PM",
    etaMinutes: 10,
    restaurantName: "City Center Restaurant",
    bookingStatus: "confirmed",
    activeTab: "BOOKINGS",
    showMap: false,
  },
};

export const ArrivingSoon: Story = {
  args: {
    arrivalTime: "02:00",
    arrivalPeriod: "PM",
    etaMinutes: 2,
    restaurantName: "Quick Bite",
    bookingStatus: "arriving",
    activeTab: "BOOKINGS",
    showMap: true,
  },
};

"use client";
import React from "react";
import { Card, Text, Badge } from "@mantine/core";
import { useRouter } from "next/navigation";
import { Booking } from "@/types/booking";
import { b } from "vitest/dist/chunks/suite.d.FvehnV49.js";

interface CurrentBookingModalProps {
  booking: Booking;
}

// TODO: add a current waiting to the booking, give the time for the booking
// TODO: add please arrive time: 10 minutes, add a time progress indication
// TODO: add a waiting for the booking if the booking is in waiting state

const CurrentBookingModal = ({ booking }: CurrentBookingModalProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push("/handshake");
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Card
      onClick={handleClick}
      styles={{
        root: {
          position: "fixed",
          bottom: "70px",
          zIndex: 1000,
          cursor: "pointer",
        },
      }}
    >
      <div className="flex justify-between items-start mb-2">
        <Text fw={500} size="lg">
          Current Booking
        </Text>
        <Text fw={500} size="lg" mr="md">
          {booking.uuid}
        </Text>
        <Badge
          color={booking.status === "confirmed" ? "green" : "yellow"}
          size="sm"
        >
          {booking.status}
        </Badge>
      </div>
      <Text size="sm" color="dimmed" mb="xs">
        {booking.name}
      </Text>
      <Text size="sm" color="dimmed">
        {formatDate(booking.created_at)} at {formatTime(booking.created_at)}
      </Text>
    </Card>
  );
};

export default CurrentBookingModal;

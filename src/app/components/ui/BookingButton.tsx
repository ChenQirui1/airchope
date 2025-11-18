"use client";
import { Button } from "@mantine/core";
// import { createBooking } from "../../actions/booking";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ButtonProps {
  data: string;
}

const BookingButton = ({ data }: ButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleBooking = async (restaurantId: string) => {
    setIsLoading(true);
    try {
      // const result = await createBooking(restaurantName);

      const result = await fetch(`/api/v1/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ restaurantId: restaurantId }),
      });

      if (result.status === 200) {
        alert("Booking created successfully!");
        // Redirect to the booking summary page using the returned booking ID
        // if (result.bookingId) {
        //   router.push(`/bookings/${result.bookingId}`);
        // }
      } else {
        alert(`Error: ${result.statusText}`);
      }
    } catch (error) {
      alert("Failed to create booking");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    /* create a mantine button that reads chope now */
    <Button
      size="lg"
      radius="md"
      color="blue"
      mb="xl"
      loading={isLoading}
      onClick={() => handleBooking(data)}
    >
      Chope Now
    </Button>
  );
};

export default BookingButton;

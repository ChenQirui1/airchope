"use client";
import { Button } from "@mantine/core";
import { createBooking } from "../../actions/booking";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ButtonProps {
  data: string;
}

const BookingButton = ({ data }: ButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleBooking = async (restaurantName: string) => {
    setIsLoading(true);
    try {
      const result = await createBooking(restaurantName);
      if (result.success) {
        alert(result.message);
        // Redirect to the booking summary page
        router.push(`/bookings/${Date.now()}`);
      } else {
        alert(`Error: ${result.message}`);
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

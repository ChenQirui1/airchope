"use client";

import { Button, Group } from "@mantine/core";
import { useRouter } from "next/navigation";

interface BookingActionsProps {
  bookingId: string;
}

const BookingActions = ({ bookingId }: BookingActionsProps) => {
  const router = useRouter();

  const handleReturn = () => {
    router.push("/");
  };

  const handleEndBooking = () => {
    // Add logic to end booking if needed
    console.log(`Ending booking ${bookingId}`);
    router.push("/");
  };

  return (
    <Group className="w-full flex flex-col items-center gap-4 mt-10">
      <Button
        fullWidth
        color="red"
        className="py-3 text-md font-bold tracking-wide"
        onClick={handleEndBooking}
      >
        END BOOKING
      </Button>
      <Button
        fullWidth
        variant="outline"
        color="gray"
        className="py-3 text-md font-bold tracking-wide bg-transparent border-dark-4 text-dark-0"
        onClick={handleReturn}
      >
        RETURN
      </Button>
    </Group>
  );
};

export default BookingActions;

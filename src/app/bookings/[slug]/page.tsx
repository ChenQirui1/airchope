import { Container, Title, Button, Group, Text } from "@mantine/core";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { JSONFilePreset } from "lowdb/node";

interface BookingPageProps {
  params: {
    slug: string;
  };
}

export default async function BookingSummary({ params }: BookingPageProps) {
  const { slug } = await params;

  const db = await JSONFilePreset("booking.json", {
    bookings: [] as { id: number; name: string; date: string }[],
  });
  const { bookings } = db.data;

  const booking = bookings.find((b) => b.id === Number(slug));

  if (!booking) {
    notFound();
  }

  return (
    <Container
      size="xs"
      className="flex flex-col items-center justify-center min-h-screen"
    >
      <Title order={2} my="md" className="text-lg font-semibold text-dark-0">
        Booking Summary
      </Title>
      <div className="rounded-full bg-dark-0 flex items-center justify-center w-24 h-24 my-8">
        <Check size={56} color="#222" />
      </div>
      <div className="flex items-center w-full justify-center space-x-4 mb-6">
        <span className="text-base text-dark-1">Book time</span>
        <span className="flex-1 border-b border-dashed border-dark-3 mx-2"></span>
        <span className="text-base font-medium text-dark-1">
          {new Date(booking.date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
      <Text size="lg" mb="xl" c="dimmed">
        Booking Name: {booking.name}
      </Text>
      <Group className="w-full flex flex-col items-center gap-4 mt-10">
        <Button
          fullWidth
          color="red"
          className="py-3 text-md font-bold tracking-wide"
        >
          END BOOKING
        </Button>
        <Button
          fullWidth
          variant="outline"
          color="gray"
          className="py-3 text-md font-bold tracking-wide bg-transparent border-dark-4 text-dark-0"
        >
          RETURN
        </Button>
      </Group>
    </Container>
  );
}

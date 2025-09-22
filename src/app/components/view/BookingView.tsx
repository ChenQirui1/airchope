import {
  ActionIcon,
  Button,
  SegmentedControl,
  Text,
  Title,
  Progress,
} from "@mantine/core";

interface BookingViewProps {
  arrivalTime?: string;
  arrivalPeriod?: "AM" | "PM";
  etaMinutes?: number;
  restaurantName?: string;
  bookingStatus?: "confirmed" | "arriving" | "seated" | "completed";
  activeTab?: "HOME" | "EXPLORE" | "BOOKINGS";
  showMap?: boolean;
}

export default function BookingView({
  arrivalTime = "02:00",
  arrivalPeriod = "PM",
  etaMinutes = 10,
  restaurantName = "Chope Restaurant",
  bookingStatus = "confirmed",
  activeTab = "EXPLORE",
  showMap = true,
}: BookingViewProps) {
  const getStatusMessage = () => {
    switch (bookingStatus) {
      case "arriving":
        return "Please arrive by";
      case "seated":
        return "You are seated at";
      case "completed":
        return "Thank you for dining at";
      default:
        return "Please arrive by";
    }
  };

  const getButtonText = () => {
    switch (bookingStatus) {
      case "arriving":
        return "I'M ARRIVING";
      case "seated":
        return "ORDER NOW";
      case "completed":
        return "RATE EXPERIENCE";
      default:
        return "CONNECT TO CHOPE";
    }
  };

  const getButtonColor = () => {
    switch (bookingStatus) {
      case "arriving":
        return "yellow";
      case "seated":
        return "green";
      case "completed":
        return "blue";
      default:
        return "dark";
    }
  };
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Top bar (menu, icon, actions) */}
      <header className="flex justify-between items-center px-4 py-2 bg-gray-50">
        <ActionIcon variant="default">
          <i className="fas fa-bars" />
        </ActionIcon>
        <ActionIcon variant="default">
          <i className="fas fa-pentagon" />
        </ActionIcon>
        <ActionIcon variant="default">
          <i className="fas fa-ellipsis-v" />
        </ActionIcon>
      </header>
      {/* Map area */}
      {showMap && (
        <div className="relative w-full h-56 bg-gray-200">
          {/* Overlay buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <ActionIcon variant="filled" color="gray">
              <i className="fas fa-layer-group" />
            </ActionIcon>
            <ActionIcon variant="filled" color="gray">
              <i className="fas fa-compass" />
            </ActionIcon>
          </div>
          {/* Example pin locations */}
          <div className="absolute top-1/4 left-1/3">
            <ActionIcon color="red" variant="light" size="lg">
              <i className="fas fa-map-pin" />
            </ActionIcon>
          </div>
          <ActionIcon
            variant="filled"
            color="gray"
            className="absolute bottom-3 right-3"
          >
            <i className="fas fa-cog" />
          </ActionIcon>
        </div>
      )}
      {/* Booking details */}
      <main className="flex-grow flex flex-col items-center px-6 py-6">
        <Text className="text-gray-700 mb-2" size="sm">
          {getStatusMessage()}
        </Text>
        <Title order={1} className="text-4xl mb-4">
          {arrivalTime} <span className="text-2xl">{arrivalPeriod}</span>
        </Title>
        {bookingStatus === "confirmed" || bookingStatus === "arriving" ? (
          <>
            <div className="w-full flex items-center justify-between mb-2">
              <Text size="xs" color="gray">
                ETA
              </Text>
              <Text size="xs" color="gray">
                {etaMinutes}MINS
              </Text>
            </div>
            <Progress
              value={(10 - etaMinutes) * 10}
              className="w-full mb-6"
              size="xs"
              radius="xl"
            />
          </>
        ) : (
          <div className="mb-6 text-center">
            <Text size="sm" color="gray" className="mb-2">
              {restaurantName}
            </Text>
          </div>
        )}
        <Button
          fullWidth
          size="md"
          variant="filled"
          color={getButtonColor()}
          className="mb-8"
        >
          {getButtonText()}
        </Button>
      </main>
      {/* Bottom nav */}
      <footer className="w-full border-t px-3 py-2 bg-gray-50 flex justify-between text-center text-xs">
        <span
          className={`flex-1 ${
            activeTab === "HOME" ? "font-bold border-b-2 border-black" : ""
          }`}
        >
          HOME
        </span>
        <span
          className={`flex-1 ${
            activeTab === "EXPLORE" ? "font-bold border-b-2 border-black" : ""
          }`}
        >
          EXPLORE
        </span>
        <span
          className={`flex-1 ${
            activeTab === "BOOKINGS" ? "font-bold border-b-2 border-black" : ""
          }`}
        >
          BOOKINGS
        </span>
      </footer>
    </div>
  );
}

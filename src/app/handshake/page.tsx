import { Container, Button } from "@mantine/core";
import { Hourglass } from "lucide-react";

export default function HandshakePage({ onReturn }: { onReturn?: () => void }) {
  // if waiting , show a loading spinner

  return (
    <Container
      size="xs"
      className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white"
    >
      <Button
        fullWidth
        color="dark"
        size="lg"
        className="mb-10 mt-8"
        onClick={onReturn}
      >
        RETURN
      </Button>

      <div className="flex items-center justify-center mt-10 mb-12">
        <div
          className="rounded-full bg-black flex items-center justify-center w-56 h-56"
          style={{ boxShadow: "0 0 0 16px #888" }}
        >
          <Hourglass size={128} color="white" />
        </div>
      </div>

      <div className="w-full mt-auto mb-16">
        <div className="bg-gray-700 h-5 rounded mb-2 w-4/5"></div>
        <div className="bg-gray-700 h-5 rounded w-1/5"></div>
      </div>
    </Container>
  );
}

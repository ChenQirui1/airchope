"use client";
import { useState, useEffect } from "react";
import { Container, Button, Loader } from "@mantine/core";
import { Hourglass, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function HandshakePage() {
  const [confirmed, setConfirmed] = useState(false);
  const [waiting, setWaiting] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentBooking, setCurrentBooking] = useState<string | null>(null);
  const router = useRouter();

  const [scannedTag, setScannedTag] = useState("");

  //create a mock RFID scanner using api call

  useEffect(() => {
    let buffer = "";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Enter") {
        if (buffer) {
          setScannedTag(buffer); // Trigger effect on full scan
          buffer = "";
        }
      } else {
        buffer += e.key; // Accumulate RFID tag characters
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (scannedTag) {
      // Effect to run whenever a tag is scanned
      console.log("RFID tag scanned:", scannedTag);
      // Add logic e.g., API call or UI update here

      // TODO: confirm booking logic can go here
    }
  }, [scannedTag]);
  // onReturn function to go back to home page by app router
  const handleReturn = () => {
    router.push("/");
  };

  return (
    <Container
      size="xs"
      className="flex flex-col items-center justify-center min-h-screen text-white"
    >
      <Button
        fullWidth
        color="dark"
        size="lg"
        className="mb-10 mt-8"
        onClick={handleReturn}
      >
        RETURN
      </Button>

      {/* Status Text */}
      <div className="text-center mb-6">
        {waiting && (
          <>
            <h2 className="text-2xl font-bold mb-2">
              Waiting for Confirmation
            </h2>
            <p className="text-gray-300">
              Please wait while we confirm your booking...
            </p>
            {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
          </>
        )}
        {confirmed && currentBooking && (
          <>
            <h2 className="text-2xl font-bold mb-2 text-green-400">
              Confirmed!
            </h2>
            <p className="text-gray-300">
              Your booking at{" "}
              <span className="font-semibold">{currentBooking}</span> is ready
            </p>
          </>
        )}
      </div>

      <div className="flex items-center justify-center mt-10 mb-12">
        <div
          className={`rounded-full flex items-center justify-center w-56 h-56 transition-all duration-700 ${
            waiting
              ? "bg-black shadow-[0_0_0_16px_rgba(180,180,180,1)] animate-pulse"
              : "bg-black"
          }`}
        >
          {waiting ? (
            <Hourglass size={128} color="white" />
          ) : (
            <CheckCircle size={128} color="white" />
          )}
        </div>
      </div>
      {/* <div className="w-full mt-auto mb-16"> */}
      {/* <div className="bg-gray-700 h-5 rounded mb-2 w-4/5"></div>
        {!waiting && <div className="bg-gray-700 h-5 rounded w-1/5"></div>}
      </div> */}
    </Container>
  );
}

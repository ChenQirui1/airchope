"use client";
import { Book, Compass, Home } from "lucide-react";
import { useRouter } from "next/navigation";

//TODO: Fix the footer to use buttons instead of icons for navigating

const AppFooter = () => {
  const router = useRouter();

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        width: "100%",
        height: 60,
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        backgroundColor: "black",
        zIndex: 1000,
      }}
    >
      <Home size={24} onClick={() => router.push("/")} />
      <Compass size={24} onClick={() => router.push("/explore")} />
      <Book size={24} onClick={() => router.push("/bookings")} />
    </div>
  );
};

export default AppFooter;

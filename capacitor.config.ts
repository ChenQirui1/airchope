import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.example.app",
  appName: "airchope",
  webDir: "public",
  server: {
    url: "https://your-production-domain.com", // Your deployed Next.js app
  },
};

export default config;

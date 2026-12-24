import type { NextConfig } from "next";

const pollIntervalMs = Number(process.env.WATCHPACK_POLLING);

const nextConfig: NextConfig = {
  // Opt in locally when Linux has exhausted the user's inotify instances.
  watchOptions: pollIntervalMs > 0 ? { pollIntervalMs } : undefined,
  allowedDevOrigins: ["192.168.1.70", "192.168.1.*", "localhost:3000"],
};

export default nextConfig;

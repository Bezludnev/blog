import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const blobHostname = process.env.NEXT_PUBLIC_BLOB_HOSTNAME;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [{ source: "/feed", destination: "/notes", permanent: true }];
  },
  images: {
    remotePatterns: blobHostname
      ? [
          {
            protocol: "https",
            hostname: blobHostname,
            port: "",
            pathname: "/**",
          },
        ]
      : [],
  },
};

export default withPayload(nextConfig);

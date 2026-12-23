import type { NextConfig } from "next";

const config: NextConfig = {
  // Only the widget page may be framed by other websites.
  async headers() {
    return [{ source: "/((?!widget$).*)", headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'self'" }] }];
  },
};
export default config;

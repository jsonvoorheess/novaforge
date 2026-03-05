import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: { silenceDeprecations: ["legacy-js-api"] },
  reactCompiler: true,
};

export default nextConfig;

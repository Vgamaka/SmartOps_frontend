import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repositoryName = "SmartOps_frontend";

export default defineConfig(({ command }) => ({
  base: command === "build" ? `/${repositoryName}/` : "/",
  plugins: [react()],
}));

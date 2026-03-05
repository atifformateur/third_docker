import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configuration minimale de Vite pour une application React
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});


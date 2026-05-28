import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages base path — matches repo name github.com/juveniusm/ernstapp
const REPO_BASE = "/ernstapp/";

export default defineConfig({
  plugins: [react()],
  base: REPO_BASE,
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
    plugins: [react()],
    server: {
        // Bind to localhost by default; opt in to LAN testing via VITE_DEV_HOST=true or `vite --host`
        host: process.env.VITE_DEV_HOST === "true" ? true : "localhost",
        cors: false,
        fs: {
            strict: true,
        },
    },
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});

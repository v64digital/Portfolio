





import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  
  nitro: { preset: "node-server" },
  vite: { optimizeDeps: { include: ["framer-motion"] } },
  tanstackStart: {
    
    
    server: { entry: "server" },
  },
});

import { defineConfig } from "rolldown";
import nodeExternals from "rollup-plugin-node-externals";

export default defineConfig({
  input: "index.ts",
  plugins: [
    nodeExternals(),
  ],
  output: {
    file: "dist/index.js",
  }
});

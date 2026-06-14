import path from "node:path";


export default {
  entry: {
    app: "./src/index.js",
  },
  module: {
    rules: [],
  },
  output: {
    filename: "main.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
};

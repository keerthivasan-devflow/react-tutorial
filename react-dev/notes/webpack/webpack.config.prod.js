const path = require("path");
const webpack = require("webpack");

export default {
  mode: "production",
  entry: "source file path",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
  },
  devServer: {
    static: {
      directory: path.resolve(__dirname, "./"),
    },
  },
  module: {
    rules: [
      {
        test: "/\.ts$/",
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  // Automatically removes old output files and generates a fresh bundle for the production build
  plugins: [new webpack.ProcessPlugin()],
};

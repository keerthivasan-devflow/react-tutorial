const path = require("path");

export default {
  mode: "development",
  entry: "source file path",
  output: {
    // “The output path must be specified as an absolute path, not a relative one,
    // to define exactly where the bundled file will be generated.
    path: path.resolve(__dirname, "dist"),

    // Filename of the output file.
    filename: "bundle.js",
    publicPath: "/dist/",
  },
  devtool: "inline-source-map",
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
    // Enable the sourceMap option in tsconfig.json to allow proper resolution when debugging TypeScript files in Browsers.
    extensions: [".ts", ".js"],
  },
};

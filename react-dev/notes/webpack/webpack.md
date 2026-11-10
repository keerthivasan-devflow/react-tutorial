## Webpack Bundler

Webpack is a free and open-source tool which is used for bundling and minification of your javascript files. By bundling files together, webpack reduces the number of HTTP requests a browser need to make that can significantly improve your loading speed of your website.

## Webpack Configuration Setup

1. Initialize project - `npm init`
2. Install core packages - `npm install --save-dev webpack webpack-cli webpack-dev-server`
3. Install TypeScript support - `npm install --save-dev typescript ts-loader`
4. Configure tsconfig.json with target, module, and rootDir
5. Create `webpack.config.js`
6. Remove .js extensions in imports - Webpack resolves automatically
7. Add scripts in package.json
   - For Development - `"build": "webpack"`
   - For Production- `"build": "webpack --config webpack.config.prod.js"`
   - For Local Development Server - `"start": "webpack server"`
8. Development build - Minimal optimization
9. Production build - Install the required and latest webpack plugin
## PART - 1

## Git Configuration

We have pushed all our code to the Git repository by following these steps:

1. Create a GitHub account and log in.
2. Create a new remote repository for your React project (you can create as many repositories as you need).
3. Run the following to make your project folder as local git repository
   - `git init`
4. By default, Git will point to the master branch. Create a new development branch and switch to it
   - `git checkout -b react-dev` (OR) `git branch react-dev` and `git checkout react-dev`
5. Add all your files to Git
   - `git add .`
6. Add a commit message
   - Note: documentation for what was altered, added, or fixed in the code at that point in the project’s history.
   - `git commit -m "commit message"`
7. Link your local Git repository to the remote repository
   - `git remote add origin "your git repo HTTPS URL"`
8. Push your code to the remote repository
   - `git push origin react-dev`

## Production-Ready Code

- Minification
- Bundling
- Code Splitting
- Chunking
- Image Optimization
- Compression and so forth

1. Is React by itself enough to build production‑ready applications, or do we need additional libraries and tools to make apps robust and performant?

- React alone isn’t sufficient to build production‑ready applications. In reality, creating a robust, production‑grade app requires additional libraries and tools alongside React to handle aspects like routing, state management, optimization, and performance tuning.

## What is Node Package Manager (NPM)?

- https://github.com/npm/npm-expansions
- NPM is not just a Node Package Manager; It doesn't have any particular full form of NPM.
- It manages all the packages. How?
- It serves as a central repository for the largest package manager, where all the essential core npm libraries are hosted. If you want to add any utilities, libraries, or packages, you can use NPM. _The “newer versions” that npm can install come from the npm registry — a central online database of packages maintained by npm (hosted at registry.npmjs.org)_
- When you create a React app using `npx create-react-app`; NPM is included by default, so you don't need to configure it separately.

## What is a package?

- A package is a file or directory that is described by a package.json file. A package must contain a package.json file in order to be published to the npm registry.

- A module is a single file or unit of code that can be imported/exported. In JavaScript, every file can be treated as a module.
- Packages are made up of multiple modules, and dependencies are collections of packages.

## Modules vs Packages vs Dependencies

1. Module → A module is a single file or a collection of files that contain code for a specific functionality. In Node.js, each JavaScript file is treated as a separate module. You can export functions, objects, or variables from a module to make them accessible in other parts of your application. Modules are used to organize and reuse code. For example, `fs` is a built-in module in Node.js for working with the file system.

2. Package → A package is a collection of related modules bundled together. It often includes a `package.json` file, which describes the package, its metadata, dependencies, and scripts. A package can be installed from the npm (Node Package Manager) registry or created locally. For example, `express` is a popular package that provides a framework for building web applications.

3. Dependency → A dependency is a package or module that your application relies on to function correctly. Dependencies are often specified in a `package.json` file and can be installed using npm. These dependencies could be external libraries, frameworks, or utility modules. For example, if you're building a web app with Node.js, you might add `express` as a dependency for routing and server setup.

## Let's integrate npm into our project

- Step 1: You can execute the command - `npm init` or `npm init -y`

- Package Name
- Version
- Description
- Entry Point
- Test Command
- Git Repository
- Keywords
- Author
- License (ISC is default)
- Finally, package.json file will be created

What is the package.json file? → This file contains the basic configuration for NPM but why is this file necessary? Your project may rely on certain other packages as well. These are called dependencies, and NPM will manage them for you. NPM keeps track of information about these dependencies in the `package.json` file. React project cannot be managed, installed, or deployed properly without it.

## Two ways of installing dependencies

- Dev dependency → For development environment - `npm install -D dependency_name`
- Normal dependency → For both development and production environment

1.  Project metadata: Contains the project’s name, version, description, and author.
2.  Dependencies: Lists all external libraries your app needs (e.g., react, react-dom).
3.  DevDependencies: Lists tools needed only during development (e.g., testing libraries, bundlers).
4.  Scripts: Defines shortcut commands like npm run start, npm run build, or npm run test.
5.  Configuration: Can include settings for linters, build tools, or publishing options.

## Risks & Best Practices

1. Always commit package.json and package-lock.json so dependency versions remain consistent.
2. Don’t push node_modules to GitHub — it’s auto-generated from package.json.
3. Use semantic versioning (^18.0.0) to control updates safely.
4. Keep scripts clean — avoid cluttering with unused commands.

## Let's start installing most important dependency / Let's install bundler (PARCEL)

- What is bundler?
- What is parcel?
- What is webpack?
  A bundler is a tool that combines and optimizes project files for production. Tools like Parcel and Webpack bundle your code by performing tasks such as minification, compression, and cleaning up the code, ensuring that your project is production-ready. _Bundler is the most important package in our project._

- Note: When initializing a React application with create-react-app, it uses the webpack bundler and Babel. https://create-react-app.dev/
- Step 2: But we generally use: `npm install -D parcel`

## Caret vs Tilde Operator in package.json

- https://stackoverflow.com/questions/22343224/whats-the-difference-between-tilde-and-caret-in-package-json

- **Example:** `"parcel": "^2.13.3"`
- Tilde → upgrade the dependency to patch version
- Caret → upgrade the dependency to minor version but it is really a good practice. Read, why?
- No Symbol → the project will always use that specific version and will not automatically update to newer versions.

**Backward compatibility** means that a newer version of a system, language, or software is designed to still support features, syntax, or behavior from older versions — so that existing code or applications don’t break when the system is updated.

## Version Numbers - MAJOR.MINOR.PATCH

**Patch version (e.g., 4.19.2 → 4.19.3)** when bug fixes or minor improvements are made that does not affect existing features or cause breaking changes, therefore upgrading to a new patch version is generally safe.

**Minor version (e.g., 4.19.2 → 4.20.3)** New features are added in a backward-compatible way, without removing existing code.

**Major version (e.g., 4.x.x → 5.0.0)** Updating major version may break existing code because existing behaviour is changed or removed.

## npm update vs npm install

1. When you run npm update npm queries the registry to see if newer versions exist that satisfy the range in package.json. If it finds, it downloads that latest package from the registry and updates your lock file.
2. When you run npm install, npm looks at your lock file first. If the lock says react@4.2.1, it installs that version directly (even though 4.9.0 exists in the registry). Only if you delete the lock file or start fresh will npm resolve the range against the registry again.

## What is package-lock.json file?

Both the package.json and package-lock.json files should be pushed to the Git repository.

- `package.json:` Specifies latest versions of dependencies.
- `package-lock.json:` Records the exact versions of dependencies.

1. What is the integrity property in parcel within the package-lock.json file?
   The integrity property ensures that the development and production environments use the same version of a package, solving version discrepancies.

2. what is .gitignore file?
3. What are transitive dependencies in package.json?

4. How many package.json files are typically found in a single project?
   Each dependency will have its own package.json.

5. What happens if node_modules gets deleted accidentally?
   node_modules can be re-generated by running `npm install` if both the package.json and package-lock.json files are available. No need to push the node_modules folder into the Git repository also.

## PART - 2

1. What is the difference between `npm and npx`

- If the package is already installed locally, npx uses that version.
- If not, it downloads the package into the npm cache and executes it.

## Why CDN links are not the recommended approach

- CDN links are not ideal for working with React because they are typically imported using script tags with a `src` attribute, which points to a URL. This results in a separate network call to fetch the required code for the project, making it costly and inefficient. Instead, the code can be easily accessed through NPM in the `node_modules` folder, avoiding the need for extra network requests.

- Additionally, when the version of React changes, you would need to manually update the URL. With NPM, however, it handles version management automatically during installation or upgrades.

## Why parcel?

- Parcel creates the development build and hosts it on a local server at port 1234.
- Parcel Features → https://parceljs.org/ | https://parceljs.org/features/development/
  - Zero Configuration → which makes beginner-friendly
  - npx parcel index.html (dev build) and host it on a local server
  - Hot Module Replacement (automatically refreshes the page) → Parcel uses File Watching Algorithm (written in C++)
  - Faster Builds with support for caching and multi-core processing (try to save file and check terminal)
    **Bundling refers to the process of combining all the files into a single compressed file after minification, compression, and other optimizations. While the size of the resulting file may be larger, bundling is still necessary. This is because, in a project with 100 files, it's inefficient to load each file individually. Instead, loading smaller bundles of these files is more efficient, a technique known as code splitting. This process improves performance by reducing the number of requests made for each file.**
  - Image Optimization
  - Minification
  - Compression
  - Content Hashing
  - Code Splitting / Chunking / Dynamic Bundling OR Import / Lazy Loading - Logical separation of codes [on-demand loading]
  - Differential Bundling → Browsers compatibility
  - Diagnostic Features → Error Handling Features
  - HTTPS
  - Tree Shaking / Dead Code Elimination → Process of eliminating unused code during build process → leads to fatser load times and better performance

**How to create a production build using Parcel?**

- Run the command `npx parcel build index.html`. However, you may encounter an error if the App.js entry point specified in the package.json file conflicts with the entry point used by npm and Parcel. To resolve this, remove the entry point from the package.json and then run the command again.

- Afterwards, the production build will be generated in the dist folder, where you'll find the production-ready code.

Workflow:

- **Local Environment** → Git Repository
- **Git Repository** → Server

Once on the server, it fetches all the required code from the Git repository and runs necessary commands such as:

- `npm init` → Initializes both `package.json` and `package-lock.json`
- `npm install` → Installs all the required dependencies
- `npx parcel build index.html` → Builds the project for production

This is why certain files and folders are not pushed to Git, as specified in the `.gitignore` file.

Additionally, we have seen the concept of browserslist → https://browserslist.dev/

**Differential Bundling**
It is a technique that creates different bundles for modern and older browsers to optimize performance and compatibility. It essentially allows you to deliver separate JavaScript bundles based on the capabilities of the user's browser.

- **For modern browsers**: Parcel creates a bundle that uses the latest JavaScript features, such as ES6+ syntax and modules, that these browsers can handle natively.
- **For older browsers**: It creates a separate bundle with polyfills and transpiled code (using tools like Babel) to ensure compatibility with older browser versions that don't support modern JavaScript features.

By using differential bundling, Parcel ensures that users with modern browsers get smaller, faster bundles without unnecessary polyfills or transformations, while still supporting older browsers with the appropriate fallbacks.

This technique improves load times and overall performance by serving optimized code for different browser environments.

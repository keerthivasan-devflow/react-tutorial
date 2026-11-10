## PART - 1

1. How to write a "Hello World" program using pure HTML?
2. How to write a "Hello World" program using JavaScript? (using DOM API)
3. How to write a "Hello World" program using React?
   - Everything about Content Delivery Network (CDN) links:
     1. What are the two types of links available for React? - `react.development.js` and `react-dom.development.js`
     2. Why can't we merge these two files into one?
     3. What are the advantages and disadvantages of using a Content Delivery Networks?
     4. What is the purpose of the `crossorigin` attribute?

## Integrating React Into Project Via Content Delivery Network

- When you import the official CDN links into your project, you gain access to all the resources related to React, allowing you to utilize its full functionality.

- After adding the CDN links to your project, open Chrome's Developer Tools, type "React" in the console, and press Enter to experience the power of React. This method confirms that React is properly integrated into your project via CDN.

- The source code available through these CDN links is written by Facebook Developers (specifically for React) and is written in pure Vanilla JavaScript.

## Why React and ReactDOM are separate links

1.  **`react.development.js` - This file contains the core functionality of react for building components.**

- This is the core library. It provides the ability to define components, manage state, handle hooks, and describe what the UI should look like. But React alone doesn’t know how to render anything to the screen.

2.  **`react-dom.development.js`**

- This is the renderer for the web. It takes the React components you define and actually mounts them into the browser’s DOM. Without ReactDOM, React wouldn’t know how to display your components in the browser.

- In summary, They are separate to follow the separation of concerns: React (`react.development.js`) manages the component logic, while ReactDOM (`react-dom.development.js`) is responsible for taking that logic and updating the real DOM in the browser.

## PART - 2

1. How to create a "Hello World" using React?
2. What is `React.createElement()` and how many arguments can it accept?
3. What is the `ReactDOM.createRoot()` method?
4. What is the `render()` method?
   The `render()` method is responsible for taking the React element as an argument, converting it into the corresponding DOM element (e.g., an `h1` tag), and placing it into the DOM tree so that the browser can understand and display it.

5. What is the most expensive (time consuming) operation on a webpage?
   DOM Operation - When a webpage becomes more interactive and the DOM tree changes frequently, this operation becomes costly. To optimize this, libraries have been introduced.

## PART 3

1. Explain the second parameter in React.createElement()?
2. What does React.createElement() actually return?
3. Is JSX required to build a React component?

## Possible Attributes In An Object - React.createElement()

1. "key": unique identifier for React’s reconciliation (not part of props).
2. "ref": reference to access the DOM node directly.
3. "className": applies CSS class "primary" to the button.
4. "style": inline style object, here setting text color to blue.
5. "onClick": event handler that shows an alert when clicked.
6. "customProp": arbitrary custom property passed to the element.
7. "Click Me": child text node rendered inside the button.

## PART 4

1. How to create hierarchial structure of React Elements in React?
2. How to create siblings React Element?
3. What is the outcome of executing the code line below?
   `const Header = React.createElement("div", {}, "Hello World From React");`

- React doesn’t immediately create a DOM node. Instead, it returns a plain JavaScript object called a React element.
- React elements by themselves don’t render anything. The rendering happens when you pass them to ReactDOM.
- ReactDOM receives the React element object.
- It walks through the object and builds a virtual DOM tree — an in-memory representation of what the UI should look like.
- ReactDOM then compares this virtual DOM tree with the actual browser DOM.
- It creates or updates the necessary real DOM nodes (<div>Hello World From React</div>) and inserts them into the page.

## Crossorigin Attribute

- Refer: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/crossorigin

1. crossorigin attribute

- The crossorigin attribute, valid on the <audio>, <img>, <link>, <script>, and <video> elements.
- This provides support for CORS, defining how the element handles cross-origin requests.
- An invalid keyword and an empty string will be handled as the anonymous keyword.
- Why this rule exists: It ensures predictable behavior: instead of failing or throwing an error, the browser falls back to the safest option (anonymous). This prevents accidental leakage of cookies or authentication data when developers mistype or omit the value.

- When you load a script from different domain, the browser will block certain operations for security reasons unless the server explicitly allows it. Therefore, this controls whether and how the script should be allowed to interact with resources from different origins while respecting security policies like CORS (Cross-Origin Resource Sharing).

- "anonymous" (default) - Request will be made without any credentials
  If the server responds with a valid CORS header (e.g., Access-Control-Allow-Origin), the script is executed. Otherwise, the browser will block the script.
- "use-credentials"
  The server must include the Access-Control-Allow-Credentials header, and the Access-Control-Allow-Origin header must not be set to \* (it must specify a specific domain).

  The credentials are sent along with the request, and the server must respond with the correct CORS headers that allow the use of credentials.

1. Framework vs. Library
   - React can be applied to specific sections of your website and you can even integrate it into an existing project.
   - A framework requires that the entire application be built using that framework.

## Part 5

1. Is it necessary to include the crossorigin attribute in our own script tag, such as <script src="App.js">?
2. What happens if we change the sequence or order of script tags? `Refer to beginner.html`

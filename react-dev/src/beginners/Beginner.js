import React from "react";
import { createRoot } from "react-dom/client";

// Example 1: How to create a Hello World using React.createElement()
// React.createElement() => Returns an object => when rendered(Object) becomes HTML Element
const Header = React.createElement("div", {}, "Hello World From React");

// Example 2: Possible attributes - Check Notes(01-React-Basics-Concepts)

// Example 3: React Component Using JSX
// JSX => React Element => Object => when rendered(Object) becomes HTML Element
const Banner = <div>Banner Component Demonstration - Using JSX</div>;

// Example 4: How to create siblings elements
const Container = React.createElement(
  "div",
  { className: "container" },
  React.createElement("h1", null, "Orange"),
  React.createElement("p", null, "Orange is sour and sweet!"),
);

// Example 5: How to create a nested structure of HTML Elements
const PageLayout = React.createElement(
  "div",
  null,
  React.createElement(
    "header",
    null,
    React.createElement("h1", null, "Header Component"),
  ),
  React.createElement(
    "main",
    null,
    React.createElement("p", null, "Content Component"),
  ),
  React.createElement(
    "footer",
    null,
    React.createElement("p", null, "Footer Component"),
  ),
);

// Example 5: To illustrate again the nested structure of HTML Elements like parent-child pattern
const Example = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child1" },
    React.createElement("p", {}, "Paragraph 1 Content"),
    React.createElement("p", {}, "Paragraph 1 Content"),
  ),
  React.createElement("div", { id: "child2" }, [
    React.createElement("p", {}, "Paragraph 2 Content"),
    React.createElement("p", {}, "Paragraph 2 Content"),
  ]),
);

// Example 6: Group HTML Elements Using React.Fragment
const Fragment = function () {
  return React.createElement(
    React.Fragment,
    null,
    React.createElement("h1", null, "Python"),
    React.createElement("p", null, "Python is highly an object-oriented language"),
  );
};

// Example 7: Actual React Component
const Beginner = () => {
  return (
    <>
      <h1 className="font-semibold text-2xl text-center m-2">
        Traditional way of writing react components
      </h1>
      <div className="border border-amber-300 mx-auto w-6/12 m-10 p-10">
        {Header}
        {Banner}
        {Container}
        {PageLayout}
        {Example}
        {Fragment()}
      </div>
    </>
  );
};

export default Beginner;

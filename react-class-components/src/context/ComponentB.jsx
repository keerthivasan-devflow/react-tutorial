import { Component } from "react";
import ComponentC from "./ComponentC";

class ComponentB extends Component {
  render() {
    return (
      <div>
        <h1>Component B</h1>
        <ComponentC />
      </div>
    );
  }
}

export default ComponentB;

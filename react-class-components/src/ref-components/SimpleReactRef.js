import { Component, createRef } from "react";

class SimpleReactRef extends Component {
  constructor(props) {
    super(props);
    this.inputRef = createRef();
  }

  componentDidMount() {
    this.inputRef.current.focus();
  }

  render() {
    return (
      <>
        <form>
          <input type="text" ref={this.inputRef} />
        </form>
      </>
    );
  }
}

export default SimpleReactRef;

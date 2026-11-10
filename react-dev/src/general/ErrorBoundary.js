import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, info) {
    console.log("error: ", error);
    console.log("info: ", info);
  }

  render() {
    return this.state.hasError ? (
      <div>
        <h1>This is actually a fallback UI</h1>
        <h3>Something went wrong! please check hero component.</h3>
      </div>
    ) : (
      this.props.children
    );
  }
}

export default ErrorBoundary;

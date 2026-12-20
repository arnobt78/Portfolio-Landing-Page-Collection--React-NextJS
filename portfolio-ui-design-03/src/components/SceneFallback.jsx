import { Component } from "react";

// Keep the portfolio usable if its decorative computer scene cannot load.
export default class SceneFallback extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <p role="status" className="absolute bottom-2 inset-x-0 text-center text-secondary pointer-events-none">3D preview unavailable.</p>;
    }
    return this.props.children;
  }
}

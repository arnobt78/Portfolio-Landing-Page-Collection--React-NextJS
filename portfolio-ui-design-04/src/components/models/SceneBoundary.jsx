import { Component } from "react";

export const SceneFallback = () => (
  <p className="p-4 text-center text-white-50">3D preview unavailable.</p>
);

// A failed decorative 3D scene must not remove the rest of the portfolio.
export default class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children;
  }
}

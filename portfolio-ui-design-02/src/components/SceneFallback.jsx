import { Component } from "react";

// A failed decorative WebGL scene must not take the portfolio content down with it.
export default class SceneFallback extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

import React, { Component } from "react";
import Switch from "react-switch";

class ToggleIcon extends Component {
  constructor(props) {
    super(props);
    this.state = { checked: false };
    this.handleChange = this.handleChange.bind(this);
  }
  handleChange(checked) {
    this.setState({ checked });

    // const checkedValue = this.state.checked;
    // this.props.onSelectChecked(checkedValue);
    // console.log("checkedValue,,,,", checkedValue);
  }
  render() {
    return (
      <label className="mt-2">
        <Switch onChange={this.handleChange} checked={this.state.checked} />
      </label>
    );
  }
}

export default ToggleIcon;

import React from "react";
import { fetchCourseById } from "../api/mockApi";

export default class ProfileClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "Guest",
      bio: "",
      favoriteCourse: ""
    };
  }

  componentDidMount() {
    // pretend to fetch user profile
    document.title = `${this.state.name} • Profile`;
    // Example: attach global listener
    window.addEventListener("resize", this.handleResize);
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.handleResize);
  }

  handleResize = () => {
    // cleanup demonstration
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile saved: " + JSON.stringify(this.state));
  };

  render() {
    return (
      <div>
        <h2>Profile (Class Component)</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            Name
            <input name="name" value={this.state.name} onChange={this.handleChange} />
          </label>
          <br />
          <label>
            Bio
            <textarea name="bio" value={this.state.bio} onChange={this.handleChange} />
          </label>
          <br />
          <button>Save</button>
        </form>
      </div>
    );
  }
}

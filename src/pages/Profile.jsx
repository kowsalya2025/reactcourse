import React, { Component } from "react";

class Profile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "John Doe",
      email: "john@example.com",
      enrolledCourses: ["React Basics", "Advanced JS"],
    };
  }

  componentDidMount() {
    // Example lifecycle usage
    document.title = `${this.state.name} - Profile`;
  }

  render() {
    const { name, email, enrolledCourses } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h2>User Profile</h2>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>

        <h3>Enrolled Courses:</h3>
        <ul>
          {enrolledCourses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Profile;

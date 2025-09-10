// Courses.jsx
import React from "react";
import { useUserContext } from "../contexts/UserContext";

const Courses = () => {
  const { user } = useUserContext();

  return (
    <div>
      <h1>Courses Page</h1>
      {user ? <p>Welcome, {user.name}</p> : <p>Please log in to enroll in courses.</p>}
    </div>
  );
};

export default Courses;

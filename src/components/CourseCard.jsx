
import React from "react";

const CourseCard = ({ course, isEnrolled, onEnroll }) => {
  const { id, title, instructor, price, lessons } = course;

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "8px",
      width: "250px"
    }}>
      <h3>{title}</h3>
      <p><strong>Instructor:</strong> {instructor || "No instructor assigned"}</p>
      <p><strong>Price:</strong> ${price}</p>

      <h4>Lessons:</h4>
      <ul>
        {lessons.map((lesson, idx) => (
          <li key={idx}>{lesson}</li>
        ))}
      </ul>

      {!isEnrolled ? (
        <button onClick={() => onEnroll(id)}>Enroll Now</button>
      ) : (
        <p style={{ color: "green" }}>✅ Enrolled</p>
      )}
    </div>
  );
};

export default CourseCard;

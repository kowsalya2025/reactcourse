import React from "react";
import { useParams } from "react-router-dom";

export default function LessonView() {
  const { courseId, lessonId } = useParams();
  return (
    <div>
      <h3>Lesson: {lessonId}</h3>
      <p>Belongs to course {courseId}</p>
      <p>(lesson content goes here)</p>
    </div>
  );
}

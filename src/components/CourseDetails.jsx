import React, { useEffect, useState } from "react";
import { Outlet, Link, useParams } from "react-router-dom";
import { fetchCourseById } from "../api/mockApi";

export default function CourseDetails() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchCourseById(courseId)
      .then(c => { if (mounted) setCourse(c); })
      .catch(() => setCourse(null));
    return () => (mounted = false);
  }, [courseId]);

  if (!course) return <p>Course not found.</p>;

  return (
    <div>
      <h2>{course.title}</h2>
      <p>Instructor: {course.instructor ?? "No instructor assigned"}</p>

      <h4>Lessons</h4>
      <ul>
        {course.lessons.map(l => (
          <li key={l.id}>
            <Link to={`lessons/${l.id}`}>{l.title}</Link>
          </li>
        ))}
      </ul>

      {/* nested route renders LessonView here */}
      <Outlet />
    </div>
  );
}

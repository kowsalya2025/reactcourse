import React, { useContext, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Courses from "./components/Courses";
import CourseDetails from "./components/CourseDetails";
import LessonView from "./components/LessonView";
import ProfileClass from "./components/ProfileClass";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { UserContext } from "./contexts/UserContext";
import ProfileWrapper from "./pages/ProfileWrapper";

export default function App() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = user ? `${user.name} • CourseApp` : "CourseApp";
  }, [user]);

  return (
    <div>
      <nav className="nav">
        <Link to="/">Home</Link> |
        <Link to="/courses">Courses</Link> |
        <Link to="/profile">Profile</Link> |
        {!user ? <Link to="/login">Login</Link> : <span>Hi, {user.name}</span>}
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<h2>Welcome to CourseApp</h2>} />
          <Route path="/login" element={<Login />} />

          <Route path="/profile" element={<ProfileWrapper />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:courseId" element={<CourseDetails />}>
            <Route path="lessons/:lessonId" element={<LessonView />} />
          </Route>
          <Route path="/profile" element={<ProfileWrapper />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileClass />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<h3>404 — Not Found</h3>} />
        </Routes>
      </main>
    </div>
  );
}


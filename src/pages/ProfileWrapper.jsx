// src/pages/ProfileWrapper.jsx
import React from "react";
import Profile from "./Profile";
import useAuthRedirect from "../hooks/useAuthRedirect";

const ProfileWrapper = () => {
  const user = useAuthRedirect(); // redirects if not logged in
  return user ? <Profile /> : null;
};

export default ProfileWrapper;


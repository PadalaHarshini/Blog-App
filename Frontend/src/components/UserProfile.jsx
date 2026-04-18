import React from "react";
import { useNavigate } from "react-router";
import { userAuth } from "../stores/userAuth";

function UserProfile() {
  const logout = userAuth((state) => state.logout);
  const currentuser = userAuth((state) => state.currentuser);
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-lg bg-white p-6 shadow">
        <h1 className="mb-3 text-2xl font-bold text-slate-800">User Profile</h1>
        <p className="mb-1 text-slate-700">
          Name: {currentuser?.firstName} {currentuser?.lastName}
        </p>
        <p className="mb-6 text-slate-700">Email: {currentuser?.email}</p>
        <button onClick={onLogout} className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700">
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserProfile;

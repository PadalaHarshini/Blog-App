import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const onRegister = async (newUser) => {
    const { role, profileImageUrl, ...userObj } = newUser;
    const normalizedRole = role?.trim().toUpperCase();

    try {
      if (normalizedRole === "USER") {
        const formData = new FormData();
        Object.keys(userObj).forEach((key) => {
          formData.append(key, userObj[key]);
        });
        if (profileImageUrl?.[0]) {
          formData.append("profileImageUrl", profileImageUrl[0]);
        }

        await axios.post("http://localhost:4000/user-api/users", formData, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        });
      } else if (normalizedRole === "AUTHOR") {
        await axios.post(
          "http://localhost:4000/author-api/users",
          { ...userObj, role: "AUTHOR" },
          { withCredentials: true }
        );
      } else {
        toast.error("Please select a role");
        return;
      }

      toast.success("Registration successful");
      navigate("/login");
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || "Registration failed");
    }
  };

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-100 px-4">
      <form onSubmit={handleSubmit(onRegister)} className="w-full max-w-md bg-white p-5 rounded-lg shadow">
        <h1 className="text-3xl text-purple-600 text-center font-extrabold mb-5">Register Here</h1>
        <div className="flex items-center gap-4 mb-5">
          <span className="font-bold text-lg text-gray-700">Select role</span>
          <label>
            <input type="radio" value="USER" {...register("role", { required: true })} /> User
          </label>
          <label>
            <input type="radio" value="AUTHOR" {...register("role", { required: true })} /> Author
          </label>
        </div>
        {errors.role && <p className="mb-2 text-sm text-red-600">Role is required</p>}

        <input
          {...register("firstName", { required: true })}
          placeholder="first name"
          className="w-full p-2 mb-3 bg-gray-200 rounded"
        />
        {errors.firstName && <p className="text-red-500 mb-2">First name is required</p>}

        <input
          {...register("lastName", { required: true })}
          placeholder="last name"
          className="w-full p-2 mb-3 bg-gray-200 rounded"
        />
        {errors.lastName && <p className="text-red-500 mb-2">Last name is required</p>}

        <input
          type="email"
          {...register("email", { required: true })}
          placeholder="email"
          className="w-full p-2 mb-3 bg-gray-200 rounded"
        />
        {errors.email && <p className="text-red-500 mb-2">Email is required</p>}

        <input
          type="password"
          {...register("password", { required: true })}
          placeholder="password"
          className="w-full p-2 mb-3 bg-gray-200 rounded"
        />
        {errors.password && <p className="text-red-500 mb-2">Password is required</p>}

        <input
          type="file"
          accept="image/png, image/jpeg"
          {...register("profileImageUrl")}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) {
              setPreview(null);
              return;
            }
            if (!["image/jpeg", "image/png"].includes(file.type)) {
              toast.error("Only JPG or PNG allowed");
              return;
            }
            if (file.size > 2 * 1024 * 1024) {
              toast.error("File size must be less than 2MB");
              return;
            }
            setPreview(URL.createObjectURL(file));
          }}
          className="mb-2"
        />

        {preview && (
          <div className="mt-3 mb-3 flex justify-center">
            <img src={preview} alt="Preview" className="w-24 h-24 object-cover rounded-full border" />
          </div>
        )}

        <button
          disabled={isSubmitting}
          className="bg-cyan-500 text-white px-6 py-2 rounded w-full hover:cursor-pointer hover:bg-blue-700 disabled:opacity-70"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register;

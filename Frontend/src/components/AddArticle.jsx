import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { userAuth } from "../stores/userAuth";
import { useNavigate } from "react-router";

function AddArticle() {
  const navigate = useNavigate();
  const currentuser = userAuth((state) => state.currentuser);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    if (!currentuser?._id) {
      toast.error("Please login as author");
      return;
    }

    try {
      await axios.post(
        "http://localhost:4000/author-api/article",
        {
          title: data.title,
          category: data.category,
          content: data.content,
          author: currentuser._id,
        },
        { withCredentials: true }
      );
      toast.success("Article published");
      navigate("/authorprofile");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to publish article");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-200 px-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl bg-white p-8 rounded-lg shadow">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Publish New Article</h1>

        <input
          type="text"
          {...register("title", { required: true })}
          placeholder="Title"
          className="w-full p-2 mb-3 bg-gray-200 rounded"
        />
        {errors.title && <p className="mb-2 text-sm text-red-600">Title is required.</p>}

        <select
          {...register("category", { required: true })}
          className="w-full p-2 mb-3 bg-gray-200 rounded"
        >
          <option value="">Select Category</option>
          <option value="Technology">Technology</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Education">Education</option>
          <option value="Health">Health</option>
        </select>
        {errors.category && <p className="mb-2 text-sm text-red-600">Category is required.</p>}

        <textarea
          {...register("content", { required: true })}
          placeholder="Content"
          className="w-full p-2 mb-3 bg-gray-200 rounded min-h-32"
        />
        {errors.content && <p className="mb-2 text-sm text-red-600">Content is required.</p>}

        <button
          disabled={isSubmitting}
          className="bg-cyan-500 text-white px-6 py-2 rounded w-full hover:bg-cyan-600 disabled:opacity-70"
        >
          {isSubmitting ? "Publishing..." : "Publish Article"}
        </button>
      </form>
    </div>
  );
}

export default AddArticle;

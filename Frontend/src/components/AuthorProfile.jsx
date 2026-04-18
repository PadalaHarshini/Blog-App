import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import { userAuth } from "../stores/userAuth";

function AuthorProfile() {
  const currentuser = userAuth((state) => state.currentuser);
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAuthorArticles = async () => {
      if (!currentuser?._id) return;
      try {
        const res = await axios.get(
          `http://localhost:4000/author-api/articles/${currentuser._id}`,
          { withCredentials: true }
        );
        setArticles(res.data.payload || []);
      } catch (err) {
        setError(err?.response?.data?.error || "Failed to load your articles");
      }
    };

    fetchAuthorArticles();
  }, [currentuser?._id]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-800">Author Profile</h1>
          <Link to="/addArticle" className="rounded bg-cyan-600 px-4 py-2 text-white hover:bg-cyan-700">
            Add Article
          </Link>
        </div>

        {error && <p className="mb-4 text-red-600">{error}</p>}
        {!error && articles.length === 0 && <p>No articles yet.</p>}

        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article._id} className="rounded-lg bg-white p-4 shadow">
              <p className="mb-2 text-sm text-slate-500">{article.category}</p>
              <h2 className="mb-3 text-xl font-semibold text-slate-900">{article.title}</h2>
              <p className="text-slate-700">{article.content}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AuthorProfile;

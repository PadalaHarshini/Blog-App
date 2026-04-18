import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { userAuth } from "../stores/userAuth";

function Home() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const currentuser = userAuth((state) => state.currentuser);
  const isAuthenticated = userAuth((state) => state.isAuthenticated);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get("http://localhost:4000/common-api/articles", {
          withCredentials: true,
        });
        setArticles(res.data.payload || []);
      } catch (err) {
        setError(err?.response?.data?.error || "Failed to load articles");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const onCommentChange = (articleId, value) => {
    setCommentInputs((prev) => ({ ...prev, [articleId]: value }));
  };

  const addComment = async (articleId) => {
    const comment = (commentInputs[articleId] || "").trim();
    if (!comment) return;
    if (!isAuthenticated || !currentuser?._id) {
      toast.error("Please login to comment");
      return;
    }

    try {
      const res = await axios.put(
        "http://localhost:4000/user-api/comments",
        {
          user: currentuser._id,
          articleId,
          comment,
        },
        { withCredentials: true }
      );

      const updatedArticle = res.data.payload;
      setArticles((prev) =>
        prev.map((item) => (item._id === updatedArticle._id ? updatedArticle : item))
      );
      setCommentInputs((prev) => ({ ...prev, [articleId]: "" }));
      toast.success("Comment added");
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to add comment");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-800">Latest Articles</h1>

        {loading && <p>Loading articles...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && articles.length === 0 && (
          <p className="text-slate-600">No articles yet.</p>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <article key={article._id} className="rounded-lg bg-white p-4 shadow">
              <p className="mb-2 text-sm text-slate-500">{article.category}</p>
              <h2 className="mb-3 text-xl font-semibold text-slate-900">{article.title}</h2>
              <p className="mb-4 text-slate-700">{article.content}</p>
              <p className="text-sm text-slate-500">
                By {article.author?.firstName || "Unknown"} ({article.author?.email || "NA"})
              </p>

              <div className="mt-4 border-t pt-3">
                <h3 className="mb-2 font-semibold text-slate-800">Comments</h3>
                {article.comments?.length > 0 ? (
                  <div className="mb-3 space-y-2">
                    {article.comments.map((c, idx) => (
                      <div key={`${article._id}-c-${idx}`} className="rounded bg-slate-50 p-2">
                        <p className="text-sm text-slate-800">{c.comment}</p>
                        <p className="text-xs text-slate-500">
                          {c.user?.firstName || "User"} ({c.user?.email || "NA"})
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mb-3 text-sm text-slate-500">No comments yet.</p>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentInputs[article._id] || ""}
                    onChange={(e) => onCommentChange(article._id, e.target.value)}
                    placeholder="Write a comment"
                    className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm"
                  />
                  <button
                    onClick={() => addComment(article._id)}
                    className="rounded bg-cyan-600 px-3 py-2 text-sm text-white hover:bg-cyan-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

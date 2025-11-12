import { useEffect, useState } from "react";
import NewBlogDialog from "../components/NewBlogDialog";
import BlogCard from "../components/BlogCard";
import { BlogAPI } from "../lib/api";
import { useUser } from "@clerk/clerk-react";

export default function Dashboard({ frontendUserId }) {
  const [blogs, setBlogs] = useState([]);
  const [status, setStatus] = useState("idle");
  const { user } = useUser();
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setStatus("loading");
        const data = await BlogAPI.list(frontendUserId);
        setBlogs(data);
        setStatus("success");
      } catch (e) {
        setError(e.message);
        setStatus("error");
      }
    })();
  }, [frontendUserId]);

  async function createBlog(payload) {
    try {
      const created = await BlogAPI.create({
        ...payload,
        userId: frontendUserId,
        userEmail: user?.primaryEmailAddress?.emailAddress,
      });
      setBlogs((prev) => [created, ...prev]);
    } catch (e) {
      setError(e.message);
    }
  }

  async function saveBlog(id, payload) {
    try {
      const updated = await BlogAPI.update(id, payload);
      setBlogs((prev) => prev.map((b) => (b._id === id ? updated : b)));
    } catch (e) {
      setError(e.message);
    }
  }

  async function deleteBlog(id) {
    try {
      await BlogAPI.remove(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="mx-auto max-w-5xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          {user ? `${user.firstName}'s Blogs` : "Your Blogs"}
        </h2>
        <NewBlogDialog onCreate={createBlog} />
      </div>

      {status === "loading" && <p>Loading...</p>}
      {status === "error" && <p className="text-red-600">Error: {error}</p>}
      {status === "success" && blogs.length === 0 && (
        <p>No blogs yet. Create your first blog!</p>
      )}

      <div className="grid gap-3">
        {blogs.map((b) => (
          <BlogCard
            key={b._id}
            blog={b}
            onSave={saveBlog}
            onDelete={deleteBlog}
          />
        ))}
      </div>
    </div>
  );
}

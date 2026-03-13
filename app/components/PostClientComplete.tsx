"use client";

import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  content: string;
};

export default function PostsClient() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  async function loadPosts() {
    const res = await fetch("/api/posts");
    setPosts(await res.json());
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    if (editingId === null) {
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
    } else {
      await fetch("/api/posts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          title,
          content,
        }),
      });
    }

    setTitle("");
    setContent("");
    setEditingId(null);
    loadPosts();
  }

  async function remove(id: number) {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    loadPosts();
  }

  function edit(post: Post) {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-2xl font-bold mb-6 text-center">
            {editingId ? "✏️ Edit Post" : "➕ Add Post"}
          </h2>

          <form onSubmit={submit} className="space-y-4">

            <input
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Post content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-blue-600 text-white"
            >
              {editingId ? "Update Post" : "Create Post"}
            </button>
          </form>

          <hr className="my-8" />

          <h2 className="text-xl font-semibold mb-4">Post List</h2>

          <ul className="space-y-3">
            {posts.map((p) => (
              <li
                key={p.id}
                className="border rounded-xl p-4 flex justify-between"
              >
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-sm text-gray-500">{p.content}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => edit(p)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => remove(p.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>

              </li>
            ))}
          </ul>

        </div>
      </div>
    </div>
  );
}
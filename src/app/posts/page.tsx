"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Download, Trash2 } from "lucide-react";

interface SavedPost {
  id: string;
  property: string;
  location: string;
  price: string;
  highlights: string[];
  image: string;
  createdAt: string;
}

export default function SavedPostsPage() {
  const [posts, setPosts] = useState<SavedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/posts");

      if (!response.ok) {
        throw new Error("Failed to load saved posts.");
      }

      const data = await response.json();
      setPosts(data.posts ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load saved posts.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);

    try {
      const response = await fetch(`/api/posts/${id}`, { method: "DELETE" });

      if (!response.ok) {
        throw new Error("Failed to delete post.");
      }

      setPosts((current) => current.filter((post) => post.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete post.");
    } finally {
      setDeletingId(null);
    }
  }

  function downloadImage(post: SavedPost) {
    const link = document.createElement("a");
    link.download = `${post.property.replace(/\s+/g, "-").toLowerCase()}-post.png`;
    link.href = post.image;
    link.click();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-5">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium transition hover:bg-white/10"
          >
            <ArrowLeft size={16} />
            Back to editor
          </Link>

          <div>
            <div className="text-lg font-bold tracking-[0.2em]">
              SAVED POSTS
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        {loading && (
          <p className="text-slate-400">Loading saved posts...</p>
        )}

        {error && (
          <p className="text-red-300">{error}</p>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 text-center">
            <p className="text-slate-300">No saved posts yet.</p>
            <p className="mt-2 text-sm text-slate-500">
              Generate a post and click &quot;Save Post&quot; to see it here.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.property}
                className="aspect-[4/5] w-full object-cover"
              />

              <div className="p-4">
                <div className="font-semibold text-white">{post.property}</div>
                <div className="text-sm text-slate-400">{post.location}</div>
                <div className="mt-1 text-sm font-medium text-amber-300">
                  {post.price}
                </div>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {post.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/5 px-2 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-3 text-xs text-slate-500">
                  Saved {new Date(post.createdAt).toLocaleString()}
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => downloadImage(post)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold transition hover:bg-white/10"
                  >
                    <Download size={14} />
                    Download
                  </button>

                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={deletingId === post.id}
                    className="flex items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-400/20 disabled:opacity-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

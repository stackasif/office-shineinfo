"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Upload, Video, Image as ImageIcon } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorPortfolioPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [mediaType, setMediaType] = useState("image");
  const [url, setUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadPortfolio() {
    if (!firebaseUser) return;
    try {
      const token = await getIdToken();
      const res = await fetch("/api/creators/portfolio", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setItems(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load portfolio:", err);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadPortfolio());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const token = await getIdToken();
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "krevo/portfolio");

      const res = await fetch("/api/uploads", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const result = await res.json();
      if (result.success && result.data?.url) {
        setUrl(result.data.url);
        setMediaType(file.type.startsWith("video/") ? "video" : "image");
        setMessage("Media uploaded! Click Add Portfolio Item to save.");
      } else {
        setMessage(result.message || "Upload failed.");
      }
    } catch {
      setMessage("Upload error.");
    } finally {
      setUploading(false);
    }
  }

  async function handleAdd(event) {
    event.preventDefault();
    if (!url.trim()) return;
    setMessage("");
    try {
      const token = await getIdToken();
      const res = await fetch("/api/creators/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: title.trim() || "Portfolio Sample", mediaType, url: url.trim() }),
      });
      const result = await res.json();
      if (result.success) {
        setTitle("");
        setUrl("");
        setItems(result.data || []);
        setMessage("Portfolio item added.");
      } else {
        setMessage(result.message || "Could not add item.");
      }
    } catch {
      setMessage("Error adding portfolio item.");
    }
  }

  async function handleDelete(itemId) {
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/creators/portfolio?itemId=${itemId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      if (result.success) {
        setItems(result.data || []);
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Portfolio Management</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Showcase your best UGC videos and product photos to attract brands.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
      >
        <h3 className="text-sm font-semibold text-[#22201E]">Add Portfolio Item</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Campaign or video title"
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
          <select
            value={mediaType}
            onChange={(e) => setMediaType(e.target.value)}
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          >
            <option value="image">Image</option>
            <option value="video">Video</option>
          </select>
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Media URL or upload below"
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs font-medium hover:bg-[#ECEAE2]">
            <Upload size={14} />
            {uploading ? "Uploading..." : "Upload File (Cloudinary)"}
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
          >
            <Plus size={14} /> Add Portfolio Item
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center text-xs text-[#777368]">
          No portfolio items uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item._id || item.url}
              className="overflow-hidden rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6]"
            >
              <div className="flex h-44 items-center justify-center bg-[#E3E0D5]">
                {item.mediaType === "video" ? (
                  <video src={item.url} controls className="h-full w-full object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-2">
                  {item.mediaType === "video" ? (
                    <Video size={14} className="text-[#777368]" />
                  ) : (
                    <ImageIcon size={14} className="text-[#777368]" />
                  )}
                  <span className="text-xs font-medium text-[#22201E]">{item.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="rounded-lg p-1.5 text-[#B34D45] hover:bg-[#B34D45]/10"
                  aria-label="Delete item"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";
import { CREATOR_CATEGORIES } from "@/constants";

export default function AdminCategoriesPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function loadCategories() {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const result = await res.json();
        if (result.success && Array.isArray(result.data) && result.data.length > 0) {
          setCategories(result.data);
          return;
        }
      }
      setCategories(CREATOR_CATEGORIES.map((c, idx) => ({ _id: String(idx), name: c })));
    } catch {
      setCategories(CREATOR_CATEGORIES.map((c, idx) => ({ _id: String(idx), name: c })));
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadCategories());
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setMessage("");
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ name: name.trim() }),
      });
      const result = await res.json();
      if (result.success) {
        setName("");
        setMessage("Category added.");
        loadCategories();
      } else {
        setMessage(result.message || "Could not add category.");
      }
    } catch {
      setMessage("Error adding category.");
    }
  }

  async function handleDelete(id) {
    try {
      const token = firebaseUser ? await getIdToken() : null;
      await fetch(`/api/categories?id=${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      loadCategories();
    } catch (err) {
      console.error("Failed to delete category:", err);
    }
  }

  return (
    <div className="max-w-3xl space-y-6 pb-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Categories &amp; Niches</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Manage marketplace creator categories used in discovery filters.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name (e.g., Gaming & Esports)"
          className="flex-1 rounded-lg border border-[#D4D0C3] bg-[#F1EFE6] px-3.5 py-2 text-xs outline-none focus:border-[#22201E]"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6]"
        >
          <Plus size={14} /> Add Category
        </button>
      </form>

      <div className="divide-y divide-[#D4D0C3] rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">
        {categories.map((cat) => (
          <div key={cat._id} className="flex items-center justify-between px-4 py-3">
            <span className="text-xs font-medium text-[#22201E]">{cat.name}</span>
            <button
              type="button"
              onClick={() => handleDelete(cat._id)}
              className="rounded-lg p-1.5 text-[#B34D45] hover:bg-[#B34D45]/10"
              aria-label="Delete category"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

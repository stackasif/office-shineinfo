"use client";

import { useEffect, useState } from "react";
import { Save, ShieldCheck, Upload } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";
import { CREATOR_CATEGORIES } from "@/constants";

export default function CreatorProfilePage() {
  const { firebaseUser, getIdToken, refreshProfile } = useAuth();
  const [form, setForm] = useState({
    name: "",
    username: "",
    bio: "",
    category: CREATOR_CATEGORIES[0],
    location: "",
    languages: "Hindi, English",
    instagramUrl: "",
    image: "",
    verificationStatus: "Not Submitted",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProfile() {
      if (!firebaseUser) {
        setLoading(false);
        return;
      }
      try {
        const token = await getIdToken();
        const res = await fetch("/api/creators/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.data) {
            const p = result.data;
            setForm({
              name: p.name || "",
              username: p.username || "",
              bio: p.bio || "",
              category: p.category || CREATOR_CATEGORIES[0],
              location: p.location || "",
              languages: Array.isArray(p.languages) ? p.languages.join(", ") : "",
              instagramUrl: p.instagramUrl || "",
              image: p.image || "",
              verificationStatus: p.verificationStatus || "Not Submitted",
            });
          }
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const token = await getIdToken();
      const res = await fetch("/api/creators/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          languages: form.languages
            .split(",")
            .map((l) => l.trim())
            .filter(Boolean),
        }),
      });
      const result = await res.json();
      if (result.success) {
        await refreshProfile();
      }
      setMessage(result.message || (result.success ? "Profile saved." : "Failed to save."));
    } catch {
      setMessage("Unable to save profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSubmitVerification() {
    setMessage("");
    try {
      const token = await getIdToken();
      const res = await fetch("/api/verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: "creator",
          instagramUrl: form.instagramUrl,
          notes: "Creator submitted profile for verification.",
        }),
      });
      const result = await res.json();
      if (result.success) {
        setForm((prev) => ({ ...prev, verificationStatus: "Pending" }));
        setMessage("Verification request submitted to Admin.");
      } else {
        setMessage(result.message || "Could not submit verification.");
      }
    } catch {
      setMessage("Error submitting verification request.");
    }
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const token = await getIdToken();
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "krevo/creators");

      const res = await fetch("/api/uploads", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const result = await res.json();
      if (result.success && result.data?.url) {
        setForm((prev) => ({ ...prev, image: result.data.url }));
        setMessage("Profile photo uploaded! Click Save Changes to persist.");
      } else {
        setMessage(result.message || "Upload failed.");
      }
    } catch {
      setMessage("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-xs text-[#777368]">
        Loading creator profile...
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-[#22201E]">My Profile</h2>
          <p className="mt-1 text-xs text-[#777368]">
            Manage your public creator details shown to brands.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-[#D4D0C3] bg-[#F1EFE6] px-3 py-1 text-xs font-medium text-[#22201E]">
            Verification: {form.verificationStatus}
          </span>
          {form.verificationStatus === "Not Submitted" && (
            <button
              type="button"
              onClick={handleSubmitVerification}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#39734D] px-3 py-2 text-xs font-medium text-white hover:opacity-90"
            >
              <ShieldCheck size={14} /> Submit for Verification
            </button>
          )}
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-6"
      >
        <div className="flex flex-wrap items-center gap-4">
          <div className="h-16 w-16 overflow-hidden rounded-full border border-[#D4D0C3] bg-[#E3E0D5]">
            {form.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={form.image}
                alt={form.name || "Profile"}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs font-medium text-[#22201E] hover:bg-[#ECEAE2]">
            <Upload size={14} />
            {uploading ? "Uploading..." : "Upload Photo"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium">Display Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Username</label>
            <input
              type="text"
              required
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              placeholder="@ananya.creates"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Primary Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            >
              {CREATOR_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">City / Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Mumbai"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Languages (comma separated)</label>
            <input
              type="text"
              value={form.languages}
              onChange={(e) => setForm({ ...form, languages: e.target.value })}
              placeholder="Hindi, English"
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Instagram Profile URL</label>
            <input
              type="url"
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              placeholder="https://instagram.com/..."
              className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium">Bio</label>
          <textarea
            rows={4}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="Tell brands about your content style and niche..."
            className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-sm outline-none focus:border-[#22201E]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834] disabled:opacity-60"
        >
          <Save size={14} /> {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

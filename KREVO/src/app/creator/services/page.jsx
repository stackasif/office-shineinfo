"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function CreatorServicesPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [unit, setUnit] = useState("per video");
  const [message, setMessage] = useState("");

  async function loadServices() {
    if (!firebaseUser) return;
    try {
      const token = await getIdToken();
      const res = await fetch("/api/creators/services", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const result = await res.json();
        if (result.success) setServices(result.data || []);
      }
    } catch (err) {
      console.error("Failed to load services:", err);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadServices());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleAdd(event) {
    event.preventDefault();
    setMessage("");
    try {
      const token = await getIdToken();
      const res = await fetch("/api/creators/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          minPrice: Number(minPrice),
          maxPrice: Number(maxPrice || minPrice),
          unit,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setName("");
        setDescription("");
        setMinPrice("");
        setMaxPrice("");
        setServices(result.data || []);
        setMessage("Service added successfully.");
      } else {
        setMessage(result.message || "Unable to add service.");
      }
    } catch {
      setMessage("Error saving service.");
    }
  }

  async function handleDelete(serviceId) {
    try {
      const token = await getIdToken();
      const res = await fetch(`/api/creators/services?serviceId=${serviceId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const result = await res.json();
      if (result.success) {
        setServices(result.data || []);
      }
    } catch (err) {
      console.error("Delete service failed:", err);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-[#22201E]">Services &amp; Pricing</h2>
        <p className="mt-1 text-xs text-[#777368]">
          Define your deliverables and pricing packages for brand campaigns.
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
        <h3 className="text-sm font-semibold text-[#22201E]">Add New Service</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Instagram Reel (30s)"
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
          <input
            type="number"
            required
            min={0}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min Price (INR)"
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max Price (INR)"
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
          <input
            type="text"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="per video"
            className="rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
          />
        </div>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is included in this service?"
          className="w-full rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-2 text-xs outline-none focus:border-[#22201E]"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
        >
          <Plus size={14} /> Add Service
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {services.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-center text-xs text-[#777368]">
            No services added yet.
          </div>
        ) : (
          services.map((service) => (
            <div
              key={service._id}
              className="flex items-start justify-between rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
            >
              <div>
                <h4 className="text-sm font-semibold text-[#22201E]">{service.name}</h4>
                <p className="mt-1 text-xs text-[#777368]">{service.description}</p>
                <p className="mt-3 text-sm font-semibold text-[#22201E]">
                  ₹{Number(service.minPrice).toLocaleString("en-IN")}
                  {service.maxPrice && service.maxPrice !== service.minPrice
                    ? ` – ₹${Number(service.maxPrice).toLocaleString("en-IN")}`
                    : ""}{" "}
                  <span className="text-xs font-normal text-[#777368]">{service.unit}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(service._id)}
                className="rounded-lg p-1.5 text-[#B34D45] hover:bg-[#B34D45]/10"
                aria-label="Delete service"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

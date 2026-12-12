"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useAuth } from "@/features/auth/AuthContext";

export default function NotificationBell({ variant = "light" }) {
  const { firebaseUser, getIdToken } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  async function fetchNotifications() {
    if (!firebaseUser) return;

    try {
      const token = await getIdToken();
      if (!token) return;

      const res = await fetch("/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) return;
      const result = await res.json();
      if (result.success && result.data) {
        setNotifications(result.data.notifications || []);
        setUnreadCount(result.data.unreadCount || 0);
      }
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    }
  }

  useEffect(() => {
    if (!firebaseUser) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchNotifications();
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function markAllRead() {
    if (!firebaseUser) return;
    try {
      const token = await getIdToken();
      await fetch("/api/notifications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ markAll: true }),
      });

      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error("Failed to mark notifications read:", error);
    }
  }

  const buttonClass =
    variant === "admin"
      ? "relative flex h-9 w-9 items-center justify-center rounded-lg text-[#777368] transition hover:bg-[#DCD9CE] hover:text-[#22201E]"
      : "relative rounded-lg bg-[#ECEAE2] p-2 text-[#77746C] transition hover:bg-[#E2DFD5] hover:text-[#22201E]";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen && firebaseUser) {
            fetchNotifications();
          }
        }}
        aria-label="Notifications"
        className={buttonClass}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#A45E50]" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40"
          />

          <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] shadow-lg">
            <div className="flex items-center justify-between border-b border-[#D4D0C3] px-4 py-3">
              <p className="text-xs font-semibold text-[#22201E]">
                Notifications {unreadCount > 0 ? `(${unreadCount})` : ""}
              </p>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#39734D] hover:underline"
                >
                  <CheckCheck size={13} />
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-72 divide-y divide-[#E3E0D5] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#777368]">
                  No notifications yet.
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item._id}
                    className={`px-4 py-3 ${
                      item.isRead ? "bg-[#F7F6F0]" : "bg-[#ECEAE2]/70"
                    }`}
                  >
                    <p className="text-xs font-medium text-[#22201E]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#777368]">
                      {item.message}
                    </p>
                    <p className="mt-1 text-[10px] text-[#969184]">
                      {new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

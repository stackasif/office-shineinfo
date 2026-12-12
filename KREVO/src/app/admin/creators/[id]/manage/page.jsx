
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  FiArrowLeft,
  FiUserCheck,
  FiShield,
  FiInstagram,
  FiMessageSquare,
  FiLock,
  FiSave,
} from "react-icons/fi";

import {
  getAdminCreatorById,
  updateAdminCreator,
} from "@/features/admin/services/creatorService";
import { useAuth } from "@/features/auth/AuthContext";

const getStatusColor = (value) => {
  if (["Active", "Verified", "Connected"].includes(value)) {
    return "text-[#39734D]";
  }

  if (value === "Pending") {
    return "text-[#A87524]";
  }

  if (["Suspended", "Rejected"].includes(value)) {
    return "text-[#B34D45]";
  }

  return "text-[#777368]";
};

export default function ManageCreatorPage() {
  const params = useParams();
  const router = useRouter();
  const { firebaseUser, getIdToken } = useAuth();

  const creator = getAdminCreatorById(params.id);

  const [accountStatus, setAccountStatus] = useState(
    creator?.admin.accountStatus || "Active"
  );

  const [verificationStatus, setVerificationStatus] = useState(
    creator?.admin.verificationStatus || "Pending"
  );

  const [kycStatus, setKycStatus] = useState(
    creator?.admin.kycStatus || "Pending"
  );

  const [instagramStatus, setInstagramStatus] = useState(
    creator?.admin.instagramStatus || "Not Connected"
  );

  const [adminNotes, setAdminNotes] = useState(
    creator?.admin.adminNotes || ""
  );

  const [message, setMessage] = useState("");

  if (!creator) {
    return (
      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-center">
        <h2 className="text-lg font-semibold text-[#22201E]">
          Creator Not Found
        </h2>

        <button
          onClick={() => router.push("/admin/creators")}
          className="mt-5 rounded-lg bg-[#22201E] px-4 py-2 text-sm text-white"
        >
          Back to Creators
        </button>
      </div>
    );
  }

  const adminDetails = [
    {
      label: "Account Status",
      value: accountStatus,
      icon: FiUserCheck,
    },
    {
      label: "Verification Status",
      value: verificationStatus,
      icon: FiShield,
    },
    {
      label: "Profile Source",
      value: creator.admin.profileSource,
      icon: FiShield,
    },
    {
      label: "KYC Status",
      value: kycStatus,
      icon: FiShield,
    },
    {
      label: "Instagram Status",
      value: instagramStatus,
      icon: FiInstagram,
    },
    {
      label: "Joined At",
      value: creator.admin.joinedAt,
      icon: FiUserCheck,
    },
  ];

  const handleSave = async (event) => {
    event.preventDefault();

    updateAdminCreator(creator.id, {
      accountStatus,
      verificationStatus,
      kycStatus,
      instagramStatus,
      adminNotes,
    });

    if (firebaseUser) {
      try {
        const token = await getIdToken();
        await fetch(`/api/admin/creators/${creator.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            accountStatus,
            verificationStatus,
            kycStatus,
            adminNotes,
          }),
        });
      } catch (err) {
        console.error("Failed to sync creator update to API:", err);
      }
    }

    setMessage("Creator information saved successfully.");
  };

  const inputClass =
    "w-full rounded-lg border border-[#D4D0C3] bg-[#E3E0D5] px-3 py-2.5 text-sm text-[#22201E] outline-none focus:border-[#777368]";

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Page Header */}
      <div>
        <button
          type="button"
          onClick={() => router.push(`/admin/creators/${creator.id}`)}
          className="mb-5 flex items-center gap-2 text-sm text-[#777368] hover:text-[#22201E]"
        >
          <FiArrowLeft size={17} />
          Back to Creator Profile
        </button>

        <h1 className="text-xl font-semibold text-[#22201E]">
          Manage Creator
        </h1>

        <p className="mt-1 text-sm text-[#777368]">
          Manage information for {creator.name}.
        </p>
      </div>

      {/* Admin Information */}
      <section className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:p-6">
        <h2 className="mb-1 text-lg font-semibold text-[#22201E]">
          Admin Information
        </h2>

        <p className="mb-5 text-xs text-[#777368]">
          Current administrative information of this creator.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {adminDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-lg bg-[#E3E0D5] p-4"
              >
                <div className="flex items-center gap-2 text-xs text-[#777368]">
                  <Icon size={15} />
                  {item.label}
                </div>

                <p
                  className={`mt-2 text-sm font-semibold ${getStatusColor(
                    item.value
                  )}`}
                >
                  {item.value || "Not Set"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Single Management Form */}
      <form onSubmit={handleSave}>
        <section className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-[#22201E]">
              Creator Management
            </h2>

            <p className="mt-1 text-xs text-[#777368]">
              Update creator information. You can leave unchanged fields as they are.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Account Status */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-medium text-[#777368]">
                <FiUserCheck size={15} />
                Account Status
              </label>

              <select
                value={accountStatus}
                onChange={(event) => setAccountStatus(event.target.value)}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>

            {/* Verification Status */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-medium text-[#777368]">
                <FiShield size={15} />
                Verification Status
              </label>

              <select
                value={verificationStatus}
                onChange={(event) =>
                  setVerificationStatus(event.target.value)
                }
                className={inputClass}
              >
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* KYC Status */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-medium text-[#777368]">
                <FiShield size={15} />
                KYC Status
              </label>

              <select
                value={kycStatus}
                onChange={(event) => setKycStatus(event.target.value)}
                className={inputClass}
              >
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Instagram Status */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-medium text-[#777368]">
                <FiInstagram size={15} />
                Instagram Status
              </label>

              <select
                value={instagramStatus}
                onChange={(event) =>
                  setInstagramStatus(event.target.value)
                }
                className={inputClass}
              >
                <option value="Not Connected">Not Connected</option>
                <option value="Connected">Connected</option>
              </select>
            </div>
          </div>

          {/* Admin Notes */}
          <div className="mt-6 border-t border-[#D4D0C3] pt-6">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-[#22201E]">
                  <FiMessageSquare size={17} />
                  Admin Notes
                </label>

                <p className="mt-1 text-xs text-[#777368]">
                  Private internal notes about this creator.
                </p>
              </div>

              <span className="flex items-center gap-1.5 rounded-full bg-[#E3E0D5] px-3 py-1.5 text-xs text-[#777368]">
                <FiLock size={12} />
                Private
              </span>
            </div>

            <textarea
              value={adminNotes}
              onChange={(event) => setAdminNotes(event.target.value)}
              placeholder="Write internal notes about this creator..."
              rows={5}
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Save Button */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#D4D0C3] pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-[#969184]">
              Changes will be applied to all updated fields.
            </p>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-[#22201E] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#3B3832]"
            >
              <FiSave size={15} />
              Save Changes
            </button>
          </div>

          {message && (
            <p className="mt-4 text-sm font-medium text-[#39734D]">
              {message}
            </p>
          )}
        </section>
      </form>

      <p className="text-xs text-[#969184]">
        Demo mode: Changes are temporary and will reset after a page refresh.
      </p>
    </div>
  );
}

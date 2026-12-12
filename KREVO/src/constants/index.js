// ==========================================
// KREVO - Shared Application Constants
// ==========================================

export const ROLES = {
  BRAND: "brand",
  CREATOR: "creator",
  ADMIN: "admin",
};

export const ACCOUNT_STATUS = {
  ACTIVE: "Active",
  PENDING: "Pending",
  SUSPENDED: "Suspended",
  REJECTED: "Rejected",
  INACTIVE: "Inactive",
};

export const VERIFICATION_STATUS = {
  NOT_SUBMITTED: "Not Submitted",
  PENDING: "Pending",
  VERIFIED: "Verified",
  REJECTED: "Rejected",
};

export const REQUEST_STATUS = {
  NEW: "New",
  UNDER_REVIEW: "Under Review",
  AWAITING_BRAND_INFO: "Awaiting Brand Information",
  AWAITING_CREATOR_RESPONSE: "Awaiting Creator Response",
  APPROVED_FOR_COORDINATION: "Approved for Coordination",
  CONVERTED_TO_COLLABORATION: "Converted to Collaboration",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
};

export const COLLABORATION_STATUS = {
  ACTIVE: "Active",
  IN_PROGRESS: "In Progress",
  DELIVERABLES_SUBMITTED: "Deliverables Submitted",
  REVISION_REQUESTED: "Revision Requested",
  COMPLETED: "Completed",
  DISPUTED: "Disputed",
  CANCELLED: "Cancelled",
};

export const PAYMENT_STATUS = {
  CREATED: "created",
  CAPTURED: "captured",
  FAILED: "failed",
  REFUNDED: "refunded",
};

export const CREATOR_CATEGORIES = [
  "Beauty & Skincare",
  "Fashion & Apparel",
  "Home & Lifestyle",
  "Fitness & Wellness",
  "Tech & Gadgets",
  "Food & Beverages",
  "Travel & Hospitality",
  "Finance & Education",
];

export const UPLOAD_LIMITS = {
  MAX_IMAGE_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB
  MAX_VIDEO_SIZE_BYTES: 50 * 1024 * 1024, // 50 MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp"],
  ALLOWED_VIDEO_TYPES: ["video/mp4", "video/quicktime", "video/webm"],
};

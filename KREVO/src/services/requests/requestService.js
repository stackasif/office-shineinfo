
const REQUESTS_STORAGE_KEY = "krevo-creator-requests";

// Get all creator requests
export function getRequests() {
  if (typeof window === "undefined") {
    return [];
  }

  const savedRequests = localStorage.getItem(REQUESTS_STORAGE_KEY);

  return savedRequests ? JSON.parse(savedRequests) : [];
}

// Create a new creator request
export function createRequest(creator) {
  const existingRequests = getRequests();

  const newRequest = {
    id: `${creator.slug}-${Date.now()}`,
    creatorSlug: creator.slug,
    creatorName: creator.name,
    creatorUsername: creator.username,
    creatorImage: creator.image,
    creatorCategory: creator.category,
    creatorPlatform: creator.platform,
    creatorFollowers: creator.followersDisplay,
    price: creator.price,
    status: "Pending",
    requestDate: new Date().toISOString(),
  };

  const updatedRequests = [...existingRequests, newRequest];

  localStorage.setItem(
    REQUESTS_STORAGE_KEY,
    JSON.stringify(updatedRequests)
  );

  return newRequest;
}

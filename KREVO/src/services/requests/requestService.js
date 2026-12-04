
const REQUESTS_STORAGE_KEY = "krevo-creator-requests";

// Get all saved requests
export function getRequests() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const savedRequests = localStorage.getItem(REQUESTS_STORAGE_KEY);
    return savedRequests ? JSON.parse(savedRequests) : [];
  } catch (error) {
    console.error("Unable to load requests:", error);
    return [];
  }
}

// Create a unique request ID
function generateRequestId() {
  const date = new Date();
  const datePart = date.toISOString().slice(0, 10).replaceAll("-", "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `KRV-${datePart}-${randomPart}`;
}

// Create and save a new request
export function createRequest({
  creator,
  selectedService,
  campaignDetails,
}) {
  if (typeof window === "undefined") {
    return null;
  }

  const existingRequests = getRequests();

  const newRequest = {
    id: generateRequestId(),

    creator: {
      slug: creator.slug,
      name: creator.name,
      username: creator.username,
      image: creator.image,
      category: creator.category,
    },

    selectedService: {
      id: selectedService.id,
      name: selectedService.name,
      description: selectedService.description,
      minPrice: selectedService.minPrice,
      maxPrice: selectedService.maxPrice,
      unit: selectedService.unit,
    },

    campaignDetails,

    status: "Submitted",

    createdAt: new Date().toISOString(),
  };

  const updatedRequests = [
    newRequest,
    ...existingRequests,
  ];

  localStorage.setItem(
    REQUESTS_STORAGE_KEY,
    JSON.stringify(updatedRequests)
  );

  return newRequest;
}

// Get a request using its ID
export function getRequestById(requestId) {
  const requests = getRequests();

  return requests.find((request) => request.id === requestId) || null;
}

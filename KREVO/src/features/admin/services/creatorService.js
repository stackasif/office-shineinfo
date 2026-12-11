
import { creators } from "../../creators/data/creatorsData";
import { adminCreatorsData } from "../data/creators/adminCreatorsData";

// Get all creators with admin information
export const getAdminCreators = () => {
  return creators.map((creator) => {
    return {
      ...creator,
      admin: adminCreatorsData[creator.id] || {},
    };
  });
};

// Get one creator by ID
export const getAdminCreatorById = (creatorId) => {
  const creator = creators.find((item) => item.id === creatorId);

  if (!creator) {
    return null;
  }

  return {
    ...creator,
    admin: adminCreatorsData[creator.id] || {},
  };
};

// Update creator's admin information
export const updateAdminCreator = (creatorId, updatedData) => {
  adminCreatorsData[creatorId] = {
    ...adminCreatorsData[creatorId],
    ...updatedData,
  };
};

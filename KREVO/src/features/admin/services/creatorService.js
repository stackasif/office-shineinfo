
import { creators } from "../../creators/data/creatorsData";
import { adminCreatorsData } from "../data/creators/adminCreatorsData";

// Get all creators with their admin-specific information
export const getAdminCreators = () => {
  return creators.map((creator) => {
    const adminData = adminCreatorsData[creator.id] || {};

    return {
      ...creator,
      admin: {
        accountStatus: adminData.accountStatus ?? null,
        verificationStatus: adminData.verificationStatus ?? null,
        profileSource: adminData.profileSource ?? null,
        kycStatus: adminData.kycStatus ?? null,
        instagramStatus: adminData.instagramStatus ?? null,
        joinedAt: adminData.joinedAt ?? null,
      },
    };
  });
};

// Get a single creator by ID
export const getAdminCreatorById = (creatorId) => {
  const creator = creators.find((item) => item.id === creatorId);

  if (!creator) {
    return null;
  }

  const adminData = adminCreatorsData[creator.id] || {};

  return {
    ...creator,
    admin: {
      accountStatus: adminData.accountStatus ?? null,
      verificationStatus: adminData.verificationStatus ?? null,
      profileSource: adminData.profileSource ?? null,
      kycStatus: adminData.kycStatus ?? null,
      instagramStatus: adminData.instagramStatus ?? null,
      joinedAt: adminData.joinedAt ?? null,
    },
  };
};

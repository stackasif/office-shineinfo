"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

const AuthContext = createContext(null);

function getFriendlyAuthError(error) {
  const code = error?.code || "";
  const message = error?.message || "";

  if (
    code === "auth/invalid-credential" ||
    code === "auth/wrong-password" ||
    message.includes("auth/invalid-credential") ||
    message.includes("auth/wrong-password")
  ) {
    return "Invalid email or password. Please check your credentials and try again.";
  }

  if (code === "auth/user-not-found" || message.includes("auth/user-not-found")) {
    return "No account found with this email address.";
  }

  if (code === "auth/invalid-email" || message.includes("auth/invalid-email")) {
    return "Please enter a valid email address.";
  }

  if (
    code === "auth/email-already-in-use" ||
    message.includes("auth/email-already-in-use")
  ) {
    return "This email is already in use. Please sign in instead.";
  }

  if (code === "auth/weak-password" || message.includes("auth/weak-password")) {
    return "Password must be at least 8 characters.";
  }

  if (
    code === "auth/too-many-requests" ||
    message.includes("auth/too-many-requests")
  ) {
    return "Too many failed attempts. Please wait a few minutes and try again.";
  }

  if (
    code === "auth/network-request-failed" ||
    message.includes("auth/network-request-failed")
  ) {
    return "Network error. Please check your internet connection.";
  }

  return message || "Authentication failed. Please try again.";
}

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [brandProfile, setBrandProfile] = useState(null);
  const [creatorProfile, setCreatorProfile] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  // Sync Firebase user with our MongoDB /api/auth/me endpoint
  async function syncServerProfile(user) {
    if (!user) {
      setProfile(null);
      setBrandProfile(null);
      setCreatorProfile(null);
      setRole(null);
      return null;
    }

    try {
      const token = await user.getIdToken();
      const response = await fetch("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        return null;
      }

      const result = await response.json();
      if (result.success && result.data) {
        setProfile(result.data.user);
        setBrandProfile(result.data.brand || null);
        setCreatorProfile(result.data.creator || null);
        setRole(result.data.user.role);
        return result.data.user;
      }
    } catch (error) {
      console.error("Failed to sync user profile:", error);
    }

    return null;
  }

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        await syncServerProfile(user);
      } else {
        setProfile(null);
        setBrandProfile(null);
        setCreatorProfile(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function login(email, password) {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        "Firebase is not configured yet. Please add NEXT_PUBLIC_FIREBASE_* variables in .env.local."
      );
    }

    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const serverUser = await syncServerProfile(credential.user);
      return { firebaseUser: credential.user, user: serverUser };
    } catch (error) {
      throw new Error(getFriendlyAuthError(error));
    }
  }

  async function register({
    email,
    password,
    name,
    role: selectedRole,
    businessName,
    businessCategory,
    creatorUsername,
  }) {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        "Firebase is not configured yet. Please add NEXT_PUBLIC_FIREBASE_* variables in .env.local."
      );
    }

    let credential;
    try {
      credential = await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      throw new Error(getFriendlyAuthError(error));
    }

    if (name) {
      await updateProfile(credential.user, { displayName: name });
    }

    // Send verification email (non-blocking if it fails)
    try {
      await sendEmailVerification(credential.user);
    } catch (err) {
      console.warn("Could not send verification email:", err.message);
    }

    // Register user record & role-specific profile in MongoDB
    const token = await credential.user.getIdToken();
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        email,
        role: selectedRole,
        businessName,
        businessCategory,
        creatorUsername,
      }),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || "Failed to complete registration");
    }

    setProfile(result.data.user);
    setBrandProfile(result.data.brand || null);
    setCreatorProfile(result.data.creator || null);
    setRole(result.data.user.role);

    return { firebaseUser: credential.user, user: result.data.user };
  }

  async function logout() {
    if (auth) {
      await signOut(auth);
    }
    setFirebaseUser(null);
    setProfile(null);
    setBrandProfile(null);
    setCreatorProfile(null);
    setRole(null);
  }

  async function resetPassword(email) {
    if (!isFirebaseConfigured || !auth) {
      throw new Error("Firebase is not configured yet.");
    }
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw new Error(getFriendlyAuthError(error));
    }
  }

  async function getIdToken() {
    if (!firebaseUser) return null;
    return firebaseUser.getIdToken();
  }

  const displayName =
    brandProfile?.brandName ||
    brandProfile?.businessName ||
    creatorProfile?.name ||
    profile?.name ||
    firebaseUser?.displayName ||
    "Account";

  const displaySubtitle =
    brandProfile?.category ||
    creatorProfile?.username ||
    profile?.name ||
    "Workspace";

  const avatarInitial = displayName.trim().charAt(0).toUpperCase() || "K";
  const avatarUrl = brandProfile?.logoUrl || creatorProfile?.image || "";

  const value = {
    firebaseUser,
    user: profile,
    brandProfile,
    creatorProfile,
    displayName,
    displaySubtitle,
    avatarInitial,
    avatarUrl,
    role,
    loading,
    isFirebaseConfigured,
    login,
    register,
    logout,
    resetPassword,
    getIdToken,
    refreshProfile: () => syncServerProfile(firebaseUser),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

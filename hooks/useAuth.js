import { useState, useEffect } from 'react';
import { onAuthStateChange, getCurrentUser, getUserProfile } from '@/services/authService';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (authUser) => {
      setUser(authUser);
      
      if (authUser) {
        // Get user profile from Firestore
        const profileResult = await getUserProfile(authUser.uid);
        if (profileResult.success) {
          setUserProfile(profileResult.data);
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const isAuthenticated = !!user;
  const isSeller = userProfile?.userType === 'seller' || userProfile?.userType === 'both';
  const isBuyer = userProfile?.userType === 'buyer' || userProfile?.userType === 'both';

  return {
    user,
    userProfile,
    loading,
    isAuthenticated,
    isSeller,
    isBuyer
  };
};

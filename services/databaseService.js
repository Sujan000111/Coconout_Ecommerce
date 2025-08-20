import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '@/config/firebase';

// Listings Collection
export const createListing = async (listingData, userId) => {
  try {
    const listing = {
      ...listingData,
      sellerId: userId,
      createdAt: serverTimestamp(),
      status: 'active',
      views: 0,
      inquiries: 0
    };
    
    const docRef = await addDoc(collection(db, 'listings'), listing);
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getListings = async (filters = {}) => {
  try {
    let q = collection(db, 'listings');
    
    // Apply filters
    if (filters.status) {
      q = query(q, where('status', '==', filters.status));
    }
    if (filters.sellerId) {
      q = query(q, where('sellerId', '==', filters.sellerId));
    }
    if (filters.location) {
      q = query(q, where('location', '==', filters.location));
    }
    
    // Order by creation date
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const listings = [];
    querySnapshot.forEach((doc) => {
      listings.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: listings };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getListingById = async (listingId) => {
  try {
    const docRef = doc(db, 'listings', listingId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
    } else {
      return { success: false, error: 'Listing not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateListing = async (listingId, updateData) => {
  try {
    const docRef = doc(db, 'listings', listingId);
    await updateDoc(docRef, {
      ...updateData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteListing = async (listingId) => {
  try {
    await deleteDoc(doc(db, 'listings', listingId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Orders Collection
export const createOrder = async (orderData) => {
  try {
    const order = {
      ...orderData,
      createdAt: serverTimestamp(),
      status: 'pending'
    };
    
    const docRef = await addDoc(collection(db, 'orders'), order);
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getOrders = async (filters = {}) => {
  try {
    let q = collection(db, 'orders');
    
    // Apply filters
    if (filters.buyerId) {
      q = query(q, where('buyerId', '==', filters.buyerId));
    }
    if (filters.sellerId) {
      q = query(q, where('sellerId', '==', filters.sellerId));
    }
    if (filters.status) {
      q = query(q, where('status', '==', filters.status));
    }
    
    // Order by creation date
    q = query(q, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, data: orders };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    const docRef = doc(db, 'orders', orderId);
    await updateDoc(docRef, {
      status,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// User Profile Management
export const updateUserProfile = async (userId, profileData) => {
  try {
    const docRef = doc(db, 'users', userId);
    await updateDoc(docRef, {
      ...profileData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserStats = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      const userData = userDoc.data();
      return { 
        success: true, 
        data: {
          rating: userData.rating || 0,
          totalOrders: userData.totalOrders || 0,
          totalSales: userData.totalSales || 0
        }
      };
    } else {
      return { success: false, error: 'User not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};

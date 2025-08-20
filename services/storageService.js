import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject,
  listAll 
} from 'firebase/storage';
import { storage } from '@/config/firebase';

// Upload image to Firebase Storage
export const uploadImage = async (file, path) => {
  try {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    return { success: true, url: downloadURL };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Upload multiple images
export const uploadMultipleImages = async (files, basePath) => {
  try {
    const uploadPromises = files.map((file, index) => {
      const fileName = `${Date.now()}_${index}.jpg`;
      const path = `${basePath}/${fileName}`;
      return uploadImage(file, path);
    });
    
    const results = await Promise.all(uploadPromises);
    const successfulUploads = results.filter(result => result.success);
    const failedUploads = results.filter(result => !result.success);
    
    return {
      success: failedUploads.length === 0,
      urls: successfulUploads.map(result => result.url),
      errors: failedUploads.map(result => result.error)
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete image from Firebase Storage
export const deleteImage = async (imageUrl) => {
  try {
    const imageRef = ref(storage, imageUrl);
    await deleteObject(imageRef);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get download URL for an image
export const getImageUrl = async (path) => {
  try {
    const imageRef = ref(storage, path);
    const url = await getDownloadURL(imageRef);
    return { success: true, url };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// List all files in a directory
export const listFiles = async (path) => {
  try {
    const listRef = ref(storage, path);
    const res = await listAll(listRef);
    
    const files = [];
    for (const itemRef of res.items) {
      const url = await getDownloadURL(itemRef);
      files.push({
        name: itemRef.name,
        url: url,
        fullPath: itemRef.fullPath
      });
    }
    
    return { success: true, files };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Upload listing images
export const uploadListingImages = async (images, listingId) => {
  const basePath = `listings/${listingId}/images`;
  return await uploadMultipleImages(images, basePath);
};

// Upload profile image
export const uploadProfileImage = async (image, userId) => {
  const fileName = `profile_${Date.now()}.jpg`;
  const path = `users/${userId}/profile/${fileName}`;
  return await uploadImage(image, path);
};

import React, { createContext, useContext, useState } from 'react';

const ListingsContext = createContext();

// Initial marketplace listings (existing ones)
const initialMarketplaceListings = [
  {
    id: 'mp1',
    sellerId: 'seller1',
    sellerName: 'Ravi Kumar',
    location: 'Mysore, Karnataka',
    quantity: 150,
    pricePerPiece: 25,
    pricePerKg: 45,
    rating: 4.8,
    reviews: 67,
    image: require('@/assets/images/coco1.jpg'),
    description: 'Fresh tender coconuts directly from our farm',
    deliveryTime: '2-3 days',
    datePosted: '2024-01-15',
    views: 45,
    inquiries: 8,
    status: 'Active'
  },
  {
    id: 'mp2',
    sellerId: 'seller2',
    sellerName: 'Priya Farms',
    location: 'Coimbatore, Tamil Nadu',
    quantity: 200,
    pricePerPiece: 22,
    pricePerKg: 40,
    rating: 4.6,
    reviews: 89,
    image: require('@/assets/images/coco2.jpg'),
    description: 'Organic coconuts, pesticide-free farming',
    deliveryTime: '1-2 days',
    datePosted: '2024-01-10',
    views: 67,
    inquiries: 12,
    status: 'Active'
  },
  {
    id: 'mp3',
    sellerId: 'seller3',
    sellerName: 'Kerala Coconut Co.',
    location: 'Kochi, Kerala',
    quantity: 300,
    pricePerPiece: 28,
    pricePerKg: 50,
    rating: 4.9,
    reviews: 124,
    image: require('@/assets/images/coco3.jpg'),
    description: 'Premium quality coconuts from Kerala coast',
    deliveryTime: '3-4 days',
    datePosted: '2024-01-12',
    views: 124,
    inquiries: 24,
    status: 'Active'
  }
];

export const ListingsProvider = ({ children }) => {
  const [marketplaceListings, setMarketplaceListings] = useState(initialMarketplaceListings);
  const [userListings, setUserListings] = useState([
    {
      id: 'user1',
      quantity: '150',
      location: 'Mysore, Karnataka',
      pricePerPiece: '25',
      pricePerKg: '45',
      description: 'Fresh tender coconuts from organic farm',
      status: 'Active',
      datePosted: '2024-01-15',
      views: 45,
      inquiries: 8,
      images: []
    },
    {
      id: 'user2',
      quantity: '200',
      location: 'Coimbatore, Tamil Nadu',
      pricePerPiece: '22',
      pricePerKg: '40',
      description: 'Premium quality coconuts, bulk orders available',
      status: 'Sold Out',
      datePosted: '2024-01-10',
      views: 67,
      inquiries: 12,
      images: []
    }
  ]);

  // Add new listing (from sell screen)
  const addListing = (listingData) => {
    const newId = `user_${Date.now()}`;
    const newUserListing = {
      id: newId,
      ...listingData,
      status: 'Active',
      datePosted: new Date().toISOString().split('T')[0],
      views: 0,
      inquiries: 0
    };

    // Add to user's listings
    setUserListings(prev => [newUserListing, ...prev]);

    // Also add to marketplace (what buyers see)
    const marketplaceListing = {
      id: `mp_${newId}`,
      sellerId: 'current_user', // In real app, this would be the logged-in user's ID
      sellerName: 'You', // In real app, this would be the user's name
      location: listingData.location,
      quantity: parseInt(listingData.quantity),
      pricePerPiece: parseInt(listingData.pricePerPiece),
      pricePerKg: parseInt(listingData.pricePerKg),
      rating: 5.0, // New listings start with default rating
      reviews: 0,
      image: listingData.images && listingData.images.length > 0 ? 
        { uri: listingData.images[0] } : 
        require('@/assets/images/coco1.jpg'), // Default image
      description: listingData.description,
      deliveryTime: '2-3 days', // Default delivery time
      datePosted: new Date().toISOString().split('T')[0],
      views: 0,
      inquiries: 0,
      status: 'Active'
    };

    setMarketplaceListings(prev => [marketplaceListing, ...prev]);

    return newUserListing;
  };

  // Update listing
  const updateListing = (id, updates) => {
    setUserListings(prev => 
      prev.map(listing => 
        listing.id === id ? { ...listing, ...updates } : listing
      )
    );

    // Also update in marketplace if exists
    setMarketplaceListings(prev => 
      prev.map(listing => 
        listing.id === `mp_${id}` ? { 
          ...listing, 
          ...updates,
          quantity: updates.quantity ? parseInt(updates.quantity) : listing.quantity,
          pricePerPiece: updates.pricePerPiece ? parseInt(updates.pricePerPiece) : listing.pricePerPiece,
          pricePerKg: updates.pricePerKg ? parseInt(updates.pricePerKg) : listing.pricePerKg,
        } : listing
      )
    );
  };

  // Delete listing
  const deleteListing = (id) => {
    setUserListings(prev => prev.filter(listing => listing.id !== id));
    setMarketplaceListings(prev => prev.filter(listing => listing.id !== `mp_${id}`));
  };

  // Increment views (for marketplace)
  const incrementViews = (id) => {
    setMarketplaceListings(prev => 
      prev.map(listing => 
        listing.id === id ? { ...listing, views: listing.views + 1 } : listing
      )
    );
  };

  // Increment inquiries
  const incrementInquiries = (id) => {
    setMarketplaceListings(prev => 
      prev.map(listing => 
        listing.id === id ? { ...listing, inquiries: listing.inquiries + 1 } : listing
      )
    );

    // Also update user listings if it's user's listing
    const userListingId = id.replace('mp_', '');
    setUserListings(prev => 
      prev.map(listing => 
        listing.id === userListingId ? { ...listing, inquiries: listing.inquiries + 1 } : listing
      )
    );
  };

  const value = {
    marketplaceListings,
    userListings,
    addListing,
    updateListing,
    deleteListing,
    incrementViews,
    incrementInquiries
  };

  return (
    <ListingsContext.Provider value={value}>
      {children}
    </ListingsContext.Provider>
  );
};

export const useListings = () => {
  const context = useContext(ListingsContext);
  if (!context) {
    throw new Error('useListings must be used within a ListingsProvider');
  }
  return context;
};

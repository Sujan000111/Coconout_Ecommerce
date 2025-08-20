import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Plus, 
  Camera, 
  MapPin, 
  Package,
  DollarSign,
  Save,
  Eye,
  X
} from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { useListings } from '@/contexts/ListingsContext';

export default function SellScreen() {
  const { userListings, addListing, deleteListing } = useListings();
  
  const [listing, setListing] = useState({
    quantity: '',
    location: '',
    pricePerPiece: '',
    pricePerKg: '',
    description: '',
    images: []
  });



  const [showForm, setShowForm] = useState(false);

  // Image picker functions
  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access your photo library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
      aspect: [4, 3],
    });

    if (!result.canceled && result.assets) {
      const newImages = result.assets.map(asset => asset.uri);
      setListing(prev => ({
        ...prev,
        images: [...prev.images, ...newImages].slice(0, 5) // Limit to 5 images
      }));
    }
  };

  const takePicture = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access your camera');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      aspect: [4, 3],
    });

    if (!result.canceled && result.assets) {
      const newImage = result.assets[0].uri;
      setListing(prev => ({
        ...prev,
        images: [...prev.images, newImage].slice(0, 5) // Limit to 5 images
      }));
    }
  };

  const showImagePicker = () => {
    Alert.alert(
      'Select Image',
      'Choose how you want to add photos',
      [
        { text: 'Camera', onPress: takePicture },
        { text: 'Photo Library', onPress: pickImages },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const removeImage = (indexToRemove) => {
    setListing(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };

  const handleInputChange = (field, value) => {
    setListing(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmitListing = () => {
    if (!listing.quantity || !listing.location || !listing.pricePerPiece || !listing.pricePerKg) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    addListing(listing);
    setListing({
      quantity: '',
      location: '',
      pricePerPiece: '',
      pricePerKg: '',
      description: '',
      images: []
    });
    setShowForm(false);

    Alert.alert('Success', 'Your coconut listing has been posted successfully and is now live in the marketplace!');
  };

  const handleDeleteListing = (id) => {
    Alert.alert(
      'Delete Listing',
      'Are you sure you want to delete this listing? It will also be removed from the marketplace.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            deleteListing(id);
          }
        }
      ]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#30D158';
      case 'Sold Out': return '#FF3B30';
      case 'Inactive': return '#FF9500';
      default: return '#8E8E93';
    }
  };

  const renderListingCard = (item) => (
    <View key={item.id} style={styles.listingCard}>
      <View style={styles.listingHeader}>
        <View style={styles.listingHeaderLeft}>
          <Text style={styles.listingLocation}>{item.location}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
            <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
              {item.status}
            </Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => handleDeleteListing(item.id)}
        >
          <Text style={styles.deleteButtonText}>×</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.listingDescription}>{item.description}</Text>

      <View style={styles.listingDetails}>
        <View style={styles.detailRow}>
          <Package size={16} color="#4A7C59" />
          <Text style={styles.detailText}>Quantity: {item.quantity} pieces</Text>
        </View>
        <View style={styles.detailRow}>
          <DollarSign size={16} color="#4A7C59" />
          <Text style={styles.detailText}>₹{item.pricePerPiece}/piece, ₹{item.pricePerKg}/kg</Text>
        </View>
      </View>

      <View style={styles.listingStats}>
        <View style={styles.statItem}>
          <Eye size={14} color="#666" />
          <Text style={styles.statText}>{item.views} views</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statText}>{item.inquiries} inquiries</Text>
        </View>
        <Text style={styles.dateText}>Posted: {item.datePosted}</Text>
      </View>
    </View>
  );

  if (showForm) {
    return (
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView 
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => setShowForm(false)}
            >
              <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>🥥 Post New Listing</Text>
          </View>

          <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  <Package size={16} color="#2D5016" /> Quantity (pieces) *
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 100"
                  value={listing.quantity}
                  onChangeText={(value) => handleInputChange('quantity', value)}
                  keyboardType="numeric"
                  placeholderTextColor="#999"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  <MapPin size={16} color="#2D5016" /> Location *
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Mysore, Karnataka"
                  value={listing.location}
                  onChangeText={(value) => handleInputChange('location', value)}
                  placeholderTextColor="#999"
                />
              </View>

              <View style={styles.priceRow}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                  <Text style={styles.inputLabel}>
                    <DollarSign size={16} color="#2D5016" /> Price/Piece *
                  </Text>
                  <TextInput
                    style={styles.input}
                    placeholder="₹25"
                    value={listing.pricePerPiece}
                    onChangeText={(value) => handleInputChange('pricePerPiece', value)}
                    keyboardType="numeric"
                    placeholderTextColor="#999"
                  />
                </View>

                <View style={[styles.inputGroup, { flex: 1, marginLeft: 10 }]}>
                  <Text style={styles.inputLabel}>
                    <DollarSign size={16} color="#2D5016" /> Price/Kg *
                  </Text>
                  <TextInput
                    style={styles.input}
                    placeholder="₹45"
                    value={listing.pricePerKg}
                    onChangeText={(value) => handleInputChange('pricePerKg', value)}
                    keyboardType="numeric"
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Describe your coconuts (freshness, farming method, etc.)"
                  value={listing.description}
                  onChangeText={(value) => handleInputChange('description', value)}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  placeholderTextColor="#999"
                />
              </View>

              <TouchableOpacity style={styles.photoButton} onPress={showImagePicker}>
                <Camera size={20} color="#2D5016" />
                <Text style={styles.photoButtonText}>
                  {listing.images.length > 0 ? `${listing.images.length} Photo(s) Added` : 'Add Photos'}
                </Text>
              </TouchableOpacity>

              {listing.images.length > 0 && (
                <View style={styles.imagePreviewContainer}>
                  <FlatList
                    data={listing.images}
                    horizontal
                    renderItem={({ item, index }) => (
                      <View style={styles.imagePreview}>
                        <Image source={{ uri: item }} style={styles.previewImage} />
                        <TouchableOpacity 
                          style={styles.removeImageButton}
                          onPress={() => removeImage(index)}
                        >
                          <X size={16} color="white" />
                        </TouchableOpacity>
                      </View>
                    )}
                    keyExtractor={(item, index) => index.toString()}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
              )}

              <TouchableOpacity 
                style={styles.submitButton}
                onPress={handleSubmitListing}
              >
                <Save size={20} color="white" />
                <Text style={styles.submitButtonText}>Post Listing</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏪 Sell Coconuts</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setShowForm(true)}
        >
          <Plus size={20} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{userListings.length}</Text>
            <Text style={styles.statLabel}>Total Listings</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {userListings.filter(item => item.status === 'Active').length}
            </Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {userListings.reduce((sum, item) => sum + item.views, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Views</Text>
          </View>
        </View>

        <View style={styles.listingsSection}>
          <Text style={styles.sectionTitle}>My Listings</Text>
          {userListings.length > 0 ? (
            userListings.map(renderListingCard)
          ) : (
            <View style={styles.emptyState}>
              <Package size={48} color="#CCC" />
              <Text style={styles.emptyStateText}>No listings yet</Text>
              <Text style={styles.emptyStateSubtext}>
                Tap the + button to create your first coconut listing
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#2D5016',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  addButton: {
    backgroundColor: '#4A7C59',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D5016',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  listingsSection: {
    marginBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D5016',
    marginBottom: 15,
  },
  listingCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  listingHeaderLeft: {
    flex: 1,
  },
  listingLocation: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D5016',
    marginBottom: 5,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FF3B3020',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    fontSize: 18,
    color: '#FF3B30',
    fontWeight: 'bold',
  },
  listingDescription: {
    fontSize: 14,
    color: '#555',
    marginBottom: 15,
    lineHeight: 20,
  },
  listingDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    fontWeight: '500',
  },
  listingStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: 'white',
    borderRadius: 16,
    marginTop: 20,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 15,
    marginBottom: 5,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  formContainer: {
    flex: 1,
    padding: 15,
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8F5E8',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
    color: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  priceRow: {
    flexDirection: 'row',
  },
  photoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E8F5E8',
    borderStyle: 'dashed',
    borderRadius: 10,
    paddingVertical: 20,
    marginBottom: 25,
    backgroundColor: '#F8FDF8',
  },
  photoButtonText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#2D5016',
    fontWeight: '500',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D5016',
    paddingVertical: 15,
    borderRadius: 10,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  imagePreviewContainer: {
    marginBottom: 20,
  },
  imagePreview: {
    position: 'relative',
    marginRight: 10,
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#F0F8F0',
  },
  removeImageButton: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

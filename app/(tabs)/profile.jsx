import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Switch,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, MapPin, Phone, Mail, Bell, Shield, CreditCard, CircleHelp as HelpCircle, LogOut, Settings, Star, Package, TrendingUp, Globe } from 'lucide-react-native';
import { useAuthContext } from '@/contexts/AuthContext';
import { logoutUser } from '@/services/authService';
import { router } from 'expo-router';

const mockProfile = {
  name: 'Ravi Kumar',
  email: 'ravi.kumar@example.com',
  phone: '+91 98765 43210',
  location: 'Mysore, Karnataka',
  userType: 'both',
  rating: 4.8,
  totalOrders: 25,
  totalSales: 150000
};

export default function ProfileScreen() {
  const { userProfile } = useAuthContext();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationSharingEnabled, setLocationSharingEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  // Use userProfile from Firebase if available, otherwise use mock data
  const profile = userProfile || mockProfile;

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            const result = await logoutUser();
                         if (result.success) {
               Alert.alert('Success', 'You have been logged out successfully', [
                 { text: 'OK', onPress: () => router.replace('/auth/unified-login') }
               ]);
             } else {
              Alert.alert('Error', result.error);
            }
          }
        }
      ]
    );
  };

  const StatCard = ({ icon, label, value, color = '#2D5016' }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        {icon}
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    showSwitch = false, 
    switchValue = false, 
    onSwitchChange 
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingItemLeft}>
        <View style={styles.settingIcon}>{icon}</View>
        <View>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#E0E0E0', true: '#2D501680' }}
          thumbColor={switchValue ? '#2D5016' : '#f4f3f4'}
        />
      ) : (
        <Text style={styles.settingArrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>👤 Profile</Text>
          <TouchableOpacity style={styles.editButton}>
            <Settings size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <View style={styles.profileCard}>
          <View style={styles.profileAvatar}>
            <User size={40} color="#2D5016" />
          </View>
          <Text style={styles.profileName}>{profile.name}</Text>
          <Text style={styles.profileType}>
            {profile.userType === 'both' ? 'Buyer & Seller' : 
             profile.userType === 'seller' ? 'Seller' : 'Buyer'}
          </Text>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Mail size={14} color="#666" />
              <Text style={styles.contactText}>{profile.email}</Text>
            </View>
            <View style={styles.contactItem}>
              <Phone size={14} color="#666" />
              <Text style={styles.contactText}>{profile.phone}</Text>
            </View>
            <View style={styles.contactItem}>
              <MapPin size={14} color="#666" />
              <Text style={styles.contactText}>{profile.location}</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <StatCard
            icon={<Star size={20} color="#FFD700" />}
            label="Rating"
            value={`${profile.rating}★`}
            color="#FFD700"
          />
          <StatCard
            icon={<Package size={20} color="#4A7C59" />}
            label="Orders"
            value={profile.totalOrders.toString()}
            color="#4A7C59"
          />
          <StatCard
            icon={<TrendingUp size={20} color="#2D5016" />}
            label="Sales"
            value={`₹${(profile.totalSales / 1000).toFixed(0)}K`}
          />
        </View>

        {/* Settings Sections */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <SettingItem
            icon={<Bell size={20} color="#2D5016" />}
            title="Notifications"
            subtitle="Order updates and alerts"
            showSwitch={true}
            switchValue={notificationsEnabled}
            onSwitchChange={setNotificationsEnabled}
          />
          
          <SettingItem
            icon={<MapPin size={20} color="#2D5016" />}
            title="Location Sharing"
            subtitle="Share location for better delivery"
            showSwitch={true}
            switchValue={locationSharingEnabled}
            onSwitchChange={setLocationSharingEnabled}
          />
          
          <SettingItem
            icon={<Globe size={20} color="#2D5016" />}
            title="Language"
            subtitle={selectedLanguage}
            onPress={() => {
              Alert.alert(
                'Select Language',
                'Choose your preferred language',
                [
                  { text: 'English', onPress: () => setSelectedLanguage('English') },
                  { text: 'हिंदी', onPress: () => setSelectedLanguage('हिंदी') },
                  { text: 'ಕನ್ನಡ', onPress: () => setSelectedLanguage('ಕನ್ನಡ') },
                  { text: 'Cancel', style: 'cancel' }
                ]
              );
            }}
          />
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <SettingItem
            icon={<CreditCard size={20} color="#2D5016" />}
            title="Payment Methods"
            subtitle="Manage your payment options"
            onPress={() => Alert.alert('Payment Methods', 'Coming soon!')}
          />
          
          <SettingItem
            icon={<Shield size={20} color="#2D5016" />}
            title="Privacy & Security"
            subtitle="Manage your privacy settings"
            onPress={() => Alert.alert('Privacy & Security', 'Coming soon!')}
          />
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <SettingItem
            icon={<HelpCircle size={20} color="#2D5016" />}
            title="Help & Support"
            subtitle="FAQ and contact support"
            onPress={() => Alert.alert('Help & Support', 'Coming soon!')}
          />
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#FF3B30" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Coconut Marketplace v1.0.0</Text>
          <Text style={styles.footerText}>Made with 🥥 for farmers and buyers</Text>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  editButton: {
    padding: 8,
  },
  profileCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2D5016',
    marginBottom: 5,
  },
  profileType: {
    fontSize: 14,
    color: '#4A7C59',
    fontWeight: '500',
    marginBottom: 20,
  },
  contactInfo: {
    width: '100%',
    gap: 10,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
  },
  statsContainer: {
    flexDirection: 'row',
    margin: 15,
    marginTop: 0,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D5016',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  settingsSection: {
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D5016',
    padding: 15,
    paddingBottom: 5,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F8F0',
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  settingArrow: {
    fontSize: 20,
    color: '#CCC',
    fontWeight: 'bold',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    gap: 5,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});

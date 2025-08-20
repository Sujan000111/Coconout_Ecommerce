import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Package, Truck, CircleCheck as CheckCircle, Clock, MapPin, Phone, MessageCircle } from 'lucide-react-native';

const mockOrders = [
  {
    id: 'ORD001',
    sellerId: 'seller1',
    sellerName: 'Ravi Kumar',
    buyerId: 'buyer1',
    buyerName: 'Priya Sharma',
    quantity: 50,
    totalAmount: 1250,
    status: 'shipped',
    orderDate: '2024-01-15',
    deliveryAddress: 'MG Road, Bangalore, Karnataka - 560001',
    phone: '+91 98765 43210',
    trackingId: 'TRK123456789'
  },
  {
    id: 'ORD002',
    sellerId: 'seller2',
    sellerName: 'Priya Farms',
    buyerId: 'buyer2',
    buyerName: 'Arjun Patel',
    quantity: 25,
    totalAmount: 550,
    status: 'confirmed',
    orderDate: '2024-01-16',
    deliveryAddress: 'Anna Nagar, Chennai, Tamil Nadu - 600040',
    phone: '+91 87654 32109'
  },
  {
    id: 'ORD003',
    sellerId: 'seller1',
    sellerName: 'Ravi Kumar',
    buyerId: 'buyer3',
    buyerName: 'Meera Nair',
    quantity: 100,
    totalAmount: 2500,
    status: 'delivered',
    orderDate: '2024-01-10',
    deliveryAddress: 'Kochi Marine Drive, Kerala - 682031',
    phone: '+91 76543 21098'
  }
];

export default function OrdersScreen() {
  const [orders, setOrders] = useState(mockOrders);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState('all');

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FF9500';
      case 'confirmed': return '#007AFF';
      case 'shipped': return '#5856D6';
      case 'delivered': return '#30D158';
      case 'cancelled': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock size={16} color={getStatusColor(status)} />;
      case 'confirmed': return <CheckCircle size={16} color={getStatusColor(status)} />;
      case 'shipped': return <Truck size={16} color={getStatusColor(status)} />;
      case 'delivered': return <CheckCircle size={16} color={getStatusColor(status)} />;
      default: return <Package size={16} color={getStatusColor(status)} />;
    }
  };

  const filteredOrders = selectedTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedTab);

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const renderOrderCard = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>Order #{item.id}</Text>
          <Text style={styles.orderDate}>{item.orderDate}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          {getStatusIcon(item.status)}
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.participantInfo}>
          <Text style={styles.participantLabel}>Seller:</Text>
          <Text style={styles.participantName}>{item.sellerName}</Text>
        </View>
        <View style={styles.participantInfo}>
          <Text style={styles.participantLabel}>Buyer:</Text>
          <Text style={styles.participantName}>{item.buyerName}</Text>
        </View>
      </View>

      <View style={styles.orderSummary}>
        <Text style={styles.quantityText}>{item.quantity} coconuts</Text>
        <Text style={styles.amountText}>₹{item.totalAmount}</Text>
      </View>

      <View style={styles.addressContainer}>
        <MapPin size={14} color="#666" />
        <Text style={styles.address}>{item.deliveryAddress}</Text>
      </View>

      {item.trackingId && (
        <View style={styles.trackingContainer}>
          <Truck size={14} color="#4A7C59" />
          <Text style={styles.trackingText}>Tracking ID: {item.trackingId}</Text>
        </View>
      )}

      <View style={styles.orderActions}>
        <TouchableOpacity style={styles.contactButton}>
          <Phone size={16} color="#2D5016" />
          <Text style={styles.contactButtonText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.messageButton}>
          <MessageCircle size={16} color="#2D5016" />
          <Text style={styles.messageButtonText}>Message</Text>
        </TouchableOpacity>
        
        {item.status === 'confirmed' && (
          <TouchableOpacity 
            style={styles.updateButton}
            onPress={() => handleUpdateOrderStatus(item.id, 'shipped')}
          >
            <Text style={styles.updateButtonText}>Mark Shipped</Text>
          </TouchableOpacity>
        )}
        
        {item.status === 'shipped' && (
          <TouchableOpacity 
            style={styles.updateButton}
            onPress={() => handleUpdateOrderStatus(item.id, 'delivered')}
          >
            <Text style={styles.updateButtonText}>Mark Delivered</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📦 Orders</Text>
        <Text style={styles.headerSubtitle}>Manage your coconut orders</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        {['all', 'pending', 'shipped', 'delivered'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.filterTab,
              selectedTab === tab && styles.activeFilterTab
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[
              styles.filterTabText,
              selectedTab === tab && styles.activeFilterTabText
            ]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        renderItem={renderOrderCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.ordersList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#2D5016']}
          />
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Package size={48} color="#CCC" />
            <Text style={styles.emptyStateText}>No orders found</Text>
            <Text style={styles.emptyStateSubtext}>
              Your orders will appear here once you start buying or selling
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF8',
  },
  header: {
    padding: 20,
    backgroundColor: '#2D5016',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E8F5E8',
    opacity: 0.9,
  },
  filterTabs: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E8F5E8',
  },
  activeFilterTab: {
    backgroundColor: '#2D5016',
    borderColor: '#2D5016',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeFilterTabText: {
    color: 'white',
  },
  ordersList: {
    padding: 15,
    paddingBottom: 100,
  },
  orderCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D5016',
  },
  orderDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  orderDetails: {
    marginBottom: 10,
  },
  participantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  participantLabel: {
    fontSize: 14,
    color: '#666',
    width: 50,
  },
  participantName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  orderSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#F8FDF8',
    borderRadius: 6,
  },
  quantityText: {
    fontSize: 14,
    color: '#4A7C59',
    fontWeight: '500',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2D5016',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 5,
  },
  address: {
    fontSize: 12,
    color: '#666',
    flex: 1,
    lineHeight: 16,
  },
  trackingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 5,
  },
  trackingText: {
    fontSize: 12,
    color: '#4A7C59',
    fontWeight: '500',
  },
  orderActions: {
    flexDirection: 'row',
    gap: 8,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2D5016',
    borderRadius: 6,
    gap: 4,
  },
  contactButtonText: {
    fontSize: 12,
    color: '#2D5016',
    fontWeight: '500',
  },
  messageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2D5016',
    borderRadius: 6,
    gap: 4,
  },
  messageButtonText: {
    fontSize: 12,
    color: '#2D5016',
    fontWeight: '500',
  },
  updateButton: {
    flex: 1,
    backgroundColor: '#2D5016',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  updateButtonText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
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
    paddingHorizontal: 40,
  },
});

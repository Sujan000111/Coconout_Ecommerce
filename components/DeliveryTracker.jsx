import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Package, CircleCheck as CheckCircle, Truck, Chrome as Home, Clock } from 'lucide-react-native';

export default function DeliveryTracker({ orderId, currentStatus }) {
  const getDeliverySteps = () => {
    const steps = [
      {
        id: 'confirmed',
        title: 'Order Confirmed',
        subtitle: 'Seller has confirmed your order',
        status: 'completed',
        timestamp: '2024-01-15 10:30 AM'
      },
      {
        id: 'packed',
        title: 'Coconuts Packed',
        subtitle: 'Fresh coconuts packed for delivery',
        status: currentStatus === 'confirmed' ? 'current' : 'completed',
        timestamp: currentStatus !== 'confirmed' ? '2024-01-15 2:15 PM' : undefined
      },
      {
        id: 'shipped',
        title: 'Shipped',
        subtitle: 'Package handed to delivery partner',
        status: currentStatus === 'packed' ? 'current' : 
               ['shipped', 'out_for_delivery', 'delivered'].includes(currentStatus) ? 'completed' : 'pending',
        timestamp: ['shipped', 'out_for_delivery', 'delivered'].includes(currentStatus) ? 
                  '2024-01-16 9:00 AM' : undefined
      },
      {
        id: 'out_for_delivery',
        title: 'Out for Delivery',
        subtitle: 'Package is on the way to you',
        status: currentStatus === 'shipped' ? 'current' : 
               ['out_for_delivery', 'delivered'].includes(currentStatus) ? 'completed' : 'pending',
        timestamp: ['out_for_delivery', 'delivered'].includes(currentStatus) ? 
                  '2024-01-16 2:30 PM' : undefined
      },
      {
        id: 'delivered',
        title: 'Delivered',
        subtitle: 'Coconuts delivered successfully',
        status: currentStatus === 'out_for_delivery' ? 'current' : 
               currentStatus === 'delivered' ? 'completed' : 'pending',
        timestamp: currentStatus === 'delivered' ? '2024-01-16 5:45 PM' : undefined
      }
    ];

    return steps;
  };

  const getStepIcon = (stepId, status) => {
    const iconProps = {
      size: 20,
      color: status === 'completed' ? '#30D158' : 
             status === 'current' ? '#2D5016' : '#CCC'
    };

    switch (stepId) {
      case 'confirmed': return <CheckCircle {...iconProps} />;
      case 'packed': return <Package {...iconProps} />;
      case 'shipped': return <Truck {...iconProps} />;
      case 'out_for_delivery': return <Truck {...iconProps} />;
      case 'delivered': return <Home {...iconProps} />;
      default: return <Clock {...iconProps} />;
    }
  };

  const steps = getDeliverySteps();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚚 Delivery Tracking</Text>
      <Text style={styles.orderId}>Order #{orderId}</Text>

      <View style={styles.stepsContainer}>
        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepContainer}>
            <View style={styles.stepLeft}>
              <View style={[
                styles.stepIcon,
                step.status === 'completed' && styles.stepIconCompleted,
                step.status === 'current' && styles.stepIconCurrent,
              ]}>
                {getStepIcon(step.id, step.status)}
              </View>
              {index < steps.length - 1 && (
                <View style={[
                  styles.stepLine,
                  step.status === 'completed' && styles.stepLineCompleted
                ]} />
              )}
            </View>
            
            <View style={styles.stepContent}>
              <Text style={[
                styles.stepTitle,
                step.status === 'current' && styles.stepTitleCurrent,
                step.status === 'completed' && styles.stepTitleCompleted,
              ]}>
                {step.title}
              </Text>
              <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
              {step.timestamp && (
                <Text style={styles.stepTimestamp}>{step.timestamp}</Text>
              )}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.estimatedDelivery}>
        <Text style={styles.estimatedTitle}>Estimated Delivery</Text>
        <Text style={styles.estimatedTime}>
          {currentStatus === 'delivered' ? 'Delivered' : 'Tomorrow, 6:00 PM'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    margin: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D5016',
    textAlign: 'center',
    marginBottom: 5,
  },
  orderId: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
  },
  stepsContainer: {
    marginBottom: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepLeft: {
    alignItems: 'center',
    marginRight: 15,
  },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  stepIconCompleted: {
    backgroundColor: '#E8F5E8',
    borderColor: '#30D158',
  },
  stepIconCurrent: {
    backgroundColor: '#E8F5E8',
    borderColor: '#2D5016',
  },
  stepLine: {
    width: 2,
    height: 30,
    backgroundColor: '#E0E0E0',
    marginTop: 5,
  },
  stepLineCompleted: {
    backgroundColor: '#30D158',
  },
  stepContent: {
    flex: 1,
    paddingTop: 5,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginBottom: 2,
  },
  stepTitleCurrent: {
    color: '#2D5016',
  },
  stepTitleCompleted: {
    color: '#30D158',
  },
  stepSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  stepTimestamp: {
    fontSize: 12,
    color: '#4A7C59',
    fontWeight: '500',
  },
  estimatedDelivery: {
    backgroundColor: '#E8F5E8',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  estimatedTitle: {
    fontSize: 14,
    color: '#4A7C59',
    marginBottom: 5,
  },
  estimatedTime: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D5016',
  },
});

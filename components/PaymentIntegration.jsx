import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CreditCard, Smartphone, Banknote } from 'lucide-react-native';

export default function PaymentIntegration({ 
  totalAmount, 
  onPaymentComplete 
}) {

  const handleRazorpayPayment = () => {
    // This would integrate with Razorpay SDK
    Alert.alert(
      'Razorpay Payment',
      `Amount: ₹${totalAmount}\n\nIn a real app, this would open Razorpay checkout.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Pay Now', 
          onPress: () => {
            // Simulate successful payment
            const mockPaymentId = `pay_${Date.now()}`;
            onPaymentComplete(mockPaymentId);
          }
        }
      ]
    );
  };

  const handleUPIPayment = () => {
    Alert.alert(
      'UPI Payment',
      `Amount: ₹${totalAmount}\n\nIn a real app, this would open UPI apps.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Pay with UPI', 
          onPress: () => {
            const mockPaymentId = `upi_${Date.now()}`;
            onPaymentComplete(mockPaymentId);
          }
        }
      ]
    );
  };

  const handleCODPayment = () => {
    Alert.alert(
      'Cash on Delivery',
      `Amount: ₹${totalAmount}\n\nYou will pay when the coconuts are delivered.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm COD', 
          onPress: () => {
            const mockPaymentId = `cod_${Date.now()}`;
            onPaymentComplete(mockPaymentId);
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Payment Method</Text>
      <Text style={styles.amount}>Total: ₹{totalAmount}</Text>

      <TouchableOpacity style={styles.paymentOption} onPress={handleRazorpayPayment}>
        <CreditCard size={24} color="#2D5016" />
        <View style={styles.paymentOptionContent}>
          <Text style={styles.paymentOptionTitle}>Credit/Debit Card</Text>
          <Text style={styles.paymentOptionSubtitle}>Secure payment via Razorpay</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.paymentOption} onPress={handleUPIPayment}>
        <Smartphone size={24} color="#2D5016" />
        <View style={styles.paymentOptionContent}>
          <Text style={styles.paymentOptionTitle}>UPI Payment</Text>
          <Text style={styles.paymentOptionSubtitle}>Pay with any UPI app</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.paymentOption} onPress={handleCODPayment}>
        <Banknote size={24} color="#2D5016" />
        <View style={styles.paymentOptionContent}>
          <Text style={styles.paymentOptionTitle}>Cash on Delivery</Text>
          <Text style={styles.paymentOptionSubtitle}>Pay when you receive</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.securityNote}>
        🔒 All payments are secure and encrypted
      </Text>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  amount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D5016',
    textAlign: 'center',
    marginBottom: 25,
    paddingVertical: 10,
    backgroundColor: '#E8F5E8',
    borderRadius: 8,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8F5E8',
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
  },
  paymentOptionContent: {
    marginLeft: 15,
    flex: 1,
  },
  paymentOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  paymentOptionSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  securityNote: {
    fontSize: 12,
    color: '#4A7C59',
    textAlign: 'center',
    marginTop: 15,
    fontStyle: 'italic',
  },
});

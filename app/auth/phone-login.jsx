import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Phone, ArrowLeft, MessageSquare } from 'lucide-react-native';
import { sendPhoneVerificationCode, verifyPhoneCode } from '@/services/authService';

export default function PhoneLoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);

  const handleSendCode = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    
    try {
      const result = await sendPhoneVerificationCode(phoneNumber);
      
      if (result.success) {
        setConfirmationResult(result.confirmationResult);
        setCodeSent(true);
        Alert.alert('Success', 'Verification code sent to your phone number');
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (_error) {
      Alert.alert('Error', 'Failed to send verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      Alert.alert('Error', 'Please enter the 6-digit verification code');
      return;
    }

    setIsLoading(true);
    
    try {
      const result = await verifyPhoneCode(confirmationResult, verificationCode);
      
      if (result.success) {
        Alert.alert('Success', 'Phone number verified successfully!', [
          { text: 'OK', onPress: () => router.replace('/(tabs)') }
        ]);
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (_error) {
      Alert.alert('Error', 'Failed to verify code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!phoneNumber) {
      Alert.alert('Error', 'Please enter your phone number first');
      return;
    }

    setIsLoading(true);
    
    try {
      const result = await sendPhoneVerificationCode(phoneNumber);
      
      if (result.success) {
        setConfirmationResult(result.confirmationResult);
        Alert.alert('Success', 'New verification code sent to your phone number');
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (_error) {
      Alert.alert('Error', 'Failed to resend code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color="#2D5016" />
            </TouchableOpacity>
            <Text style={styles.logo}>🥥</Text>
            <Text style={styles.title}>Phone Verification</Text>
            <Text style={styles.subtitle}>
              {codeSent 
                ? 'Enter the 6-digit code sent to your phone' 
                : 'Enter your phone number to receive a verification code'
              }
            </Text>
          </View>

          {/* Phone Number Input */}
          {!codeSent && (
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <View style={styles.inputContainer}>
                  <Phone size={18} color="#666" />
                  <TextInput
                    style={styles.input}
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    placeholder="Enter your phone number"
                    keyboardType="phone-pad"
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              <TouchableOpacity 
                style={[styles.sendCodeButton, isLoading && styles.buttonDisabled]}
                onPress={handleSendCode}
                disabled={isLoading}
              >
                <Text style={styles.sendCodeButtonText}>
                  {isLoading ? 'Sending Code...' : 'Send Verification Code'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Verification Code Input */}
          {codeSent && (
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Verification Code</Text>
                <View style={styles.inputContainer}>
                  <MessageSquare size={18} color="#666" />
                  <TextInput
                    style={styles.input}
                    value={verificationCode}
                    onChangeText={setVerificationCode}
                    placeholder="Enter 6-digit code"
                    keyboardType="number-pad"
                    maxLength={6}
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              <TouchableOpacity 
                style={[styles.verifyButton, isLoading && styles.buttonDisabled]}
                onPress={handleVerifyCode}
                disabled={isLoading}
              >
                <Text style={styles.verifyButtonText}>
                  {isLoading ? 'Verifying...' : 'Verify Code'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.resendButton}
                onPress={handleResendCode}
                disabled={isLoading}
              >
                <Text style={styles.resendButtonText}>Resend Code</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.changeNumberButton}
                onPress={() => {
                  setCodeSent(false);
                  setVerificationCode('');
                  setConfirmationResult(null);
                }}
              >
                <Text style={styles.changeNumberButtonText}>Change Phone Number</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Alternative Options */}
          <View style={styles.alternativeOptions}>
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <Link href="/auth/login" style={styles.alternativeLink}>
              <Text style={styles.alternativeLinkText}>Continue with Email</Text>
            </Link>

            <View style={styles.signupPrompt}>
              <Text style={styles.signupPromptText}>Don&apos;t have an account? </Text>
              <Link href="/auth/signup" style={styles.signupLink}>
                <Text style={styles.signupLinkText}>Sign Up</Text>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF8',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 20,
    marginBottom: 30,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 20,
    padding: 8,
  },
  logo: {
    fontSize: 50,
    marginBottom: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2D5016',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    marginTop: 0,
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
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8F5E8',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#FAFAFA',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  sendCodeButton: {
    backgroundColor: '#2D5016',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  verifyButton: {
    backgroundColor: '#2D5016',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  sendCodeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  verifyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resendButton: {
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  resendButtonText: {
    color: '#2D5016',
    fontSize: 14,
    fontWeight: '500',
  },
  changeNumberButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  changeNumberButtonText: {
    color: '#666',
    fontSize: 14,
  },
  alternativeOptions: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8F5E8',
  },
  dividerText: {
    marginHorizontal: 15,
    fontSize: 14,
    color: '#999',
  },
  alternativeLink: {
    alignItems: 'center',
    marginBottom: 20,
  },
  alternativeLinkText: {
    color: '#2D5016',
    fontSize: 16,
    fontWeight: '500',
  },
  signupPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupPromptText: {
    fontSize: 14,
    color: '#666',
  },
  signupLink: {},
  signupLinkText: {
    fontSize: 14,
    color: '#2D5016',
    fontWeight: '600',
  },

});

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
import { Mail, Lock, Eye, EyeOff, Phone, MessageSquare } from 'lucide-react-native';
import { loginUser, resetPassword, sendPhoneVerificationCode, verifyPhoneCode } from '@/services/authService';

export default function UnifiedLoginScreen() {
  const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'phone'
  
  // Email login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Phone login state
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  
  // Common state
  const [isLoading, setIsLoading] = useState(false);

  // Email login handlers
  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    const result = await loginUser(email, password);
    setIsLoading(false);
    
    if (result.success) {
      Alert.alert('Success', 'Login successful!', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') }
      ]);
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address first');
      return;
    }

    const result = await resetPassword(email);
    if (result.success) {
      Alert.alert('Success', 'Password reset email sent! Check your inbox.');
    } else {
      Alert.alert('Error', result.error);
    }
  };

  // Phone login handlers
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

  const resetPhoneForm = () => {
    setCodeSent(false);
    setVerificationCode('');
    setConfirmationResult(null);
  };

  const MethodToggle = ({ method, label, icon }) => (
    <TouchableOpacity
      style={[
        styles.methodToggle,
        loginMethod === method && styles.methodToggleActive
      ]}
      onPress={() => {
        setLoginMethod(method);
        resetPhoneForm();
      }}
    >
      {icon}
      <Text style={[
        styles.methodToggleText,
        loginMethod === method && styles.methodToggleTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.logo}>🥥</Text>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to your coconut marketplace account</Text>
          </View>

          {/* Login Method Toggle */}
          <View style={styles.methodToggleContainer}>
            <MethodToggle 
              method="email" 
              label="Email" 
              icon={<Mail size={20} color={loginMethod === 'email' ? 'white' : '#2D5016'} />} 
            />
            <MethodToggle 
              method="phone" 
              label="Phone" 
              icon={<Phone size={20} color={loginMethod === 'phone' ? 'white' : '#2D5016'} />} 
            />
          </View>

          {/* Email Login Form */}
          {loginMethod === 'email' && (
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <View style={styles.inputContainer}>
                  <Mail size={18} color="#666" />
                  <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.inputContainer}>
                  <Lock size={18} color="#666" />
                  <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter your password"
                    secureTextEntry={!showPassword}
                    autoComplete="password"
                    placeholderTextColor="#999"
                  />
                  <TouchableOpacity 
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                    {showPassword ? 
                      <EyeOff size={18} color="#666" /> : 
                      <Eye size={18} color="#666" />
                    }
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity style={styles.forgotPassword} onPress={handleForgotPassword}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                onPress={handleEmailLogin}
                disabled={isLoading}
              >
                <Text style={styles.loginButtonText}>
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Phone Login Form */}
          {loginMethod === 'phone' && (
            <View style={styles.form}>
              {!codeSent ? (
                <>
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
                    style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                    onPress={handleSendCode}
                    disabled={isLoading}
                  >
                    <Text style={styles.loginButtonText}>
                      {isLoading ? 'Sending Code...' : 'Send Verification Code'}
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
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
                    style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                    onPress={handleVerifyCode}
                    disabled={isLoading}
                  >
                    <Text style={styles.loginButtonText}>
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
                    onPress={resetPhoneForm}
                  >
                    <Text style={styles.changeNumberButtonText}>Change Phone Number</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}

          {/* Sign Up Prompt */}
          <View style={styles.signupPrompt}>
            <Text style={styles.signupPromptText}>Don&apos;t have an account? </Text>
            <Link href="/auth/signup" style={styles.signupLink}>
              <Text style={styles.signupLinkText}>Sign Up</Text>
            </Link>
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
  methodToggleContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  methodToggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2D5016',
    backgroundColor: '#FAFAFA',
    gap: 8,
  },
  methodToggleActive: {
    backgroundColor: '#2D5016',
  },
  methodToggleText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2D5016',
  },
  methodToggleTextActive: {
    color: 'white',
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
  eyeButton: {
    padding: 4,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#2D5016',
    fontWeight: '500',
  },
  loginButton: {
    backgroundColor: '#2D5016',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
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
  signupPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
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

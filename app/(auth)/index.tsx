import styles from '@/assets/styles/login.styles';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';
import { Link } from 'expo-router';
export default function Login() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { login: loginUser, isLoading, isCheckingAuth } = useAuthStore();

  const handlerSubmit = async () => {
    const result = await loginUser(login, password);

    if (!result.success) {
      Alert.alert('Erro', result.message || 'Ocorreu um erro ao carregar');
    }
  };

  const onInit = async () => {
    setLogin('');
    setPassword('');
    setShowPassword(false);
  };

  useEffect(() => {
    void onInit();
  }, []);

  // if (isCheckingAuth) return null;
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        <View style={styles.topIllustration}>
          <Image
            source={require('@/assets/images/bike-travellers-rafiki.png')}
            style={styles.illustrationImage}
            // resizeMode="contain"
            contentFit="contain"
          />
        </View>
        <View style={styles.card}>
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Login</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person" size={20} color={COLORS.primary} style={styles.inputIcon} />

                <TextInput
                  style={styles.input}
                  placeholder="Digite o login"
                  placeholderTextColor={COLORS.placeholderText}
                  value={login}
                  onChangeText={setLogin}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="***********"
                  placeholderTextColor={COLORS.placeholderText}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />

                <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={20} color={COLORS.primary} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.button} onPress={handlerSubmit} disabled={isLoading}>
              {isLoading ? <ActivityIndicator color={'#fff'} /> : <Text style={styles.buttonText}>Entrar</Text>}
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Não tem uma conta ?</Text>
              <Link href={'/signup'} style={styles.link} asChild>
                <TouchableOpacity>
                  <Text style={styles.link}>Cadastre-se</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

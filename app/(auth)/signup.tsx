import styles from '@/assets/styles/signup.styles';
import COLORS from '@/constants/colors';
import { useAuthStore } from '@/store/authStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { ActivityIndicator, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Toast } from 'toastify-react-native';

export default function Signup() {
  const router = useRouter();

  const { user, setUser, register } = useAuthStore();

  const [nome, setNome] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handlerSubmit = async () => {
    setIsLoading(true);

    const result = await register({ login, password, name: nome });

    if (!result.success) {
      Toast.error(String(result.err));
    }

    if (result.success) {
      Toast.success('Cadastro realizado com sucesso');
      router.push('/(auth)');
    }

    setIsLoading(false);
  };
  const onInit = async () => {
    setLogin('');
    setIsLoading(false);
  };

  useEffect(() => {
    void onInit();
  }, []);
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>BoraPeladar 🚲</Text>
            <Text style={styles.subtitle}>Pedale com a comunidade e faça amigos</Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person" size={20} color={COLORS.primary} style={styles.inputIcon} />

                <TextInput
                  style={styles.input}
                  placeholder="Edson Cândido"
                  placeholderTextColor={COLORS.placeholderText}
                  value={nome}
                  onChangeText={setNome}
                  keyboardType="default"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Login</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="edson.candido@gmail.com"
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
                  placeholder="**********"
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
              {isLoading ? <ActivityIndicator color={'#fff'} /> : <Text style={styles.buttonText}>Cadastrar</Text>}
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Já possui uma conta?</Text>

              <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.link}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

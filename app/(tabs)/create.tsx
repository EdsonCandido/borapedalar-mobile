import styles from '@/assets/styles/create.styles';
import COLORS from '@/constants/colors';
import { dateFormat } from '@/lib/dateFormat';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
export default function Create() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState(2);

  const [eventDate, setEventDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const [image, setImage] = useState<null | string>(null);
  const [imageBase64, setImageBase64] = useState<null | string>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const pickImage = async () => {
    try {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Erro', 'Precisamos da permissão para acessar a galeria');
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.5,
        base64: true,
      });

      if (!result.canceled) {
        if (result.assets.length > 0) {
          setImage(result.assets[0].uri);
          if (result.assets[0].base64) {
            setImageBase64(result.assets[0].base64);
          } else {
            const base64 = await FileSystem.readAsStringAsync(result.assets[0].uri, {
              encoding: FileSystem.EncodingType.Base64,
            });
            setImageBase64(base64);
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: Date) => {
    setEventDate(date);
    hideDatePicker();
  };

  const renderRatingPicker = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity style={styles.starButton} key={i} onPress={() => setDifficulty(i)}>
          <Ionicons
            name={i <= difficulty ? 'star' : 'star-outline'}
            size={32}
            color={i <= difficulty ? COLORS.primary : COLORS.textSecondary}
          />
        </TouchableOpacity>
      );
    }
    return <View style={styles.ratingContainer}>{stars}</View>;
  };

  const handlerSubmit = async () => {
    setIsLoading(true);

    if (title === '' || description === '' || image === null) {
      Alert.alert('Atenção', 'Preencha todos os campos');
      setIsLoading(false);
      return;
    }

    const uriParts = image.split('.');
    const fileType = uriParts[uriParts.length - 1];
    const imageType = fileType ? `image/${fileType.toLowerCase()}` : 'image/jpeg';

    const imageDataURL = `data:${imageType};base64,${imageBase64}`;

    const payload = {
      title,
      description,
      difficulty,
      date: dateFormat(eventDate, 'yyyy-MM-dd'),
      image: imageDataURL,
    };
    console.log(payload);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    const response = {
      success: true,
      data: {},
      message: '',
    };

    setIsLoading(false);
    if (response.success) {
      Alert.alert('Sucesso', 'Evento criado com sucesso');
      setTitle('');
      setDescription('');
      setDifficulty(3);
      setImage(null);
      setImageBase64(null);
      router.push('/');
    } else {
      Alert.alert('Erro', response.message || 'Ocorreu um erro ao carregar');
    }
  };

  const onInit = async () => {
    setTitle('');
    setDescription('');
    setDifficulty(2);
    setImage(null);
    setImageBase64(null);
    setIsLoading(false);
  };

  useEffect(() => {
    void onInit();
  }, []);
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <DateTimePickerModal
        locale="pt_BR"
        isVisible={isDatePickerVisible}
        mode="date"
        date={eventDate}
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
      <ScrollView style={styles.scrollViewStyle} contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Novo Evento</Text>
            <Text style={styles.subtitle}>Compartilhe seus trajetos com a comunidade</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Nome do evento</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="bicycle-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />

                <TextInput
                  style={styles.input}
                  placeholder="Evento"
                  placeholderTextColor={COLORS.placeholderText}
                  value={title}
                  onChangeText={setTitle}
                  keyboardType="default"
                  autoCapitalize="sentences"
                />
              </View>
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Data do evento</Text>
              <TouchableOpacity style={styles.inputContainer} onPress={showDatePicker}>
                <Ionicons name="calendar-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />

                <TextInput
                  style={styles.input}
                  pointerEvents="none"
                  editable={false}
                  placeholder="Evento"
                  placeholderTextColor={COLORS.placeholderText}
                  value={dateFormat(eventDate, 'dd/MM/yyyy')}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Dificuldade</Text>
              {renderRatingPicker()}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Banner</Text>
              <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                {image ? (
                  <Image source={{ uri: image }} style={styles.previewImage} />
                ) : (
                  <View style={styles.placeholderContainer}>
                    <Ionicons name="image-outline" size={40} color={COLORS.textSecondary} />
                    <Text style={styles.placeholderText}>Selecione uma imagem</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Informações adicionais</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Informações adicionais sobre o eventos "
                placeholderTextColor={COLORS.placeholderText}
                value={description}
                onChangeText={setDescription}
                autoCapitalize="sentences"
                keyboardType="default"
                inputMode="text"
                multiline
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handlerSubmit} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <>
                  <Ionicons name="cloud-upload-outline" size={20} color={COLORS.white} style={styles.buttonIcon} />
                  <Text style={styles.buttonText}>Enviar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

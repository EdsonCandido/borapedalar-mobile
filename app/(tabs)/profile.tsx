import styles from '@/assets/styles/profile.styles';
import Loader from '@/components/Loader';
import LogoutButton from '@/components/LogoutButton';
import ProfileHeader from '@/components/ProfileHeader';
import COLORS from '@/constants/colors';
import { dateFormat } from '@/lib/dateFormat';
import { sleep } from '@/lib/sleep';
import { getMyTours, removeTour } from '@/service/tours.http';
import { tTours } from '@/types/tTours';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, RefreshControl, Text, TouchableOpacity, View } from 'react-native';

export default function Profile() {
  const router = useRouter();

  const [yorTurns, setYourTurns] = useState<tTours[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [deleteItem, setDeleteItem] = useState<number | null>(null);

  const fetchTours = async () => {
    const request = await getMyTours();

    if (request.success) {
      setYourTurns(request.data || []);
    } else {
      Alert.alert('Erro', request.message || 'Ocorreu um erro ao carregar');
    }

    setIsLoading(false);
  };

  const handleRemoveItem = async (codItem: number) => {
    setDeleteItem(codItem);
    await removeTour(codItem);
    await sleep(600);
    setDeleteItem(null);
  };

  const confirmDelete = (codItem: number) => {
    Alert.alert('Remover Recomendação', 'Tem certeza que deseja remover esse item?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => handleRemoveItem(codItem) },
    ]);
  };
  const renderItem = ({ item }: { item: tTours }) => (
    <View style={styles.bookItem}>
      <Image source={item.image} style={styles.bookImage} />
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <View style={styles.ratingContainer}>{renderRatingDificulty(item.difficulty)}</View>
        <Text style={styles.bookCaption} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.bookDate}>{dateFormat(item.date, 'dd/MM/yyyy')}</Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={() => confirmDelete(item.cod)}>
        {deleteItem === item.cod ? (
          <ActivityIndicator size="small" color={COLORS.primary} />
        ) : (
          <Ionicons name="trash-outline" size={20} color={COLORS.primary} />
        )}
      </TouchableOpacity>
    </View>
  );

  const renderRatingDificulty = (rating: number) => {
    const stars = [];
    for (let index = 1; index <= 5; index++) {
      stars.push(
        <Ionicons
          size={16}
          key={index}
          name={index <= rating ? 'star' : 'star-outline'}
          color={index <= rating ? '#f4b400' : COLORS.textSecondary}
          style={{ marginRight: 2 }}
        />
      );
    }

    return stars;
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await sleep(500);
    await fetchTours();
    setRefreshing(false);
  };

  const onInit = async () => {
    void fetchTours();
  };

  useEffect(() => {
    void onInit();
  }, []);

  if (isLoading && !refreshing) return <Loader />;

  return (
    <View style={styles.container}>
      <ProfileHeader />
      <LogoutButton />

      <View style={styles.booksHeader}>
        <Text style={styles.bookTitle}> Seus eventos marcados 🚲</Text>
        <Text style={styles.booksCount}>{yorTurns.length} eventos</Text>
      </View>

      <FlatList
        data={[]}
        renderItem={renderItem}
        keyExtractor={(item) => item.cod.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.booksList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="bicycle-outline" size={50} color={COLORS.textSecondary} />
            <Text style={styles.emptyText}>Nenhum evento marcado</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => router.push('/create')}>
              <Text style={styles.addButtonText}> Adicione seu primeiro evento</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
}

import styles from '@/assets/styles/home.styles';
import Loader from '@/components/Loader';
import COLORS from '@/constants/colors';
import { dateFormat } from '@/lib/dateFormat';
import { sleep } from '@/lib/sleep';
import { getTours } from '@/service/tours.http';
import { useAuthStore } from '@/store/authStore';
import { tTours } from '@/types/tTours';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';

export default function Home() {
  const { user } = useAuthStore();
  const [tours, setTours] = useState<tTours[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchTours = async (pageNumber = 1, isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else if (pageNumber === 1) {
      setIsLoading(true);
    }

    const request = await getTours();

    if (!request.success) {
      setIsLoading(false);
      setRefreshing(false);

      // Alert.alert('Erro', request.message || 'Ocorreu um erro ao carregar');

      return;
    }

    const uniqueTours: tTours[] =
      isRefresh || pageNumber === 1
        ? request.data!.data
        : (Array.from(new Set([...tours, ...request.data!.data].map((book) => book.cod))).map((cod) =>
            [...tours, ...request.data!.data].find((book) => book.cod === cod)
          ) as tTours[]);

    setTours(uniqueTours);

    setHasMore(pageNumber < request.data!.total);
    setPage(pageNumber);

    if (refreshing) {
      await sleep(700);
      setRefreshing(false);
    }

    setIsLoading(false);
  };

  const handleLoadMore = async () => {
    if (hasMore) {
      // await sleep(1000);
      await fetchTours(page + 1);
    }
  };

  const renderItem = ({ item }: { item: tTours }) => (
    <View style={styles.bookCard}>
      <View style={styles.bookHeader}>
        <View style={styles.userInfo}>
          <Image source={{ uri: item.user.profileImage }} style={styles.avatar} />

          <Text style={styles.username}>{item.user.name}</Text>
        </View>
      </View>

      <View style={styles.bookImageContainer}>
        <Image source={{ uri: item.image }} style={styles.bookImage} contentFit="cover" />
      </View>

      <View style={styles.bookDetails}>
        <Text style={styles.bookTitle}>{item.title}</Text>
        <View style={styles.ratingContainer}>{renderRatingDificulty(item.difficulty)}</View>
        <Text style={styles.caption}>{item.description}</Text>
        <Text style={styles.date}>Ocorrerá em: {dateFormat(item.date)}</Text>
      </View>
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
  const onInit = async () => {
    void fetchTours();
  };

  useEffect(() => {
    void onInit();
  }, []);

  if (isLoading) return <Loader size={20} />;
  return (
    <View style={styles.container}>
      <FlatList
        data={[]}
        keyExtractor={(e) => e.cod.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void fetchTours(1, true)}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{`BoraPeladar 🚲`}</Text>
            <Text style={styles.headerSubtitle}>{`Encontre sempre uma nova aventura`}</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons style={styles.emptyIcon} name="bicycle-outline" size={60} color={COLORS.textSecondary} />
            <Text style={styles.emptyText}>Nenhum tour encontrado</Text>
            <Text style={styles.emptySubtext}>Seja o primeiro a compartilhar uma aventura</Text>
          </View>
        }
        ListFooterComponent={
          hasMore && tours.length > 0 ? (
            <ActivityIndicator style={styles.footerLoader} size={'small'} color={COLORS.primary} />
          ) : null
        }
      />
    </View>
  );
}

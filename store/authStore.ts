import { tHttp } from '@/types/tGenerics';
import { tUser } from '@/types/tUser';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

interface AuthStore {
  user: null | tUser;
  accessToken: null | string;
  refreshToken: null | string;
  isLoading: boolean;
  isCheckingAuth: boolean;
  setUser: (user: tUser) => void;
  register: (newUser: Omit<tUser, 'cod' | 'profileImage'>) => Promise<tHttp<tUser>>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
  login: (login: string, password: string) => Promise<tHttp<tUser>>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isLoading: false,
  accessToken: null,
  refreshToken: null,
  isCheckingAuth: true,
  setUser: (user: tUser) => set({ user }),
  register: async (newUser: Omit<tUser, 'cod' | 'profileImage'>) => {
    set({ isLoading: true });

    // const response = await http
    //   .post('/user', newUser)
    //   .then((e) => ({ err: null, data: e.data, success: true }))
    //   .catch((e) => ({ err: e.response?.data || e.message, data: null, success: false }));

    const response = {
      success: true,
      data: {
        accessToken: 'accessToken',
        refreshToken: 'refreshToken',
        user: { ...newUser, cod: 1 },
      },
      message: '',
    };
    if (!response.success) {
      set({ isLoading: false });
      return { data: null, message: response.message, success: false };
    }

    const { accessToken, refreshToken, user } = response.data;

    await Promise.all([
      AsyncStorage.setItem('user', JSON.stringify(user)),
      AsyncStorage.setItem('accessToken', accessToken),
      AsyncStorage.setItem('refreshToken', refreshToken),
    ]);

    set({ accessToken, refreshToken, user, isLoading: false });

    return { ...response, data: user };
  },
  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const [userJson, accessToken, refreshToken] = await Promise.all([
        AsyncStorage.getItem('user'),
        AsyncStorage.getItem('accessToken'),
        AsyncStorage.getItem('refreshToken'),
      ]);

      const user = userJson ? JSON.parse(userJson) : null;

      set({ user, accessToken: accessToken || null, refreshToken: refreshToken || null, isCheckingAuth: false });
    } catch (error) {
      console.error('Error checking auth:', error);
      set({ user: null, accessToken: null, refreshToken: null, isCheckingAuth: false });
    }
  },
  logout: async () => {
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('accessToken');
    await AsyncStorage.removeItem('refreshToken');

    set({ user: null, accessToken: null, refreshToken: null });
  },
  login: async (login: string, password: string) => {
    set({ isLoading: true });
    // const response = await http
    //   .post('/session/login', { login, password })
    //   .then((e) => ({ err: null, data: e.data, success: true }))
    //   .catch((e) => ({ err: e.response?.data || e.message, data: null, success: false }));
    const response = {
      success: true,
      message: '',
      data: {
        accessToken: 'accessToken',
        refreshToken: 'refreshToken',
        user: { name: 'Edson', cod: 1, login: 'edson@gmail.com', profileImage: '', createdAt: new Date().toISOString() },
      },
    };

    if (!response.success) {
      set({ isLoading: false });

      return { data: null, message: response.message, success: false };
    }

    const { accessToken, refreshToken, user } = response.data;

    await Promise.all([
      AsyncStorage.setItem('user', JSON.stringify(user)),
      AsyncStorage.setItem('accessToken', accessToken),
      AsyncStorage.setItem('refreshToken', refreshToken),
    ]);

    set({ accessToken, refreshToken, user, isLoading: false });

    return { data: user, message: response.message, success: response.success };
  },
}));

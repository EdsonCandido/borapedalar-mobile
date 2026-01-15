import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

interface User {
  cod: number;
  name: string;
  login: string;
  password?: string;
}
interface AuthStore {
  user: null | User;
  accessToken: null | string;
  refreshToken: null | string;
  isLoading: boolean;
  setUser: (user: User) => void;
  register: (newUser: Omit<User, 'cod'>) => Promise<{ success: boolean; err: string | null }>;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
  login: (login: string, password: string) => Promise<{ success: boolean; err: string | null }>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isLoading: false,
  setUser: (user: User) => set({ user }),
  register: async (newUser: Omit<User, 'cod'>) => {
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
      err: null,
    };
    if (!response.success) {
      set({ isLoading: false });
      return { success: false, err: response.err };
    }

    const { accessToken, refreshToken, user } = response.data;

    await Promise.all([
      AsyncStorage.setItem('user', JSON.stringify(user)),
      AsyncStorage.setItem('accessToken', accessToken),
      AsyncStorage.setItem('refreshToken', refreshToken),
    ]);

    set({ accessToken, refreshToken, user, isLoading: false });

    return { success: response.success, err: response.err };
  },
  checkAuth: async () => {
    const userJson = await AsyncStorage.getItem('user');
    const accessToken = await AsyncStorage.getItem('accessToken');
    const refreshToken = await AsyncStorage.getItem('refreshToken');

    const user = userJson ? JSON.parse(userJson) : null;

    set({ user, accessToken, refreshToken });
  },
  logout: async () => {
    // await AsyncStorage.removeItem('user');
    // await AsyncStorage.removeItem('accessToken');
    // await AsyncStorage.removeItem('refreshToken');
    await AsyncStorage.getAllKeys().then((keys) => AsyncStorage.multiRemove(keys));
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
      data: {
        accessToken: 'accessToken',
        refreshToken: 'refreshToken',
        user: { name: 'Edson', cod: 1, login: 'edson@gmail.com' },
      },
      err: null,
    };

    if (!response.success) {
      set({ isLoading: false });
      return { success: false, err: response.err };
    }

    const { accessToken, refreshToken, user } = response.data;

    await Promise.all([
      AsyncStorage.setItem('user', JSON.stringify(user)),
      AsyncStorage.setItem('accessToken', accessToken),
      AsyncStorage.setItem('refreshToken', refreshToken),
    ]);

    set({ accessToken, refreshToken, user, isLoading: false });

    return { success: response.success, err: response.err };
  },
}));

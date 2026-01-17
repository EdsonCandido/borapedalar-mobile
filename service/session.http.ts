import { tHttp } from '@/types/tHttp';
import { tUser } from '@/types/tUser';
import http from './http';

const BASE_ROUTER = '/sessions';

const getLogin = async (login: string, password: string): Promise<tHttp<tUser>> => {
  const result = await http
    .post(`${BASE_ROUTER}/login`, { password, login })
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));
  return result;
};

const getMe = async (): Promise<tHttp<tUser>> => {
  const result = await http
    .get(`${BASE_ROUTER}/me`)
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));
  return result;
};

const getRegister = async (newUser: Omit<tUser, 'cod' | 'profileImage'>): Promise<tHttp<tUser>> => {
  const result = await http
    .post(`${BASE_ROUTER}/register`, newUser)
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));
  return result;
};

const setLogout = async (): Promise<tHttp<null>> => {
  const result = await http
    .delete(`${BASE_ROUTER}/logout`)
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));
  return result;
};

export { getLogin, getMe, getRegister, setLogout };

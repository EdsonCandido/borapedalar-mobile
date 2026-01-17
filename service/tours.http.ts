import { tHttp, tPagination } from '@/types/tGenerics';
import { tTours } from '@/types/tTours';
import http from './http';

const BASE_ROUTER = '/banners';

const getTours = async (pageNumber = 1, limit = 6): Promise<tHttp<tPagination<tTours>>> => {
  const request = await http
    .get(BASE_ROUTER, {
      params: {
        page: pageNumber,
        limit,
      },
    })
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));

  return request;
};

const getMyTours = async (): Promise<tHttp<tTours[]>> => {
  const request = await http
    .get(`${BASE_ROUTER}/me`)
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));

  return request;
};

const getTour = async (cod: number): Promise<tHttp<tTours>> => {
  const request = await http
    .get(BASE_ROUTER, {
      params: {
        cod,
      },
    })
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));

  return request;
};

const storeTour = async (tour: tTours): Promise<tHttp<tTours[]>> => {
  const request = await http
    .post(BASE_ROUTER, tour)
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));

  return request;
};

const removeTour = async (cod: number): Promise<tHttp<null>> => {
  const request = await http
    .delete(`${BASE_ROUTER}/${cod}`)
    .then((e) => ({ message: null, data: e.data, success: true }))
    .catch((e) => ({ message: e.response?.data || e.message, data: null, success: false }));

  return request;
};

export { getMyTours, getTour, getTours, removeTour, storeTour };

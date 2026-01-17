import { tUser } from './tUser';

export type tTours = {
  cod: number;
  title: string;
  description: string;
  difficulty: number;
  date: string;
  image: string;
  createdAt?: string;
  user: tUser;
};

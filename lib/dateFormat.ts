import { format } from 'date-fns';
export const dateFormat = (value: string | Date, formatString = 'dd/MM/yyyy HH:mm:ss') => {
  return format(new Date(value), formatString);
};

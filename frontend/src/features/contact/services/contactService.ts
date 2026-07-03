import { post } from '../../../services/api';
import type { ContactFormData } from '../../../types';

export const contactService = {
  submit: (data: ContactFormData) =>
    post<{ message: string }>('/contact', data),
};
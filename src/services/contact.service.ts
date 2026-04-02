import api from './api';

export interface Contact {
  id: string;
  category: string;
  sub_category?: string;
  display_name: string;
  legal_name?: string;
  tin?: string;
  phone_primary?: string;
  phone_secondary?: string;
  email?: string;
  website?: string;
  address_street?: string;
  address_city: string;
  verification_status: 'VERIFIED' | 'PENDING' | 'CLOSED';
  created_at: string;
}

export const contactService = {
  getAll: async (filters?: { category?: string; search?: string; status?: string }) => {
    const { data } = await api.get('/contacts', { params: filters });
    return data.data as Contact[];
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/contacts/${id}`);
    return data.data as Contact;
  },

  create: async (payload: Omit<Contact, 'id' | 'created_at'>) => {
    const { data } = await api.post('/contacts', payload);
    return data.data as Contact;
  },

  update: async (id: string, payload: Partial<Contact>) => {
    const { data } = await api.put(`/contacts/${id}`, payload);
    return data.data as Contact;
  },

  delete: async (id: string) => {
    await api.delete(`/contacts/${id}`);
  },
};
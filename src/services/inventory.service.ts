import api from './api';

export interface Product {
  id: string;
  name: string;
  category: string;
  selling_price?: number;
  available_volume: number;
  initial_stock: number;
  threshold: number;
  advance_notice_days: number;
  default_supplier?: string;
  cump: number;
  is_active: boolean;
  stock_status: 'optimal' | 'warning' | 'critical';
  created_at: string;
}

export const inventoryService = {
  getAll: async (filters?: { search?: string; category?: string; status?: string }) => {
    const { data } = await api.get('/inventory', { params: filters });
    return data.data as Product[];
  },

  create: async (payload: Omit<Product, 'id' | 'cump' | 'is_active' | 'stock_status' | 'created_at'>) => {
    const { data } = await api.post('/inventory', payload);
    return data.data as Product;
  },

  update: async (id: string, payload: Partial<Product>) => {
    const { data } = await api.put(`/inventory/${id}`, payload);
    return data.data as Product;
  },

  delete: async (id: string) => {
    await api.delete(`/inventory/${id}`);
  },

  adjustStock: async (id: string, payload: {
    reason: 'breakage' | 'expiry' | 'theft' | 'correction' | 'initial' | 'purchase';
    quantity_delta: number;
    unit_cost?: number;
    notes?: string;
  }) => {
    const { data } = await api.post(`/inventory/${id}/adjust`, payload);
    return data.data as Product;
  },
};
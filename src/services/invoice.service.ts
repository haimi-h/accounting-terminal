import api from './api';

export interface InvoiceLine {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  tax_rate: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  issue_date: string;
  due_date?: string;
  client_name: string;
  client_tin?: string;
  client_address?: string;
  currency: string;
  tax_rate: number;
  discount_global: number;
  subtotal: number;
  tax_amount: number;
  total: number;
  payment_terms?: string;
  notes?: string;
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  invoice_lines: InvoiceLine[];
  created_at: string;
}

export const invoiceService = {
  getAll: async (filters?: { status?: string; search?: string }) => {
    const { data } = await api.get('/invoices', { params: filters });
    return data.data as Invoice[];
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/invoices/${id}`);
    return data.data as Invoice;
  },

  create: async (payload: {
    issue_date: string;
    due_date?: string;
    client_name: string;
    client_tin?: string;
    client_address?: string;
    client_id?: string;
    tax_rate?: number;
    discount_global?: number;
    payment_terms?: string;
    notes?: string;
    lines: { description: string; quantity: number; unit_price: number; tax_rate?: number }[];
  }) => {
    const { data } = await api.post('/invoices', payload);
    return data.data as Invoice;
  },

  updateStatus: async (id: string, status: Invoice['status']) => {
    const { data } = await api.patch(`/invoices/${id}/status`, { status });
    return data.data as Invoice;
  },

  delete: async (id: string) => {
    await api.delete(`/invoices/${id}`);
  },
};
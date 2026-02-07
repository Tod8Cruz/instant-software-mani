export interface Order {
  id: number;
  order_id: string;
  side: string;
  r2_key: string;
  created_at: string;
  status: 'pending' | 'completed';
  platform?: string;
  user_name?: string;
  order_number?: string;
  product_name?: string;
  updated_at?: string;
  user_id?: number;
}

export interface User {
  id: number;
  email: string;
  name: string | null;
  image: string | null;
  created_at: string;
}

export interface OrderFormData {
  userName: string;
  platform: string;
  orderId: string;
  productName: string;
}

export type OrderStatus = 'pending' | 'completed';
export type Platform = '자사몰' | '에이블리' | '아이디어스' | '네이버';

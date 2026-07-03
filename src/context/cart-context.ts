import { createContext } from 'react';
import type { CheckoutResponse, Order } from '../types';

export interface CartContextValue {
  cart: Order | null;
  loading: boolean;
  itemCount: number;

  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;

  beginCheckout: () => Promise<CheckoutResponse>;

  cancelCart: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);

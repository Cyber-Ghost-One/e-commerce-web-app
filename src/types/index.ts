export interface Product {
  id: number;
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  category: string;
  brand: string;
  images: string[];
  colors: string[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  popularity: number;
  isFeatured: boolean;
  isNew: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: number;
  slug: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  stock: number;
}

export interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface PaymentInfo {
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvc: string;
}

export interface OrderItemSnapshot {
  productId: number;
  slug: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
}

export interface OrderDetails {
  id: number;
  orderNumber: string;
  email: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  discountCode: string | null;
  total: number;
  paymentBrand: string;
  paymentLast4: string;
  status: string;
  createdAt: string;
}

export type SortOption = "newest" | "price-asc" | "price-desc" | "popularity";

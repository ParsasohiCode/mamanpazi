import type { LocaleString, Product } from "@/types";

export type OrderStatus = "pending" | "processing" | "shipped" | "fulfilled" | "cancelled";

export type AdminOrderItem = {
  productId: string;
  name: LocaleString;
  qty: number;
  price: number;
};

export type AdminOrder = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customerId: string;
  customerName: LocaleString;
  email: string;
  city: string;
  province: string;
  total: number;
  items: AdminOrderItem[];
};

export type AdminCustomer = {
  id: string;
  name: LocaleString;
  email: string;
  city: string;
  province: string;
  orders: number;
  spent: number;
  joinedAt: string;
};

export type AdminMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type AdminUserRole = "admin" | "editor" | "viewer";

export type AdminUser = {
  id: string;
  name: LocaleString;
  email: string;
  role: AdminUserRole;
  active: boolean;
};

export type AdminComment = {
  id: string;
  productId: string;
  productName: LocaleString;
  author: string;
  body: LocaleString;
  rating: number;
  approved: boolean;
  createdAt: string;
};

export type AdminCategory = {
  /** Stable id used on products (e.g. "dishes", "fresh-herbs"). */
  id: string;
  name: string;
  /** Category photo — path or data URL. */
  image: string;
};

export type AdminProduct = Product;

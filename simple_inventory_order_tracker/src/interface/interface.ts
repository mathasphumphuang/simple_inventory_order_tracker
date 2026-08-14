export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock_quantity: number;
  low_stock_threshold: number;
}

export interface Order {
  id: string;
  customer_name: string;
  total_amount: number;
  status: string;
}

export interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  customer_grade: string;
}
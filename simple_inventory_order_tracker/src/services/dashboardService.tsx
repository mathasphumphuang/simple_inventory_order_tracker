import { supabase } from '@/utils/supabase';
import { Product, Order } from '@/interface/interface';

export async function getDashboardSummary() {
  // ใช้ Promise.all ดึง 2 ตารางพร้อมกันเพื่อให้เว็บโหลดเร็วขึ้น
  const [productsRes, ordersRes] = await Promise.all([
    supabase.from('products').select('*'),
    supabase.from('orders').select('*')
  ]);

  const products = (productsRes.data as Product[]) || [];
  const orders = (ordersRes.data as Order[]) || [];

  return { products, orders };
}
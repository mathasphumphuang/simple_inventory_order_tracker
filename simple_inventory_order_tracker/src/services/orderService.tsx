import { supabase } from '@/utils/supabase';
import { Order } from '@/interface/interface';

export async function getOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error('Failed to fetch orders');
  return (data as Order[]) || [];
}

export async function updateOrderStatus(orderId: string, newStatus: string) {
  const { error } = await supabase
    .from('orders')
    .update({ status: newStatus })
    .eq('id', orderId);

  if (error) throw new Error('Failed to update order status');
}
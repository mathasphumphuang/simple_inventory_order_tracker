import { supabase } from '@/utils/supabase';
import { Customer } from '@/interface/interface';

export async function getCustomers() {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error('Failed to fetch customers');
  return (data as Customer[]) || [];
}
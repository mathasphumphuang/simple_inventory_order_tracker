import { createClient } from '@supabase/supabase-js';

// ดึงค่า URL และ Key จากไฟล์ .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// สร้างและส่งออกตัวเชื่อมต่อ Database
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
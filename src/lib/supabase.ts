import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  console.error('VITE_SUPABASE_URL:', supabaseUrl);
  console.error('VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? 'Present' : 'Missing');
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '', {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  global: {
    headers: {
      'X-Client-Info': 'greenify-platform'
    }
  },
  db: {
    schema: 'public'
  }
});

// Test connection with better error handling
let connectionTested = false;

const testConnection = async () => {
  if (connectionTested) return;
  
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.warn('Supabase connection warning:', error.message);
    } else {
      console.log('Supabase connected successfully');
    }
    connectionTested = true;
  } catch (err) {
    console.warn('Supabase initialization warning:', err);
    connectionTested = true;
  }
};

// Test connection on module load
testConnection();

// Database types
export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  carbon_goal: number;
  total_points: number;
  created_at: string;
  updated_at: string;
}

export interface CarbonActivity {
  id: string;
  user_id: string;
  activity_type: 'transport' | 'energy' | 'consumption' | 'travel';
  description: string;
  carbon_amount: number;
  date: string;
  created_at: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration_days: number;
  reward_points: number;
  start_date: string;
  end_date: string;
  participants_count: number;
  created_at: string;
}

export interface UserChallenge {
  id: string;
  user_id: string;
  challenge_id: string;
  progress: number;
  status: 'active' | 'completed' | 'failed';
  joined_at: string;
  completed_at?: string;
}

export interface CarbonOffset {
  id: string;
  user_id: string;
  project_name: string;
  project_type: string;
  amount_tons: number;
  price_per_ton: number;
  total_cost: number;
  blockchain_hash: string;
  status: 'pending' | 'verified' | 'completed';
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  original_price: number;
  category: string;
  sustainability_score: number;
  carbon_offset: string;
  image_url: string;
  features: string[];
  in_stock: boolean;
  group_buy_discount: number;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  created_at: string;
}

export interface AIRecommendation {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  impact_estimate: string;
  difficulty: 'easy' | 'medium' | 'hard';
  confidence_score: number;
  implemented: boolean;
  created_at: string;
}
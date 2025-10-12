import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export const useCarbonActivities = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchActivities = async () => {
      const { data, error } = await supabase
        .from('carbon_activities')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error) {
        setActivities(data || []);
      }
      setLoading(false);
    };

    fetchActivities();

    // Subscribe to real-time updates
    const subscription = supabase
      .channel('carbon_activities')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'carbon_activities', filter: `user_id=eq.${user.id}` },
        () => fetchActivities()
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [user]);

  const addActivity = async (activity: any) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('carbon_activities')
      .insert([{ ...activity, user_id: user.id }])
      .select()
      .single();

    return { data, error };
  };

  return { activities, loading, addActivity };
};

export const useUserChallenges = () => {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [userChallenges, setUserChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      // Fetch all challenges
      const { data: challengesData } = await supabase
        .from('challenges')
        .select('*')
        .order('created_at', { ascending: false });

      // Fetch user's challenge participation
      const { data: userChallengesData } = await supabase
        .from('user_challenges')
        .select('*, challenges(*)')
        .eq('user_id', user.id);

      setChallenges(challengesData || []);
      setUserChallenges(userChallengesData || []);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  const joinChallenge = async (challengeId: string) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('user_challenges')
      .insert([{
        user_id: user.id,
        challenge_id: challengeId,
        progress: 0,
        status: 'active'
      }])
      .select()
      .single();

    return { data, error };
  };

  const updateProgress = async (userChallengeId: string, progress: number) => {
    const { data, error } = await supabase
      .from('user_challenges')
      .update({ 
        progress,
        status: progress >= 100 ? 'completed' : 'active',
        completed_at: progress >= 100 ? new Date().toISOString() : null
      })
      .eq('id', userChallengeId)
      .select()
      .single();

    return { data, error };
  };

  return { challenges, userChallenges, loading, joinChallenge, updateProgress };
};

export const useCarbonOffsets = () => {
  const { user } = useAuth();
  const [offsets, setOffsets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchOffsets = async () => {
      const { data, error } = await supabase
        .from('carbon_offsets')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error) {
        setOffsets(data || []);
      }
      setLoading(false);
    };

    fetchOffsets();
  }, [user]);

  const purchaseOffset = async (offsetData: any) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('carbon_offsets')
      .insert([{ 
        ...offsetData, 
        user_id: user.id,
        blockchain_hash: `0x${Math.random().toString(16).substr(2, 40)}`,
        status: 'pending'
      }])
      .select()
      .single();

    return { data, error };
  };

  return { offsets, loading, purchaseOffset };
};

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('in_stock', true)
        .order('sustainability_score', { ascending: false });

      if (!error) {
        setProducts(data || []);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return { products, loading };
};

export const useOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*, products(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error) {
        setOrders(data || []);
      }
      setLoading(false);
    };

    fetchOrders();
  }, [user]);

  const createOrder = async (productId: string, quantity: number, totalAmount: number) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('orders')
      .insert([{
        user_id: user.id,
        product_id: productId,
        quantity,
        total_amount: totalAmount,
        status: 'pending'
      }])
      .select()
      .single();

    return { data, error };
  };

  return { orders, loading, createOrder };
};

export const useAIRecommendations = () => {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchRecommendations = async () => {
      const { data, error } = await supabase
        .from('ai_recommendations')
        .select('*')
        .eq('user_id', user.id)
        .order('confidence_score', { ascending: false });

      if (!error) {
        setRecommendations(data || []);
      }
      setLoading(false);
    };

    fetchRecommendations();
  }, [user]);

  const markImplemented = async (recommendationId: string) => {
    const { data, error } = await supabase
      .from('ai_recommendations')
      .update({ implemented: true })
      .eq('id', recommendationId)
      .select()
      .single();

    if (!error) {
      setRecommendations(prev => 
        prev.map(rec => rec.id === recommendationId ? { ...rec, implemented: true } : rec)
      );
    }

    return { data, error };
  };

  return { recommendations, loading, markImplemented };
};
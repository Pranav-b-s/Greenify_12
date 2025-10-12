import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, UserProfile } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
  signUp: (email: string, password: string, fullName: string) => Promise<any>;
  signIn: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    let mounted = true;
    let retryTimeout: NodeJS.Timeout;

    const initializeAuth = async (retryCount = 0) => {
      if (!mounted) return;

      try {
        // Check if Supabase is properly configured
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

        // If Supabase is not configured, just skip auth initialization
        if (!supabaseUrl || !supabaseAnonKey || 
            supabaseUrl === 'your-supabase-url' || 
            supabaseAnonKey === 'your-supabase-anon-key') {
          console.log('Supabase not configured, running without authentication');
          if (mounted) {
            setError(null);
            setLoading(false);
            setInitialized(true);
          }
          return;
        }

        // Add a small delay to prevent rapid successive calls
        if (retryCount > 0) {
          await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
        }

        // Get initial session with timeout
        const sessionPromise = supabase.auth.getSession();
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Session request timeout')), 10000)
        );

        const { data: { session }, error: sessionError } = await Promise.race([
          sessionPromise,
          timeoutPromise
        ]) as any;
        
        if (sessionError) {
          console.warn('Session error:', sessionError.message);
          if (retryCount < 2 && mounted) {
            console.log(`Retrying session fetch (attempt ${retryCount + 1})`);
            retryTimeout = setTimeout(() => initializeAuth(retryCount + 1), 2000);
            return;
          }
        }

        if (mounted) {
          setSession(session);
          setUser(session?.user ?? null);
          
          if (session?.user) {
            // Fetch profile with error handling
            try {
              await fetchProfile(session.user.id);
            } catch (profileError) {
              console.warn('Profile fetch failed during initialization:', profileError);
              // Continue without profile - don't block initialization
            }
          }
          
          setError(null);
          setLoading(false);
          setInitialized(true);
        }
      } catch (err: any) {
        console.warn('Auth initialization error:', err.message);
        if (mounted) {
          if (retryCount < 2) {
            console.log(`Retrying auth initialization (attempt ${retryCount + 1})`);
            retryTimeout = setTimeout(() => initializeAuth(retryCount + 1), 3000);
          } else {
            // After retries, continue without auth rather than blocking the app
            setError(null);
            setLoading(false);
            setInitialized(true);
          }
        }
      }
    };

    initializeAuth();

    // Listen for auth changes only if Supabase is configured
    let subscription: any = null;
    
    const setupAuthListener = () => {
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
        
        if (supabaseUrl && supabaseAnonKey && 
            supabaseUrl !== 'your-supabase-url' && 
            supabaseAnonKey !== 'your-supabase-anon-key') {
          
          const { data: { subscription: authSubscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
              console.log('Auth state changed:', event, session?.user?.email);
              
              if (mounted) {
                setSession(session);
                setUser(session?.user ?? null);
                setError(null);
                
                if (session?.user) {
                  try {
                    await fetchProfile(session.user.id);
                  } catch (profileError) {
                    console.warn('Profile fetch failed during auth change:', profileError);
                  }
                } else {
                  setProfile(null);
                }
              }
            }
          );
          
          subscription = authSubscription;
        }
      } catch (err) {
        console.warn('Auth listener setup error:', err);
      }
    };

    // Setup listener after a short delay to ensure initialization is complete
    const listenerTimeout = setTimeout(setupAuthListener, 1000);

    return () => {
      mounted = false;
      if (retryTimeout) {
        clearTimeout(retryTimeout);
      }
      if (listenerTimeout) {
        clearTimeout(listenerTimeout);
      }
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      console.log('Fetching profile for user:', userId);
      
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (!data && !error) {
        // Profile doesn't exist, create one
        console.log('Creating new profile for user:', userId);
        
        const newProfile = {
          id: userId,
          email: user?.email || '',
          full_name: '',
          carbon_goal: 5.0,
          total_points: 0
        };

        const { data: createdProfile, error: createError } = await supabase
          .from('profiles')
          .insert([newProfile])
          .select()
          .maybeSingle();

        if (createError) {
          console.error('Error creating profile:', createError);
          throw createError;
        } else {
          console.log('Profile created successfully:', createdProfile);
          setProfile(createdProfile);
        }
      } else if (error) {
        console.error('Error fetching profile:', error);
        throw error;
      } else {
        console.log('Profile fetched successfully:', data);
        setProfile(data);
      }
    } catch (error) {
      console.error('Profile fetch error:', error);
      throw error;
    }
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      setError(null);
      setLoading(true);
      console.log('Attempting to sign up user:', email);

      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        }
      });

      if (signUpError) {
        console.error('Sign up error:', signUpError);
        throw signUpError;
      }

      console.log('Sign up successful:', data);
      return { data, error: null };
    } catch (error: any) {
      console.error('Sign up failed:', error);
      setError(error.message);
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      console.log('Attempting to sign in user:', email);

      const result = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      });

      if (result.error) {
        console.error('Sign in error:', result.error);
        throw result.error;
      }

      console.log('Sign in successful:', result.data);
      return result;
    } catch (error: any) {
      console.error('Sign in failed:', error);
      setError(error.message);
      return { data: null, error };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);
      console.log('Signing out user');
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Sign out error:', error);
        throw error;
      }
      console.log('Sign out successful');
    } catch (error: any) {
      console.error('Sign out failed:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id);

      if (error) {
        console.error('Profile update error:', error);
        throw error;
      }

      setProfile(prev => prev ? { ...prev, ...updates } : null);
    } catch (error: any) {
      console.error('Update profile failed:', error);
      setError(error.message);
    }
  };

  const value = {
    user,
    profile,
    session,
    loading: loading && !initialized,
    error,
    signUp,
    signIn,
    signOut,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
/*
  # Fix AI Recommendations RLS Policy

  1. Security
    - Add INSERT policy for ai_recommendations table to allow authenticated users to insert their own recommendations
    - This fixes the RLS violation error when the trigger tries to create AI recommendations for new users

  2. Changes
    - Create policy to allow authenticated users (or system functions) to insert AI recommendations
    - The policy allows inserts where the user_id matches the authenticated user's ID
*/

-- Add INSERT policy for ai_recommendations table
CREATE POLICY "Allow authenticated users to insert AI recommendations"
  ON ai_recommendations
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Also allow the system to insert recommendations via triggers/functions
-- by creating a policy that allows service role access
CREATE POLICY "Allow service role to insert AI recommendations"
  ON ai_recommendations
  FOR INSERT
  TO service_role
  WITH CHECK (true);
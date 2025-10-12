/*
  # Seed Sample Data for Greenify Platform

  1. Sample Data
    - Insert sample challenges
    - Insert sample products
    - Insert sample AI recommendations template data

  2. Notes
    - This data will be available to all users
    - Products and challenges are public
    - AI recommendations will be generated per user
*/

-- Insert sample challenges
INSERT INTO challenges (title, description, category, difficulty, duration_days, reward_points, start_date, end_date, participants_count) VALUES
('Zero Waste Week', 'Reduce your waste to zero for 7 consecutive days', 'Lifestyle', 'medium', 7, 500, CURRENT_DATE, CURRENT_DATE + INTERVAL '7 days', 1247),
('Public Transport Champion', 'Use only public transport for your daily commute', 'Transport', 'easy', 14, 300, CURRENT_DATE, CURRENT_DATE + INTERVAL '14 days', 892),
('Plant-Based Meals', 'Eat only plant-based meals for 30 days', 'Food', 'hard', 30, 800, CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', 2156),
('Energy Saver', 'Reduce home energy consumption by 25%', 'Energy', 'medium', 21, 400, CURRENT_DATE - INTERVAL '10 days', CURRENT_DATE + INTERVAL '11 days', 567),
('Bike to Work Month', 'Cycle to work instead of driving', 'Transport', 'medium', 30, 1000, CURRENT_DATE + INTERVAL '7 days', CURRENT_DATE + INTERVAL '37 days', 0),
('Plastic-Free February', 'Eliminate single-use plastics from your life', 'Lifestyle', 'hard', 28, 750, CURRENT_DATE + INTERVAL '30 days', CURRENT_DATE + INTERVAL '58 days', 0);

-- Insert sample products
INSERT INTO products (name, description, price, original_price, category, sustainability_score, carbon_offset, image_url, features, in_stock, group_buy_discount) VALUES
('Solar Power Bank 20000mAh', 'High-capacity solar power bank with fast charging capabilities', 89.99, 129.99, 'energy', 95, '2.3 kg CO₂ saved annually', 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Solar Charging', 'Waterproof', 'Fast Charging'], true, 15),
('Bamboo Fiber Clothing Set', 'Sustainable clothing made from organic bamboo fiber', 79.99, 99.99, 'fashion', 88, '1.8 kg CO₂ saved per item', 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Organic Bamboo', 'Biodegradable', 'Hypoallergenic'], true, 20),
('Smart LED Bulb Kit (4-pack)', 'Energy-efficient smart LED bulbs with app control', 45.99, 65.99, 'home', 92, '15.2 kg CO₂ saved annually', 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Energy Efficient', 'Smart Control', '25-year Lifespan'], true, 25),
('Electric Bike Conversion Kit', 'Convert your regular bike to electric with this easy-to-install kit', 299.99, 399.99, 'transport', 96, '120 kg CO₂ saved annually', 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Easy Installation', '50km Range', 'Regenerative Braking'], false, 30),
('Organic Seed Starter Kit', 'Complete kit for starting your own organic garden', 24.99, 34.99, 'home', 85, '5.4 kg CO₂ absorbed when grown', 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Non-GMO Seeds', 'Biodegradable Pots', 'Growing Guide'], true, 10),
('Reusable Water Bottle with Filter', 'BPA-free water bottle with advanced filtration system', 34.99, 49.99, 'food', 90, '8.7 kg CO₂ saved annually', 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['BPA-Free', 'Advanced Filter', 'Leak-Proof'], true, 18),
('Compost Bin System', 'Complete composting system for home use', 89.99, 119.99, 'home', 93, '12.5 kg CO₂ saved annually', 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Easy Setup', 'Odor Control', 'Fast Composting'], true, 22),
('Solar Garden Lights (8-pack)', 'Decorative solar-powered garden lighting', 59.99, 79.99, 'home', 87, '3.2 kg CO₂ saved annually', 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=400', ARRAY['Solar Powered', 'Weather Resistant', 'Auto On/Off'], true, 15);

-- Function to generate AI recommendations for a user
CREATE OR REPLACE FUNCTION generate_ai_recommendations_for_user(user_uuid uuid)
RETURNS void AS $$
BEGIN
  INSERT INTO ai_recommendations (user_id, title, description, category, impact_estimate, difficulty, confidence_score, implemented) VALUES
  (user_uuid, 'Switch to Electric Vehicle', 'Based on your 45km daily commute, switching to an electric vehicle could reduce your transport emissions by 78%', 'transport', '2.3 tons CO₂/year', 'medium', 92, false),
  (user_uuid, 'Install Smart Thermostat', 'Your energy usage patterns suggest 23% savings with automated temperature control', 'energy', '0.8 tons CO₂/year', 'easy', 89, false),
  (user_uuid, 'Reduce Meat Consumption', 'Switching to plant-based meals 3 days per week based on your current diet', 'consumption', '0.6 tons CO₂/year', 'easy', 85, false),
  (user_uuid, 'Upgrade to LED Lighting', 'Replace remaining 12 incandescent bulbs with LED alternatives', 'energy', '0.3 tons CO₂/year', 'easy', 95, false),
  (user_uuid, 'Use Public Transport', 'Take public transport 2 days per week instead of driving', 'transport', '0.4 tons CO₂/year', 'easy', 78, false),
  (user_uuid, 'Install Solar Panels', 'Your roof receives excellent sunlight for solar panel installation', 'energy', '3.2 tons CO₂/year', 'hard', 88, false);
END;
$$ LANGUAGE plpgsql;

-- Create trigger to generate AI recommendations when a new profile is created
CREATE OR REPLACE FUNCTION trigger_generate_ai_recommendations()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM generate_ai_recommendations_for_user(NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_profile_created
  AFTER INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION trigger_generate_ai_recommendations();
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Company from './models/Company.js';

dotenv.config();

const data = [
  { name: 'Astral Tech', industry: 'Software', location: 'Bengaluru', size: '100-200', website: 'https://astral.example', description: 'AI-driven products' },
  { name: 'Green Energy Co', industry: 'Energy', location: 'Chennai', size: '50-100', website: 'https://green.example', description: 'Renewable energy solutions' },
  { name: 'FinEdge', industry: 'Fintech', location: 'Mumbai', size: '200-500', website: 'https://finedge.example', description: 'Payments and banking infra' },
  { name: 'HealthPlus', industry: 'Healthcare', location: 'Delhi', size: '500-1000', website: 'https://healthplus.example', description: 'Digital healthcare' },
  { name: 'EduNova', industry: 'EdTech', location: 'Pune', size: '50-200', website: 'https://edunova.example', description: 'Learning reimagined with AI tools' },
  { name: 'AgriSmart', industry: 'Agriculture', location: 'Hyderabad', size: '100-300', website: 'https://agrismart.example', description: 'Smart solutions for modern farming' },
  { name: 'Urban Homes', industry: 'Real Estate', location: 'Delhi', size: '500-1000', website: 'https://urbanhomes.example', description: 'Affordable housing for urban India' },
  { name: 'MediCore Labs', industry: 'Healthcare', location: 'Chennai', size: '200-500', website: 'https://medicore.example', description: 'Diagnostics and research solutions' },
  { name: 'NextGen Motors', industry: 'Automotive', location: 'Pune', size: '1000+', website: 'https://nextgenmotors.example', description: 'Electric vehicles and green transport' },
  { name: 'CloudNine IT', industry: 'Software', location: 'Bengaluru', size: '200-500', website: 'https://cloudnine.example', description: 'Cloud infrastructure solutions' },
  { name: 'FoodiesHub', industry: 'FoodTech', location: 'Mumbai', size: '100-300', website: 'https://foodieshub.example', description: 'Food delivery and catering services' },
  { name: 'Zenith Finance', industry: 'Fintech', location: 'Delhi', size: '50-100', website: 'https://zenithfin.example', description: 'Digital lending platform' },
  { name: 'SmartLogix', industry: 'Logistics', location: 'Hyderabad', size: '200-500', website: 'https://smartlogix.example', description: 'AI-driven supply chain optimization' },
  { name: 'Inspire Media', industry: 'Media', location: 'Chennai', size: '50-200', website: 'https://inspiremedia.example', description: 'Digital content and storytelling' },
  { name: 'BlueWave Energy', industry: 'Energy', location: 'Goa', size: '200-500', website: 'https://bluewave.example', description: 'Solar and wind power solutions' },
  { name: 'QuickPay', industry: 'Fintech', location: 'Bengaluru', size: '500-1000', website: 'https://quickpay.example', description: 'Instant payment gateway' },
  { name: 'NeuroTech AI', industry: 'Software', location: 'Pune', size: '50-200', website: 'https://neurotech.example', description: 'AI for healthcare and finance' },
  { name: 'EcoMobility', industry: 'Transport', location: 'Mumbai', size: '100-300', website: 'https://ecomobility.example', description: 'Ride-sharing and green mobility' },
  { name: 'FreshMart', industry: 'Retail', location: 'Delhi', size: '200-500', website: 'https://freshmart.example', description: 'Grocery e-commerce platform' },
  { name: 'SkyReach Aerospace', industry: 'Aerospace', location: 'Hyderabad', size: '500-1000', website: 'https://skyreach.example', description: 'Aerospace engineering and drones' },
  { name: 'WellNest', industry: 'Healthcare', location: 'Kolkata', size: '200-500', website: 'https://wellnest.example', description: 'Wellness and mental health solutions' },
  { name: 'CodeCrafters', industry: 'Software', location: 'Bengaluru', size: '50-200', website: 'https://codecrafters.example', description: 'Custom app and web development' },
  { name: 'Oceanix', industry: 'Logistics', location: 'Chennai', size: '200-500', website: 'https://oceanix.example', description: 'Shipping and port logistics' },
  { name: 'SmartGrid Power', industry: 'Energy', location: 'Delhi', size: '1000+', website: 'https://smartgrid.example', description: 'Power grid automation' },
  { name: 'InstaShop', industry: 'Retail', location: 'Pune', size: '200-500', website: 'https://instashop.example', description: 'One-hour delivery shopping' },
  { name: 'ClearVision', industry: 'Healthcare', location: 'Mumbai', size: '50-200', website: 'https://clearvision.example', description: 'Eye care and surgeries' },
  { name: 'EcoBuild', industry: 'Construction', location: 'Chennai', size: '500-1000', website: 'https://ecobuild.example', description: 'Eco-friendly construction solutions' },
  { name: 'ByteWave', industry: 'Software', location: 'Hyderabad', size: '200-500', website: 'https://bytewave.example', description: 'Enterprise SaaS solutions' },
  { name: 'Farm2Home', industry: 'Agriculture', location: 'Kochi', size: '50-200', website: 'https://farm2home.example', description: 'Organic produce delivery' },
  { name: 'NeoBank Pro', industry: 'Fintech', location: 'Bengaluru', size: '200-500', website: 'https://neobankpro.example', description: 'Modern digital banking services' },
  { name: 'HealthTrack', industry: 'Healthcare', location: 'Delhi', size: '200-500', website: 'https://healthtrack.example', description: 'Remote patient monitoring' },
  { name: 'AutoBotics', industry: 'Automotive', location: 'Pune', size: '500-1000', website: 'https://autobotics.example', description: 'Autonomous vehicle solutions' },
  { name: 'LuxeLiving', industry: 'Real Estate', location: 'Mumbai', size: '100-300', website: 'https://luxeliving.example', description: 'Premium apartments & villas' },
  { name: 'SkillBridge', industry: 'EdTech', location: 'Delhi', size: '200-500', website: 'https://skillbridge.example', description: 'Upskilling and job placement' },
  { name: 'FoodSavvy', industry: 'FoodTech', location: 'Hyderabad', size: '100-300', website: 'https://foodsavvy.example', description: 'AI-based meal recommendations' },
  { name: 'CleanTech Innovators', industry: 'Energy', location: 'Bengaluru', size: '200-500', website: 'https://cleantech.example', description: 'Sustainable technology solutions' },
  { name: 'RapidX Courier', industry: 'Logistics', location: 'Chennai', size: '50-200', website: 'https://rapidx.example', description: 'Last-mile delivery service' },
  { name: 'Zen Studios', industry: 'Media', location: 'Mumbai', size: '50-100', website: 'https://zenstudios.example', description: 'Film and digital production' },
  { name: 'GlobeTel', industry: 'Telecom', location: 'Delhi', size: '1000+', website: 'https://globetel.example', description: 'Telecom and internet services' },
  { name: 'TruMed Pharma', industry: 'Healthcare', location: 'Hyderabad', size: '500-1000', website: 'https://trumed.example', description: 'Pharmaceutical manufacturing' }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Company.deleteMany({});
    await Company.insertMany(data);
    console.log('Seeded 40 companies');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();

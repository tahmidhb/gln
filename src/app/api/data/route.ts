import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { products } from '@/lib/products-data';

const dataFilePath = path.join(process.cwd(), 'src/lib/dynamic-data.json');

// In-memory fallback database cache for serverless environments (like Vercel) where the disk is read-only
let memoryDb: any = null;

// Default initial data if file doesn't exist
const getInitialData = () => {
  const productsWithDiscounts = products.map(p => ({
    ...p,
    discountPercent: 0 // default 0% discount
  }));

  const banners = [
    {
      img: '/images/generated/banner1_gln.png',
      label: 'Glow Like Nothing Signature',
      title: 'Botanical clarity.\nClinical results.',
      desc: "Bangladesh's premium source for 100% authentic K-Beauty and clinical skincare. Certified formulas. Delivered directly to your door.",
      cta: 'Shop Catalogue',
      href: '#catalogue'
    },
    {
      img: '/images/generated/banner2_gln.png',
      label: 'Seasonal Promotion',
      title: 'Eid Skincare Special:\nSave up to 15%',
      desc: 'Get your skin festival-ready with our curated selection of premium cleansers and hydrating essence sets. Authenticity guaranteed.',
      cta: 'Explore Cleansers',
      href: '#catalogue'
    },
    {
      img: '/images/generated/banner3_gln.png',
      label: 'Weather-Focused Suggestions',
      title: 'Humid Weather Essentials',
      desc: 'Ultra-lightweight essences, water sunscreens, and gel cleansers engineered for the tropical moisture of Bangladesh.',
      cta: 'View Lightweight Care',
      href: '#catalogue'
    },
    {
      img: '/images/generated/banner4_gln.png',
      label: 'High-Strength Formulations',
      title: 'Active ingredients.\nZero compromises.',
      desc: 'Address acne, pigmentation, and barrier damage with clinically proven concentrations of Niacinamide, BHA, and Snail Mucin.',
      cta: 'Browse Actives',
      href: '#catalogue'
    },
    {
      img: '/images/generated/banner5_gln.png',
      label: 'Tropical Sun Protection',
      title: 'No White Cast.\nInvisible Shield.',
      desc: 'World-renowned Japanese and Korean sunscreens that feel like water on the skin. Shield against UV aging today.',
      cta: 'Shop Sunscreens',
      href: '#catalogue'
    }
  ];

  const promos = [
    { code: 'GLOW15', discountPercent: 15, isActive: true, description: '15% off on all products' },
    { code: 'EID10', discountPercent: 10, isActive: true, description: 'Special Eid 10% off' }
  ];

  return {
    products: productsWithDiscounts,
    banners,
    promos,
    skinAnalyses: []
  };
};

export async function GET() {
  try {
    // 1. If we have memory cache, return it
    if (memoryDb) {
      return NextResponse.json(memoryDb);
    }

    // 2. Try to read from dynamic-data.json
    if (fs.existsSync(dataFilePath)) {
      try {
        const data = fs.readFileSync(dataFilePath, 'utf8');
        memoryDb = JSON.parse(data);
        return NextResponse.json(memoryDb);
      } catch (readError) {
        console.error('Failed to read database file, generating initial data:', readError);
      }
    }

    // 3. Fallback to initial data if file doesn't exist or read fails
    const initialData = getInitialData();
    memoryDb = initialData;

    // Try to write it locally if possible (will work in dev, fail silently on Vercel)
    try {
      fs.writeFileSync(dataFilePath, JSON.stringify(initialData, null, 2), 'utf8');
    } catch (writeError) {
      console.warn('Failed to write initial database to disk (expected on Vercel):', writeError);
    }

    return NextResponse.json(initialData);
  } catch (error) {
    console.error('Error reading dynamic data:', error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const updatedData = await request.json();
    
    // Save to memory cache immediately
    memoryDb = updatedData;

    // Try to write to local file system
    try {
      fs.writeFileSync(dataFilePath, JSON.stringify(updatedData, null, 2), 'utf8');
    } catch (writeError) {
      console.warn('Failed to persist dynamic database to disk (expected on Vercel):', writeError);
    }

    return NextResponse.json({ success: true, data: updatedData });
  } catch (error) {
    console.error('Error saving dynamic data:', error);
    return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
  }
}

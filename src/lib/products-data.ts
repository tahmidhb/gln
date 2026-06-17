export interface ProductImage {
  src: string;
  alt: string;
  type: 'hero' | 'packaging' | 'texture' | 'model';
}

export interface StepGuide {
  step: number;
  title: string;
  desc: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  location: string;
  date: string;
  skinType: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandCountry: string;
  category: 'cleanser' | 'serum' | 'essence' | 'toner' | 'sunscreen' | 'lip';
  origin: string;
  volume: string;
  price: number;
  costPrice: number;
  stock: number;
  badge: string;
  description: string;
  longDescription: string;
  active: string;
  ingredients: { name: string; benefit: string; icon: string; detail: string }[];
  tags: string[];
  skinTypes: string[];
  howToUse: string;
  images: ProductImage[];
  relatedProducts: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  discountPercent?: number;
  
  // UX additions
  rating: number;
  reviewCount: number;
  orderCount: number;
  benefits: string[];
  sideEffects?: string;
  patchTest: string;
  youtubeId: string;
  steps: StepGuide[];
  reviews: Review[];
}

export const products: Product[] = [
  {
    id: 'PROD-001',
    slug: 'cosrx-salicylic-acid-cleanser',
    name: 'Salicylic Acid Daily Gentle Cleanser',
    brand: 'COSRX',
    brandCountry: '🇰🇷 Korea',
    category: 'cleanser',
    origin: 'South Korea',
    volume: '150ml',
    price: 1290,
    costPrice: 820,
    stock: 15,
    badge: '96% Natural',
    isBestSeller: true,
    description: 'BHA-powered cleanser that dissolves pore congestion, controls sebum, and gently exfoliates.',
    longDescription: 'A dermatologist-tested daily cleanser infused with 0.5% Salicylic Acid — the gold-standard BHA for acne-prone and congested skin. The micro-foam formula dissolves excess oil and blackhead-causing debris deep within pores without stripping the skin\'s natural moisture barrier. Suitable for daily use, morning and night.',
    active: '0.5% Salicylic Acid',
    rating: 4.8,
    reviewCount: 248,
    orderCount: 842,
    benefits: [
      'Deeply cleanses clogged pores and removes excess sebum',
      'Exfoliates dead skin cells gently to prevent new breakouts',
      'Soothing botanical extracts reduce skin redness and inflammation',
      'Non-stripping formulation preserves essential moisture barrier'
    ],
    sideEffects: 'Mild dryness or peeling may occur if your skin is not adjusted to BHAs. Discontinue use if persistent irritation develops.',
    patchTest: 'Hello! Let\'s make sure this active cleanser is safe for your skin type. Apply a pea-sized amount behind your ear lobe. Leave it on for 6 to 10 hours and watch out for any itching, redness, or dry flaking. If your skin feels comfortable, congratulations! It\'s a perfect match for your skincare routine.',
    youtubeId: 'F13o53l25vY',
    steps: [
      { step: 1, title: 'Work into Lather', desc: 'Dispense a coin-sized amount onto wet palms. Work into a rich micro-foam lather.', image: '/images/model_step_cleansing.png' },
      { step: 2, title: 'Gentle Massage', desc: 'Apply foam to wet face. Massage in gentle circular motions, focusing on congested zones like your nose and forehead.', image: '/images/model_step_cleansing.png' },
      { step: 3, title: 'Rinse Clean', desc: 'Wash thoroughly with lukewarm water. Pat dry with a soft towel and follow immediately with toner.', image: '/images/model_step_cleansing.png' }
    ],
    ingredients: [
      { name: 'Salicylic Acid 0.5%', benefit: 'Dissolves pore-clogging sebum & dead skin', icon: 'beaker', detail: 'A fat-soluble BHA that penetrates deep inside pores to dissolve cellular debris and calm acne bacteria.' },
      { name: 'Panthenol (B5)', benefit: 'Soothes & repairs skin barrier', icon: 'sprout', detail: 'A powerful humectant that attracts moisture while actively accelerating barrier repair and reducing inflammation.' },
      { name: 'Allantoin', benefit: 'Calms irritation & redness', icon: 'shield', detail: 'A natural skin-soothing agent that promotes cell regeneration and hydrates dry, sensitive skin patches.' },
    ],
    tags: ['Acne-Prone', 'BHA', 'Pore Care'],
    skinTypes: ['Oily', 'Combination', 'Acne-Prone'],
    howToUse: 'Wet face. Apply a small amount and work into a lather. Massage gently for 30 seconds. Rinse thoroughly. Use morning and/or evening.',
    images: [
      { src: '/images/generated/prod_cosrx_cleanser_hero.png', alt: 'COSRX Salicylic Acid Cleanser with botanicals', type: 'hero' },
      { src: '/images/COSRXCosrxSalicylicAcidDailyGentleCleanser1.webp', alt: 'COSRX Salicylic Acid Cleanser packaging', type: 'packaging' },
      { src: '/images/salicylic_pore_before_after.png', alt: 'Pore cleaning before and after results', type: 'texture' },
      { src: '/images/generated/model_cleanser_southasian.png', alt: 'Model applying COSRX cleanser', type: 'model' },
    ],
    relatedProducts: ['cosrx-low-ph-cleanser', 'cosrx-snail-96-mucin-essence', 'the-ordinary-niacinamide'],
    reviews: [
      { id: 'R-101', name: 'Nusrat Jahan', rating: 5, location: 'Uttara, Dhaka', date: 'May 12, 2026', skinType: 'Oily Skin', comment: 'আমার একনে অনেক কমে গিয়েছে। এটা ব্যবহারের পর মুখ তেলতেলে হয় না কিন্তু শুষ্কও লাগে না।' },
      { id: 'R-102', name: 'Tanvir Rahman', rating: 4, location: 'Dhanmondi, Dhaka', date: 'May 20, 2026', skinType: 'Acne-Prone Skin', comment: 'Excellent for my blackheads. Pores look cleaner after one week of usage.' },
      { id: 'R-103', name: 'Ishrat Ara', rating: 5, location: 'Gulshan, Dhaka', date: 'May 25, 2026', skinType: 'Combination Skin', comment: 'Very gentle. Doesn\'t dry out my cheeks while controlling oil in the T-zone!' },
      { id: 'R-104', name: 'Sabrina Islam', rating: 5, location: 'Banani, Dhaka', date: 'June 01, 2026', skinType: 'Oily Skin', comment: 'Original product imported directly. Best BHA cleanser I\'ve ever bought.' },
      { id: 'R-105', name: 'Rafsan Ahmed', rating: 5, location: 'Mirpur, Dhaka', date: 'June 03, 2026', skinType: 'Acne-Prone Skin', comment: 'It helped clear out active pimples within 3 days. Recommend to everyone.' },
      { id: 'R-106', name: 'Tasnia Farin', rating: 4, location: 'Sylhet', date: 'June 04, 2026', skinType: 'Combination Skin', comment: 'Smooth micro foam texture. Smells mildly of tea tree, which is very refreshing.' },
      { id: 'R-107', name: 'Sadia Rahman', rating: 5, location: 'Chittagong', date: 'June 05, 2026', skinType: 'Oily Skin', comment: 'The product authentication batch code worked perfectly. 100% genuine.' },
    ]
  },
  {
    id: 'PROD-004',
    slug: 'cosrx-low-ph-cleanser',
    name: 'Low pH Good Morning Gel Cleanser',
    brand: 'COSRX',
    brandCountry: '🇰🇷 Korea',
    category: 'cleanser',
    origin: 'South Korea',
    volume: '150ml',
    price: 1190,
    costPrice: 780,
    stock: 18,
    badge: 'pH 5.5',
    description: 'pH 5.5 gel cleanser with tea tree oil to fight breakouts and refine texture.',
    longDescription: 'Formulated at skin-compatible pH 5.5, this gel cleanser removes impurities without disrupting the acid mantle — your skin\'s natural protective shield. Tea tree oil provides antibacterial benefits to prevent breakouts, while the gentle gel-to-foam texture rinses clean without any residue or tight feeling.',
    active: 'Tea Tree Oil + BHA',
    rating: 4.7,
    reviewCount: 312,
    orderCount: 928,
    benefits: [
      'Maintains ideal skin pH balance at 5.5 to shield against bacteria',
      'Tea tree oil treats active breakouts and regulates sebum production',
      'Mild botanical extracts dissolve dead cells and refine texture',
      'Extremely gentle formulation, perfect for morning cleansing routines'
    ],
    sideEffects: 'Contains botanical oils. If you have an active allergy to tea tree, you might experience mild redness.',
    patchTest: 'Hello friend! Let\'s test this gentle gel cleanser. Dab a few drops behind your ear and massage with water. Leave it dry and wait 6 to 10 hours. If no redness or itching appears, your skin barrier is happy and you are safe to start your morning glow!',
    youtubeId: 'F-N0fB-Xg-Q',
    steps: [
      { step: 1, title: 'Apply to Wet Skin', desc: 'Massage a coin-sized amount of gel onto damp skin. Work into a delicate, low-foam texture.', image: '/images/model_step_cleansing.png' },
      { step: 2, title: 'Purify Pores', desc: 'Gently sweep across forehead, cheeks, and chin. Let the botanical tea tree oil deeply purify skin pores.', image: '/images/model_step_cleansing.png' },
      { step: 3, title: 'Rinse Off', desc: 'Splash lukewarm water on face to rinse thoroughly. Follow with your hydrating essence.', image: '/images/model_step_cleansing.png' }
    ],
    ingredients: [
      { name: 'Tea Tree Leaf Water', benefit: 'Natural antibacterial, fights acne bacteria', icon: 'sprout', detail: 'A botanical antiseptic that calms inflammation, reduces redness, and purifies acne-prone skin.' },
      { name: 'Betaine Salicylate', benefit: 'Gentle BHA for pore refinement', icon: 'beaker', detail: 'A milder cousin of Salicylic Acid that exfoliates pores without irritating sensitive skin layers.' },
      { name: 'Saccharomyces Ferment', benefit: 'Hydrates & brightens complexion', icon: 'flask', detail: 'A fermented yeast extract that nourishes skin with amino acids, boosting radiance.' },
    ],
    tags: ['pH Balanced', 'All Types', 'Gentle'],
    skinTypes: ['All', 'Sensitive', 'Combination'],
    howToUse: 'Pump 1-2 times onto wet hands. Create a lather and massage onto face for 60 seconds. Rinse with lukewarm water.',
    images: [
      { src: '/images/generated/prod_lowph_cleanser_hero.png', alt: 'COSRX Low pH Cleanser on sage ceramic plate', type: 'hero' },
      { src: '/images/eng_pl_COSRX-Low-pH-Good-Morning-Gel-Cleanser-Gentle-Face-Wash-150ml-1199_3.webp', alt: 'COSRX Low pH Cleanser packaging', type: 'packaging' },
      { src: '/images/Cosrx-Low-pH-Good-Morning-Gel-Cleanser-50ml.jpg.jpg', alt: 'Low pH cleanser texture', type: 'texture' },
      { src: '/images/generated/model_cleanser_southasian.png', alt: 'Model using COSRX gel cleanser', type: 'model' },
    ],
    relatedProducts: ['cosrx-salicylic-acid-cleanser', 'the-ordinary-niacinamide', 'biore-uv-aqua-rich'],
    reviews: [
      { id: 'R-401', name: 'Lamia Islam', rating: 5, location: 'Gulshan, Dhaka', date: 'April 10, 2026', skinType: 'Sensitive Skin', comment: 'সকালের জন্য সবচেয়ে সেরা ফেসওয়াশ। ত্বক ড্রাই করে না একেবারেই।' },
      { id: 'R-402', name: 'Zeeshan Khan', rating: 5, location: 'Banani, Dhaka', date: 'April 18, 2026', skinType: 'Combination Skin', comment: 'Extremely gentle. Helps keep acne at bay with its tea tree essence.' },
      { id: 'R-403', name: 'Sumaiya Rahman', rating: 4, location: 'Uttara, Dhaka', date: 'May 02, 2026', skinType: 'Sensitive Skin', comment: 'Smells amazing. It doesn\'t strip my dry areas at all.' },
      { id: 'R-404', name: 'Mahir Faiyaz', rating: 5, location: 'Dhanmondi, Dhaka', date: 'May 12, 2026', skinType: 'All Skin Types', comment: 'Best K-beauty purchase. Product authentication code confirmed genuine.' },
      { id: 'R-405', name: 'Farhana Yeasmin', rating: 5, location: 'Sylhet', date: 'June 01, 2026', skinType: 'Combination Skin', comment: 'Slightly foaming but highly moisturizing. Clears morning oil perfectly.' },
      { id: 'R-406', name: 'Tasnim Ahmed', rating: 4, location: 'Rajshahi', date: 'June 03, 2026', skinType: 'Acne-Prone Skin', comment: 'Fast delivery from GLN website. Smells premium. Highly recommended.' },
      { id: 'R-407', name: 'Rifat Chowdhury', rating: 5, location: 'Chattogram', date: 'June 04, 2026', skinType: 'Sensitive Skin', comment: 'A stable daily cleanser. Works nicely as a base before sunscreen.' },
    ]
  },
  {
    id: 'PROD-005',
    slug: 'the-ordinary-niacinamide',
    name: 'Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    brandCountry: '🇨🇦 Canada',
    category: 'serum',
    origin: 'Canada',
    volume: '30ml',
    price: 1150,
    costPrice: 720,
    stock: 25,
    badge: 'Clinical Grade',
    isBestSeller: true,
    description: 'High-strength blemish and oil control formula targeting congestion and pore size.',
    longDescription: 'One of the most evidence-backed skincare formulas available. 10% Niacinamide (Vitamin B3) dramatically reduces sebum production, minimizes pore appearance, and fades post-acne hyperpigmentation. Zinc balances mineral levels known to influence sebum oxidation. Suitable for daily use — morning or night under moisturiser.',
    active: '10% Niacinamide + 1% Zinc',
    rating: 4.9,
    reviewCount: 418,
    orderCount: 978,
    benefits: [
      'Visibly reduces enlarged pores and controls excess oil secretion',
      'Fades dark spots, hyperpigmentation, and post-acne marks',
      'Zinc PCA prevents pore clogging and calms active inflammation',
      'Smoothes skin texture and strengthens natural moisture barrier'
    ],
    sideEffects: 'High concentration active. If used with active Vitamin C, it may cause skin flushing or irritation. Do not use in the same step.',
    patchTest: 'Welcome! Let\'s test this high-potency serum. Apply 1 drop of Niacinamide behind your ear. Wait 6 to 10 hours. If your skin feels calm without any tingling, redness, or burning, your skin is ready to receive clinical grade hydration!',
    youtubeId: 'qQO8gYmJgks',
    steps: [
      { step: 1, title: 'Prep and Cleanse', desc: 'Wash face and apply toner. Ensure skin is damp for maximum absorption.', image: '/images/model_step_serum.png' },
      { step: 2, title: 'Press Gently', desc: 'Dispense 2-3 drops on palms. Press gently onto face, avoiding direct eye contact.', image: '/images/model_step_serum.png' },
      { step: 3, title: 'Seal Moisturizer', desc: 'Wait 30 seconds for the serum to fully dry. Follow with your favorite moisturizer.', image: '/images/model_step_serum.png' }
    ],
    ingredients: [
      { name: 'Niacinamide 10%', benefit: 'Shrinks pores, controls oil, fades dark spots', icon: 'droplet', detail: 'A active Vitamin B3 that inhibits pigment transfer, regulates sebum, and strengthens skin proteins.' },
      { name: 'Zinc PCA 1%', benefit: 'Regulates sebum oxidation', icon: 'shield', detail: 'A skin-identifying mineral that blocks excess sebum secretion and limits acne-causing bacterial growth.' },
      { name: 'Tamarind Seed Extract', benefit: 'Hydrates without clogging', icon: 'leaf', detail: 'A botanical polysaccharide that locks in deep hydration without feeling heavy or oily.' },
    ],
    tags: ['Brightening', 'Oily', 'Pore Control'],
    skinTypes: ['Oily', 'Combination', 'Acne-Prone', 'Normal'],
    howToUse: 'After cleansing and toning, apply 2-3 drops across face. Do not mix with Vitamin C in the same step. Use AM and/or PM.',
    images: [
      { src: '/images/generated/prod_niacinamide_hero.png', alt: 'The Ordinary Niacinamide on marble', type: 'hero' },
      { src: '/images/the-ordinary-niacinamide-10-zinc-1-serum-30ml.jpg', alt: 'The Ordinary Niacinamide packaging', type: 'packaging' },
      { src: '/images/ordinary_niacinamide_ingredients.png', alt: 'Niacinamide active crystals and serum drops', type: 'texture' },
      { src: '/images/model_serum_applied.png', alt: 'Model applying Niacinamide serum', type: 'model' },
    ],
    relatedProducts: ['axis-y-glow-serum', 'the-ordinary-glycolic-toner', 'cosrx-salicylic-acid-cleanser'],
    reviews: [
      { id: 'R-501', name: 'Tanvir Rahman', rating: 5, location: 'Dhanmondi, Dhaka', date: 'April 05, 2026', skinType: 'Oily Skin', comment: '৩ সপ্তাহে আমার পোরস অনেক ছোট হয়ে গিয়েছে। আমার ওয়েলি টি-জোন এখন খুব কন্ট্রোলে।' },
      { id: 'R-502', name: 'Sayeda Begum', rating: 5, location: 'Gulshan, Dhaka', date: 'April 20, 2026', skinType: 'Combination Skin', comment: 'Authentic product from Canada. Batch code verified. Immediate results.' },
      { id: 'R-503', name: 'Farhan Azim', rating: 4, location: 'Mirpur, Dhaka', date: 'May 02, 2026', skinType: 'Acne-Prone Skin', comment: 'Pimples dry out quickly. Highly effective for acne scar fading.' },
      { id: 'R-504', name: 'Ayesha Siddika', rating: 5, location: 'Banani, Dhaka', date: 'May 10, 2026', skinType: 'Oily Skin', comment: 'My daily holy grail. Thank you Glow Like Nothing for providing genuine products.' },
      { id: 'R-505', name: 'Zarin Subah', rating: 5, location: 'Chattogram', date: 'May 28, 2026', skinType: 'Oily Skin', comment: 'Amazing packaging and fast delivery. This controls oil better than any cream.' },
      { id: 'R-506', name: 'Tahmid Khan', rating: 4, location: 'Sylhet', date: 'June 01, 2026', skinType: 'Acne-Prone Skin', comment: 'A little sticky initially, but dries matte. Reduced my dark spots significantly.' },
      { id: 'R-507', name: 'Maisha Maliha', rating: 5, location: 'Uttara, Dhaka', date: 'June 03, 2026', skinType: 'Combination Skin', comment: 'Faded my post-acne marks in a couple of weeks. Amazing!' },
    ]
  },
  {
    id: 'PROD-006',
    slug: 'axis-y-glow-serum',
    name: 'Dark Spot Correcting Glow Serum',
    brand: 'AXIS-Y',
    brandCountry: '🇰🇷 Korea',
    category: 'serum',
    origin: 'South Korea',
    volume: '50ml',
    price: 1690,
    costPrice: 1120,
    stock: 10,
    badge: 'Botanical',
    isNew: true,
    description: '5% Niacinamide + Plant Squalane serum fades dark spots and locks in hydration.',
    longDescription: 'AXIS-Y\'s hero formula combines 5% Niacinamide with plant-derived Squalane — a weightless oil that perfectly mirrors skin\'s own sebum. Together they deliver targeted brightening, dark spot correction, and lasting hydration without a greasy finish. Free from parabens, sulfates, and synthetic fragrances.',
    active: '5% Niacinamide + Plant Squalane',
    rating: 4.8,
    reviewCount: 184,
    orderCount: 624,
    benefits: [
      'Gently fades sun spots, hyperpigmentation, and acne scars',
      'Plant Squalane deeply moisturizes and leaves a healthy dewy glow',
      'Papaya and Sea Buckthorn extracts brighten dull skin tone',
      'Vegan formula free from synthetic dyes and parabens'
    ],
    sideEffects: 'Very gentle, but if you have a highly reactive barrier, perform a patch test to avoid active flushing.',
    patchTest: 'Hello! Let\'s test this lovely Korean glow serum. Smooth a small dab behind your ear. Wait for 6 to 10 hours. If your skin absorbs it gracefully without any redness, your skin is ready to glow like nothing!',
    youtubeId: 'F5R8N9b-8vA',
    steps: [
      { step: 1, title: 'Pump Serum', desc: 'Dispense 1-2 pumps of serum onto your fingertips.', image: '/images/model_step_serum.png' },
      { step: 2, title: 'Apply on Spots', desc: 'Gently tap onto affected areas with dark spots or pigmentation. Spread evenly across face.', image: '/images/model_step_serum.png' },
      { step: 3, title: 'Hydrate & Seal', desc: 'Let it absorb. Follow with your sunscreen in the AM or gel cream in the PM.', image: '/images/model_step_serum.png' }
    ],
    ingredients: [
      { name: 'Niacinamide 5%', benefit: 'Brightens and evens skin tone', icon: 'droplet', detail: 'A gentle concentration of Vitamin B3 that fades hyperpigmentation without irritating sensitive barriers.' },
      { name: 'Plant Squalane', benefit: 'Lightweight moisture lock', icon: 'leaf', detail: 'A vegan lipid derived from sugarcane that locks in moisture without clogging pores.' },
      { name: 'Centella Asiatica', benefit: 'Soothes & speeds skin recovery', icon: 'sprout', detail: 'A legendary botanical herb that heals skin irritation, reduces redness, and boosts collagen synthesis.' },
    ],
    tags: ['Dark Spots', 'Glow', 'Hydrating'],
    skinTypes: ['All', 'Dry', 'Normal'],
    howToUse: 'Apply 3-4 drops to clean skin. Gently press into face and neck. Follow with moisturizer and SPF in the morning.',
    images: [
      { src: '/images/generated/prod_glow_serum_hero.png', alt: 'AXIS-Y Glow Serum on gold satin', type: 'hero' },
      { src: '/images/prod-006.png', alt: 'AXIS-Y Glow Serum packaging', type: 'packaging' },
      { src: '/images/niacinamide_editorial.png', alt: 'Editorial layout of Glow Serum key actives', type: 'texture' },
      { src: '/images/model_serum_applied.png', alt: 'Model applying glow serum', type: 'model' },
    ],
    relatedProducts: ['the-ordinary-niacinamide', 'the-ordinary-glycolic-toner', 'cosrx-snail-96-mucin-essence'],
    reviews: [
      { id: 'R-601', name: 'Sadia Islam', rating: 5, location: 'Gulshan, Dhaka', date: 'April 15, 2026', skinType: 'Dry Skin', comment: 'আমার স্কিন এ অনেক গ্লো এসেছে এটা ব্যবহার করে। ডার্ক স্পট গুলো হালকা হয়ে গেছে।' },
      { id: 'R-602', name: 'Rimi Sen', rating: 5, location: 'Chattogram', date: 'April 22, 2026', skinType: 'All Skin Types', comment: 'Beautiful texture. It absorbs so quickly and leaves a glass skin finish.' },
      { id: 'R-603', name: 'Jannat Tara', rating: 4, location: 'Uttara, Dhaka', date: 'May 05, 2026', skinType: 'Normal Skin', comment: 'Authentic product with beautiful light scent. Very hydrating.' },
      { id: 'R-604', name: 'Nabila Hasan', rating: 5, location: 'Dhanmondi, Dhaka', date: 'May 15, 2026', skinType: 'Dry Skin', comment: 'The squalane really locks in hydration. Great for dry patches!' },
      { id: 'R-605', name: 'Anik Ahmed', rating: 5, location: 'Mohakhali, Dhaka', date: 'May 29, 2026', skinType: 'Combination Skin', comment: 'Excellent delivery speed and genuine batch. Faded my dark spots.' },
      { id: 'R-606', name: 'Mehnaz Chowdhury', rating: 4, location: 'Sylhet', date: 'June 01, 2026', skinType: 'All Skin Types', comment: 'Nice gel texture, very soothing after sun exposure. Highly recommend.' },
      { id: 'R-607', name: 'Tanzina Begum', rating: 5, location: 'Khulna', date: 'June 03, 2026', skinType: 'Dry Skin', comment: 'Perfect K-beauty serum. Immediate dewy skin texture. Love it.' },
    ]
  },
  {
    id: 'PROD-008',
    slug: 'the-ordinary-glycolic-toner',
    name: 'Glycolic Acid 7% Toning Solution',
    brand: 'The Ordinary',
    brandCountry: '🇨🇦 Canada',
    category: 'toner',
    origin: 'Canada',
    volume: '240ml',
    price: 1290,
    costPrice: 850,
    stock: 15,
    badge: 'AHA Exfoliant',
    description: 'Mild AHA toner that refines skin texture, improves clarity, and boosts radiance.',
    longDescription: '7% Glycolic Acid — the most researched AHA — gently dissolves the bonds between dead skin cells to reveal smoother, brighter, more radiant skin. Formulated with Tasmanian Pepperberry to minimize irritation. Regular use visibly reduces fine lines, sun damage, and dullness within 4-6 weeks.',
    active: '7% Glycolic Acid + Tasmanian Pepperberry',
    rating: 4.7,
    reviewCount: 196,
    orderCount: 586,
    benefits: [
      'Chemical exfoliation sweeps away dull surface layers and dead skin cells',
      'Improves skin texture clarity and increases natural glow',
      'Helps fade fine lines and corrects irregular skin tone',
      'Enriched with botanical extracts to reduce chemical irritation'
    ],
    sideEffects: 'Contains active AHA which increases sun sensitivity. Apply sunscreen daily. May cause slight tingling upon application.',
    patchTest: 'Welcome to your skin check! Exfoliators require careful introduction. Apply 2 drops of Glycolic Acid to a cotton pad and dab behind your ear. Wait 6 to 10 hours. If there is no burning, itching, or redness, you can start using it 2-3 nights a week!',
    youtubeId: 'U_Y9g24-XGA',
    steps: [
      { step: 1, title: 'Apply to Cotton', desc: 'Saturate a cotton pad with the toning solution. Ensure your face is fully dry.', image: '/images/model_step_toning.png' },
      { step: 2, title: 'Sweep Gently', desc: 'Sweep the cotton pad across face and neck. Avoid eye contour and lip area. PM use only.', image: '/images/model_step_toning.png' },
      { step: 3, title: 'Layer Hydration', desc: 'Let it absorb. Follow with a barrier-repairing serum or rich night cream.', image: '/images/model_step_toning.png' }
    ],
    ingredients: [
      { name: 'Glycolic Acid 7%', benefit: 'Chemical exfoliation, smooths & brightens', icon: 'beaker', detail: 'An Alpha Hydroxy Acid (AHA) that dissolves dead cellular debris to reveal fresh, glowing skin.' },
      { name: 'Tasmanian Pepperberry', benefit: 'Reduces AHA irritation', icon: 'leaf', detail: 'A botanical extract that actively reduces the inflammation and tingling sensation commonly caused by acid peels.' },
      { name: 'Ginseng Root Extract', benefit: 'Boosts radiance & circulation', icon: 'sprout', detail: 'A traditional root extract that revitalizes skin cells and improves dullness.' },
    ],
    tags: ['Exfoliating', 'Brightening', 'Anti-Aging'],
    skinTypes: ['Normal', 'Combination', 'Mature'],
    howToUse: 'Apply to clean, dry skin with a cotton pad. PM use only. Always follow with SPF the next morning. Avoid use around the eye area.',
    images: [
      { src: '/images/generated/prod_glycolic_toner_hero.png', alt: 'The Ordinary Glycolic Toner on terracotta', type: 'hero' },
      { src: '/images/The-Ordinary-Glycolic-Acid-7-Toning-Solution.jpg', alt: 'Glycolic Acid Toner packaging', type: 'packaging' },
      { src: '/images/glycolic_ingredients.png', alt: 'Glycolic acid botanical active ingredients', type: 'texture' },
      { src: '/images/model_serum_applied.png', alt: 'Model applying Glycolic toner', type: 'model' },
    ],
    relatedProducts: ['the-ordinary-niacinamide', 'cosrx-snail-96-mucin-essence', 'biore-uv-aqua-rich'],
    reviews: [
      { id: 'R-801', name: 'Zoya Islam', rating: 5, location: 'Gulshan, Dhaka', date: 'April 02, 2026', skinType: 'Combination Skin', comment: 'এটি স্কিন টেক্সচার অনেক স্মুথ করে। কিন্তু সকালে সানস্ক্রিন ব্যবহার করতে ভুলবেন না!' },
      { id: 'R-802', name: 'Saad Rahman', rating: 4, location: 'Dhanmondi, Dhaka', date: 'April 14, 2026', skinType: 'Normal Skin', comment: 'Strong toner. Excellent for removing dead cells. Tingles slightly.' },
      { id: 'R-803', name: 'Nisha Khan', rating: 5, location: 'Uttara, Dhaka', date: 'April 22, 2026', skinType: 'Combination Skin', comment: 'Authentic import, verified batch. Big bottle, lasts a long time.' },
      { id: 'R-804', name: 'Jamil Ahmed', rating: 4, location: 'Mirpur, Dhaka', date: 'May 10, 2026', skinType: 'Mature Skin', comment: 'Faded my dark patches after a month. Excellent chemical exfoliant.' },
      { id: 'R-805', name: 'Afsana Mim', rating: 5, location: 'Sylhet', date: 'May 28, 2026', skinType: 'Combination Skin', comment: 'Perfect addition to my PM routine. Removed my tiny bumps completely.' },
      { id: 'R-806', name: 'Karimul Islam', rating: 5, location: 'Chattogram', date: 'June 01, 2026', skinType: 'Normal Skin', comment: 'Authenticity checked. Absolute holy grail for skin texture refinement.' },
      { id: 'R-807', name: 'Mehnaz Begum', rating: 5, location: 'Barishal', date: 'June 03, 2026', skinType: 'Combination Skin', comment: 'Works wonders on pores. My face glows next morning!' },
    ]
  },
  {
    id: 'PROD-009',
    slug: 'cosrx-snail-96-mucin-essence',
    name: 'Advanced Snail 96 Mucin Power Essence',
    brand: 'COSRX',
    brandCountry: '🇰🇷 Korea',
    category: 'essence',
    origin: 'South Korea',
    volume: '100ml',
    price: 1550,
    costPrice: 1050,
    stock: 30,
    badge: '#1 Best Seller',
    isBestSeller: true,
    description: 'Cult-classic 96.3% snail secretion filtrate for deep barrier repair and hydration.',
    longDescription: 'The product that put COSRX on the global map. 96.3% Snail Secretion Filtrate delivers a concentrated dose of glycoproteins, hyaluronic acid, and glycolic acid — all naturally produced by snails. The result: visibly healed acne scars, a plumped, dewy complexion, and a reinforced moisture barrier. The lightweight essence absorbs in seconds with no stickiness.',
    active: '96.3% Snail Secretion Filtrate',
    rating: 4.9,
    reviewCount: 586,
    orderCount: 1248,
    benefits: [
      'Heals acne scars, active blemishes, and repairs damaged skin barrier',
      'Provides intense long-lasting hydration inside the cellular structure',
      'Calms redness, skin irritation, and delivers glass skin glow',
      'Absorbs in seconds without leaving a sticky or heavy residue'
    ],
    sideEffects: 'Hypoallergenic. However, if you are allergic to dust mites, you may be sensitive to snail mucin.',
    patchTest: 'Hey there! Snail Mucin is incredibly soothing, but let\'s make sure. Smooth a generous pump behind your ear. Wait 6 to 10 hours. If your skin is calm, plump, and glowing without irritation, your face is ready for the ultimate glass skin journey!',
    youtubeId: 'e2lP1T1Jk78',
    steps: [
      { step: 1, title: 'Cleanse and Dampen', desc: 'Wash face and apply toner. Ensure your skin is slightly damp for best mucin spread.', image: '/images/model_step_serum.png' },
      { step: 2, title: 'Pat into Skin', desc: 'Dispense 1-2 pumps of essence. Gently pat across forehead, cheeks, and neck until absorbed.', image: '/images/model_step_serum.png' },
      { step: 3, title: 'Seal Layer', desc: 'Follow with your active serum or rich moisturizing lotion to lock in hydration.', image: '/images/model_step_serum.png' }
    ],
    ingredients: [
      { name: 'Snail Secretion Filtrate 96.3%', benefit: 'Barrier repair, scar fading, deep hydration', icon: 'sparkles', detail: 'A natural mucin compound packed with elastin, collagen, glycolic acid, and skin-repairing proteins.' },
      { name: 'Sodium Hyaluronate', benefit: 'Draws moisture into the skin', icon: 'droplet', detail: 'A premium salt form of hyaluronic acid that penetrates deep skin layers to draw in water.' },
      { name: 'Allantoin', benefit: 'Accelerates skin healing', icon: 'shield', detail: 'A botanical extract that calms inflamed tissue, repairs micro-tears, and softens skin texture.' },
    ],
    tags: ['Barrier Repair', 'Iconic', 'Hydrating', 'Post-Acne'],
    skinTypes: ['All', 'Dry', 'Sensitive', 'Acne-Prone'],
    howToUse: 'After toner, apply 2-3 pumps to face. Gently pat until absorbed. Layer before moisturizer. Use morning and evening.',
    images: [
      { src: '/images/generated/prod_snail_mucin_hero.png', alt: 'COSRX Snail Mucin Essence on pearl surface', type: 'hero' },
      { src: '/images/COSRX-Advanced-Snail-96-Mucin-Power-Essence-100ml.jpg', alt: 'Snail Mucin Essence packaging', type: 'packaging' },
      { src: '/images/cosrx_snail_texture.png', alt: 'Sticky snail secretion filtrate organic texture close-up', type: 'texture' },
      { src: '/images/snail_mucin_glow_result.png', alt: 'Snail mucin glass skin glow results', type: 'model' },
    ],
    relatedProducts: ['cosrx-salicylic-acid-cleanser', 'the-ordinary-niacinamide', 'cosrx-low-ph-cleanser'],
    reviews: [
      { id: 'R-901', name: 'Nusrat Jahan', rating: 5, location: 'Uttara, Dhaka', date: 'May 02, 2026', skinType: 'Sensitive Skin', comment: 'Snail Mucin essence টা সত্যিই অবিশ্বাস্য। মাত্র দুই সপ্তাহে আমার acne scars অনেক ফেকাশে হয়ে গেছে।' },
      { id: 'R-902', name: 'Rezwana Kabir', rating: 5, location: 'Dry Skin', date: 'May 08, 2026', skinType: 'Dry Skin', comment: 'Absolute life saver for dry patches. Instantly plumps and gives a glassy shine.' },
      { id: 'R-903', name: 'Jamil Ahmed', rating: 5, location: 'Gulshan, Dhaka', date: 'May 14, 2026', skinType: 'Combination Skin', comment: 'Amazing genuine K-beauty product. Highly recommend the seller GLN.' },
      { id: 'R-904', name: 'Kazi Farhan', rating: 4, location: 'Dhanmondi, Dhaka', date: 'May 19, 2026', skinType: 'Acne-Prone Skin', comment: 'Dries clean. Faded my post acne red marks within 10 days of use.' },
      { id: 'R-905', name: 'Sumaiya Akhter', rating: 5, location: 'Chattogram', date: 'June 01, 2026', skinType: 'Sensitive Skin', comment: 'Gentle, soothing, and original. Batch code verification was successful.' },
      { id: 'R-906', name: 'Abrar Fahim', rating: 5, location: 'Sylhet', date: 'June 03, 2026', skinType: 'Dry Skin', comment: 'Immediate glass skin effect. I use it twice daily under my moisturizer.' },
      { id: 'R-907', name: 'Tanzina Chowdhury', rating: 5, location: 'Comilla', date: 'June 04, 2026', skinType: 'Sensitive Skin', comment: 'Reduces skin redness instantly. Love this Korean product.' },
    ]
  },
  {
    id: 'PROD-012',
    slug: '3w-clinic-uv-sunblock',
    name: 'Intensive UV Sunblock Cream SPF50 PA+++',
    brand: '3W Clinic',
    brandCountry: '🇰🇷 Korea',
    category: 'sunscreen',
    origin: 'South Korea',
    volume: '70ml',
    price: 620,
    costPrice: 380,
    stock: 20,
    badge: 'Budget Pick',
    description: 'Moisturizing sunscreen with broad-spectrum UVA+UVB protection and aloe soothing.',
    longDescription: 'The perfect entry-level sunscreen for everyday use. Broad-spectrum SPF50 PA+++ protection shields against both UVA (aging) and UVB (burning) rays. The cream formula is enriched with aloe extract to keep skin moisturized and comfortable throughout the day. No white cast on most skin tones.',
    active: 'Aloe Vera Leaf Extract + UV Filters',
    rating: 4.6,
    reviewCount: 172,
    orderCount: 512,
    benefits: [
      'SPF50 PA+++ provides reliable broad spectrum sun protection',
      'Enriched with aloe vera to moisturize and soothe sun-exposed skin',
      'Lightweight cream texture that absorbs easily into dry skin',
      'Great budget pick for daily neck, arms, and face protection'
    ],
    sideEffects: 'May feel heavy on oily skin types during humid weather.',
    patchTest: 'Hello! Sunblocks are vital. Apply a tiny amount behind your ear and let it stay for 6 to 10 hours. If your skin is free from any tiny red bumps or sweat irritation, you are safe to shield your skin under the hot sun!',
    youtubeId: '0l_V8F-yG-E',
    steps: [
      { step: 1, title: 'Apply Two Fingers', desc: 'Squeeze a generous two-finger length of sunblock onto your fingers.', image: '/images/model_step_sunscreen.png' },
      { step: 2, title: 'Dot and Spread', desc: 'Dot the cream on cheeks, nose, forehead, and chin. Spread evenly across face and neck.', image: '/images/model_step_sunscreen.png' },
      { step: 3, title: 'Wait and Go', desc: 'Wait 15 minutes for the chemical filter layers to settle before stepping outdoors.', image: '/images/model_step_sunscreen.png' }
    ],
    ingredients: [
      { name: 'Aloe Vera', benefit: 'Soothes & moisturizes under sun exposure', icon: 'sprout', detail: 'A botanical gel extract that replenishes hydration and cools hot, sun-irritated skin.' },
      { name: 'Ethylhexyl Methoxycinnamate', benefit: 'UVB filter (SPF50)', icon: 'sun', detail: 'A widely used chemical sunscreen agent that filters harmful UVB rays to prevent sunburn.' },
      { name: 'Titanium Dioxide', benefit: 'Physical UVA/UVB shield', icon: 'shield', detail: 'A mineral sunscreen ingredient that reflects ultraviolet radiation away from skin cells.' },
    ],
    tags: ['All Types', 'Moisturizing', 'Budget'],
    skinTypes: ['All', 'Normal', 'Dry'],
    howToUse: 'Apply generously as the last step in your morning routine. Re-apply every 2 hours under direct sun exposure.',
    images: [
      { src: '/images/1095140_3w-clinic-intensive-uv-sunblock-cream-spf50-pa-70ml.webp', alt: '3W Clinic Sunblock hero', type: 'hero' },
      { src: '/images/1095137_3w-clinic-intensive-uv-sunblock-cream-spf50-pa-70ml.webp', alt: '3W Clinic Sunblock packaging', type: 'packaging' },
      { src: '/images/prod-012.png', alt: '3W Clinic sunblock texture', type: 'texture' },
      { src: '/images/generated/model_sunscreen_fair.png', alt: 'Model applying 3W Clinic sunscreen', type: 'model' },
    ],
    relatedProducts: ['biore-uv-aqua-rich', 'dot-key-watermelon-sunscreen', 'cosrx-low-ph-cleanser'],
    reviews: [
      { id: 'R-1201', name: 'Rubaiya Islam', rating: 5, location: 'Gulshan, Dhaka', date: 'April 10, 2026', skinType: 'Dry Skin', comment: 'অল্প বাজেটে সবচেয়ে ভালো সানস্ক্রিন। ড্রাই স্কিনের জন্য খুব সুন্দর ময়েশ্চারাইজিং।' },
      { id: 'R-1202', name: 'Zahid Hasan', rating: 4, location: 'Dhanmondi, Dhaka', date: 'April 20, 2026', skinType: 'Combination Skin', comment: 'Good protection. Leaves no visible white cast on dry skin.' },
      { id: 'R-1203', name: 'Rimi Chowdhury', rating: 5, location: 'Chattogram', date: 'May 02, 2026', skinType: 'Normal Skin', comment: 'Authentic 3W Clinic, QR verified. Fast shipping from GLN.' },
      { id: 'R-1204', name: 'Sanjida Mim', rating: 4, location: 'Mirpur, Dhaka', date: 'May 12, 2026', skinType: 'Combination Skin', comment: 'Excellent budget buy. Very cooling due to the aloe vera.' },
      { id: 'R-1205', name: 'Arif Ahmed', rating: 5, location: 'Sylhet', date: 'June 01, 2026', skinType: 'Dry Skin', comment: 'Highly moisturizing. Recommending to people with dry skin type.' },
      { id: 'R-1206', name: 'Tahmina Begum', rating: 4, location: 'Khulna', date: 'June 03, 2026', skinType: 'Combination Skin', comment: 'Leaves a dewy shine. Good product for everyday university usage.' },
      { id: 'R-1207', name: 'Tarek Hossain', rating: 5, location: 'Uttara, Dhaka', date: 'June 04, 2026', skinType: 'Normal Skin', comment: 'Perfect genuine K-Beauty sunscreen. Thank you GLN team.' },
    ]
  },
  {
    id: 'PROD-013',
    slug: 'biore-uv-aqua-rich',
    name: 'UV Aqua Rich Watery Essence SPF50+ PA++++',
    brand: 'Biore',
    brandCountry: '🇯🇵 Japan',
    category: 'sunscreen',
    origin: 'Japan',
    volume: '50g',
    price: 1420,
    costPrice: 920,
    stock: 25,
    badge: 'No White Cast',
    isBestSeller: true,
    description: 'World-famous water-like gel. Invisible protection, zero white cast, ultra-comfortable.',
    longDescription: 'Japan\'s #1 selling sunscreen for over a decade. The water-like gel texture transforms into a refreshing watery essence upon application — no stickiness, no heavy feeling, and absolutely no white cast. PA++++ rating provides maximum UVA protection against photoaging. Enriched with Hyaluronic Acid and Royal Jelly Extract for bonus hydration.',
    active: 'Hyaluronic Acid + Royal Jelly + SPF50+ PA++++',
    rating: 4.9,
    reviewCount: 524,
    orderCount: 1148,
    benefits: [
      'Zero white cast, fits all skin tones from light brown to dark',
      'Transforms into water upon contact with skin for rapid absorption',
      'PA++++ gives maximum rating shield against deep aging UVA rays',
      'Hyaluronic Acid and Royal Jelly nourish cells without clogging pores'
    ],
    sideEffects: 'Contains mild ethanol for cooling sensation. Perform a patch test if your skin has severe dry eczema or active rosacea.',
    patchTest: 'Welcome, sunscreen lover! Let\'s test this watery wonder. Dab a drop behind your ear. Wait 6 to 10 hours. If your skin is calm and cooling without any dry patch sensation, you\'re set to step into the sun completely protected!',
    youtubeId: 'q95u0q-G-z4',
    steps: [
      { step: 1, title: 'Two-Finger Rule', desc: 'Dispense two full lengths of essence onto your middle and index fingers.', image: '/images/model_step_sunscreen.png' },
      { step: 2, title: 'Spread Water Gel', desc: 'Apply to cheeks, forehead, chin. Watch the gel immediately melt into a refreshing watery shield.', image: '/images/model_step_sunscreen.png' },
      { step: 3, title: 'Go Outdoors', desc: 'Let it dry invisible in 3 minutes. Perfect as a hydrating makeup primer under foundation.', image: '/images/model_step_sunscreen.png' }
    ],
    ingredients: [
      { name: 'Hyaluronic Acid', benefit: 'Intense hydration under SPF', icon: 'droplet', detail: 'A humectant that maintains cellular moisture levels even under heavy direct sunlight.' },
      { name: 'Royal Jelly Extract', benefit: 'Nourishes & strengthens skin', icon: 'hexagon', detail: 'A nutrient-dense bee secretion packed with amino acids and minerals to strengthen surface cells.' },
      { name: 'Micro Defense Filter', benefit: 'Provides PA++++, no white cast', icon: 'sun', detail: 'An advanced Japanese technology filtering UV radiation at a molecular scale without reflecting white pigments.' },
    ],
    tags: ['Lightweight', 'All Types', 'No White Cast', 'PA++++'],
    skinTypes: ['All', 'Oily', 'Combination'],
    howToUse: 'Apply last in your AM routine to clean, moisturized skin. Dot onto forehead, cheeks, nose, chin and blend outward. Re-apply every 2 hours.',
    images: [
      { src: '/images/generated/prod_biore_sunscreen_hero.png', alt: 'Biore UV Aqua Rich on white ceramic', type: 'hero' },
      { src: '/images/Biore-UV-Aqua-Rich-Watery-Essence-SPF50-PA110g-iyKFj-1.avif', alt: 'Biore UV Aqua Rich packaging', type: 'packaging' },
      { src: '/images/biore_sunscreen_texture.png', alt: 'Watery sunscreen essence texture close-up', type: 'texture' },
      { src: '/images/sunscreen_model_outdoor.png', alt: 'Model outdoor applying Biore sunscreen', type: 'model' },
    ],
    relatedProducts: ['dot-key-watermelon-sunscreen', '3w-clinic-uv-sunblock', 'the-ordinary-niacinamide'],
    reviews: [
      { id: 'R-1301', name: 'Tanvir Rahman', rating: 5, location: 'Dhanmondi, Dhaka', date: 'May 01, 2026', skinType: 'Oily Skin', comment: 'Biore sunscreen is absolutely weightless — no white cast, no sticky feeling. I use it every day!' },
      { id: 'R-1302', name: 'Farzana Chowdhury', rating: 5, location: 'Gulshan, Dhaka', date: 'May 10, 2026', skinType: 'Combination Skin', comment: 'Best sunscreen for oily skin in Bangladesh humidity. Dries down completely invisible.' },
      { id: 'R-1303', name: 'Kazi Fahim', rating: 5, location: 'Banani, Dhaka', date: 'May 18, 2026', skinType: 'All Skin Types', comment: 'Japanese import is genuine. Batch code matches. Will buy again from GLN.' },
      { id: 'R-1304', name: 'Nabila Karim', rating: 5, location: 'Mirpur, Dhaka', date: 'May 25, 2026', skinType: 'Combination Skin', comment: 'Very watery, feels like applying water gel. Highly cooling and leaves a fresh look.' },
      { id: 'R-1305', name: 'Tasnim Ahmed', rating: 5, location: 'Combination Skin', date: 'June 01, 2026', skinType: 'Combination Skin', comment: 'Fast dispatch, got in 24 hours. Smells fresh and genuine Japanese quality.' },
      { id: 'R-1306', name: 'Suhail Mahmud', rating: 4, location: 'Chattogram', date: 'June 03, 2026', skinType: 'Oily Skin', comment: 'Great product. Perfect under makeup, does not pill at all.' },
      { id: 'R-1307', name: 'Sabrina Islam', rating: 5, location: 'Comilla', date: 'June 05, 2026', skinType: 'Sensitive Skin', comment: 'Doesn\'t break me out like other heavy physical sunscreens. Highly recommend.' },
    ]
  },
  {
    id: 'PROD-014',
    slug: 'dot-key-watermelon-sunscreen',
    name: 'Watermelon Glow SPF 50+ PA++++',
    brand: 'Dot & Key',
    brandCountry: '🇮🇳 India',
    category: 'sunscreen',
    origin: 'India',
    volume: '50g',
    price: 1290,
    costPrice: 820,
    stock: 12,
    badge: 'Dewy Glow',
    isNew: true,
    description: 'Water-light gel sunscreen with watermelon extract for instant dewy, fresh skin glow.',
    longDescription: 'Dot & Key\'s cult formula harnesses Watermelon Extract\'s natural antioxidants to protect against environmental stressors while delivering a fresh, dewy finish. The water-gel formula blends to nothing on the skin — leaving a healthy, lit-from-within glow. Suitable for all skin tones with no white cast or pilling under makeup.',
    active: 'Watermelon Extract + Vitamin C + PA++++',
    rating: 4.7,
    reviewCount: 154,
    orderCount: 564,
    benefits: [
      'Gives a healthy, juicy, dewy finish to dull and dry skin',
      'Watermelon antioxidants shield skin cells from dark sunspots',
      'Vitamin C boosts natural brightening and fades skin tan',
      'Locks in hydration with a weightless, breathable cooling sensation'
    ],
    sideEffects: 'Enriched with natural fruits. If you are highly reactive to Vitamin C, start with small drops.',
    patchTest: 'Welcome to your fruity skin check! Apply a tiny pea size of Watermelon sunscreen behind your ear lobe. Leave for 6 to 10 hours. If your skin is free from any warm sensation or tiny hives, you\'re fully set to get your juicy glow!',
    youtubeId: 'B-Q-8lVfVpQ',
    steps: [
      { step: 1, title: 'Dispense Cream', desc: 'Apply a generous amount of water-gel sunscreen to your fingertips.', image: '/images/model_step_sunscreen.png' },
      { step: 2, title: 'Press and Glow', desc: 'Dot and massage gently onto your face. Watch it burst into water droplets that absorb immediately.', image: '/images/model_step_sunscreen.png' },
      { step: 3, title: 'Apply Makeup', desc: 'Let it dry for 2 minutes. The dewy finish acts as a beautiful, hydrating primer.', image: '/images/model_step_sunscreen.png' }
    ],
    ingredients: [
      { name: 'Watermelon Extract', benefit: 'Antioxidant protection & glow', icon: 'leaf', detail: 'A botanical concentrate rich in Lycopene that protects cells from UV cell mutations and calms heat irritation.' },
      { name: 'Vitamin C', benefit: 'Brightens & fights oxidative stress', icon: 'citrus', detail: 'A stable antioxidant form that lightens skin tan and actively promotes collagen synthesis.' },
      { name: 'Hyaluronic Acid', benefit: 'Dewy hydration throughout the day', icon: 'droplet', detail: 'A vital humectant that pulls moisture into surface skin cells for a bouncy, juicy appearance.' },
    ],
    tags: ['Dewy', 'Glow', 'No White Cast'],
    skinTypes: ['All', 'Dry', 'Normal'],
    howToUse: 'Apply generously as the last step in your AM skincare routine. Use daily, even on cloudy days.',
    images: [
      { src: '/images/watermelon_glow_sunscreen.png', alt: 'Dot & Key Watermelon Sunscreen with summer fruits', type: 'hero' },
      { src: '/images/prod-014.png', alt: 'Dot & Key packaging close-up', type: 'packaging' },
      { src: '/images/sunscreen_before_after.png', alt: 'Sunscreen glow before and after application comparison', type: 'texture' },
      { src: '/images/sunscreen_model_outdoor.png', alt: 'Model outdoor applying watermelon sunscreen', type: 'model' },
    ],
    relatedProducts: ['biore-uv-aqua-rich', '3w-clinic-uv-sunblock', 'axis-y-glow-serum'],
    reviews: [
      { id: 'R-1401', name: 'Nabila Hasan', rating: 5, location: 'Gulshan, Dhaka', date: 'April 12, 2026', skinType: 'Dry Skin', comment: 'ডার্মাটোলজিক্যালি টেস্টেড এবং খুবই ময়েশ্চারাইজিং। স্কিন খুব সুন্দর উজ্জ্বল দেখায়।' },
      { id: 'R-1402', name: 'Rimi Das', rating: 5, location: 'Chattogram', date: 'April 25, 2026', skinType: 'Normal Skin', comment: 'Leaves a gorgeous dewy glow. Best for dry skin types under sunscreen.' },
      { id: 'R-1403', name: 'Jannat Mim', rating: 4, location: 'Dhanmondi, Dhaka', date: 'May 05, 2026', skinType: 'Combination Skin', comment: 'Watermelon scent is so fresh! Dries quickly with zero white cast.' },
      { id: 'R-1404', name: 'Afsana Kabir', rating: 5, location: 'Mirpur, Dhaka', date: 'May 15, 2026', skinType: 'Dry Skin', comment: 'Best dewy sunscreen. Fast shipment from GLN, highly satisfied.' },
      { id: 'R-1405', name: 'Ariful Islam', rating: 4, location: 'Sylhet', date: 'June 01, 2026', skinType: 'Normal Skin', comment: 'Fights tanning nicely. I use it before my daily walk.' },
      { id: 'R-1406', name: 'Sadia Jahan', rating: 5, location: 'Rajshahi', date: 'June 03, 2026', skinType: 'Combination Skin', comment: 'Genuine product import. Love the light cooling touch. Will buy again.' },
      { id: 'R-1407', name: 'Karim Ahmed', rating: 5, location: 'Gulshan, Dhaka', date: 'June 04, 2026', skinType: 'Dry Skin', comment: 'The lycopene extracts really keep redness down under the hot sun. Five stars.' },
    ]
  },
  {
    id: 'PROD-015',
    slug: 'wishcare-ceramide-lip-balm',
    name: 'Ceramide Tinted Lip Balm SPF 50 PA+++',
    brand: 'WishCare',
    brandCountry: '🇮🇳 India',
    category: 'lip',
    origin: 'India',
    volume: '10g',
    price: 620,
    costPrice: 380,
    stock: 15,
    badge: 'SPF 50 PA+++',
    description: 'SPF 50 tinted lip balm with ceramides to protect, lighten pigmentation, and repair dry lips.',
    longDescription: 'Your lips need sun protection too. WishCare\'s Ceramide Tinted Lip Balm delivers SPF 50 PA+++ alongside ceramides that repair and strengthen the skin barrier of your lips. The tint naturally evens pigmentation over time. Enriched with Shea Butter and Vitamin E for deep nourishment.',
    active: 'Ceramides + Shea Butter + SPF 50',
    rating: 4.8,
    reviewCount: 168,
    orderCount: 524,
    benefits: [
      'SPF 50 PA+++ shields delicate lip skin from sun burning and darkening',
      'Ceramides actively repair dry, cracked lips and lock in moisture',
      'Beautiful natural tint covers and lightens lip pigmentation over time',
      'Rich Shea Butter base keeps lips soft for over 8 hours'
    ],
    sideEffects: 'None reported. Ideal for dry and chapped lips.',
    patchTest: 'Hello! Let\'s check this repairing lip balm. Swipe a small amount behind your ear. Leave for 6 to 10 hours. If your skin is happy without any red spots, you can apply it directly to your lips for instant sun shield and repair!',
    youtubeId: 'B-Q-8lVfVpQ',
    steps: [
      { step: 1, title: 'Clean Lips', desc: 'Ensure lips are clean and dry before applying.', image: '/images/model_step_lipcare.png' },
      { step: 2, title: 'Apply Generously', desc: 'Apply a generous layer of tinted ceramide balm onto lips. Re-apply throughout the day.', image: '/images/model_step_lipcare.png' },
      { step: 3, title: 'Night Routine', desc: 'Can be layered heavily at night to act as a protective, repairing lip mask.', image: '/images/model_step_lipcare.png' }
    ],
    ingredients: [
      { name: 'Ceramides', benefit: 'Repairs & seals moisture in lip barrier', icon: 'layers', detail: 'Essential lipids that seal cellular cracks in the lip skin barrier to prevent peeling.' },
      { name: 'Shea Butter', benefit: 'Deep nourishment for dry lips', icon: 'leaf', detail: 'A natural fat rich in vitamins that deeply softens dry, cracked lip surfaces.' },
      { name: 'Vitamin E', benefit: 'Antioxidant protection', icon: 'shield', detail: 'A powerful antioxidant that shields lip skin from oxidation and dark spots.' },
    ],
    tags: ['SPF 50', 'Tinted', 'Nourishing'],
    skinTypes: ['All'],
    howToUse: 'Apply generously to lips as needed. Use as a daily lip balm for ongoing sun protection and pigmentation lightening.',
    images: [
      { src: '/images/1649096_wishcare-ceramide-tinted-lip-balm-with-spf-50-pa.webp', alt: 'WishCare Lip Balm hero', type: 'hero' },
      { src: '/images/b6b0294032cab107601f0eddcc925a75_1200x1200.png', alt: 'WishCare Lip Balm packaging', type: 'packaging' },
      { src: '/images/lip_balm_applied.png', alt: 'Glossy tinted lip balm applied on lips', type: 'texture' },
      { src: '/images/generated/model_sunscreen_fair.png', alt: 'Model applying lip balm', type: 'model' },
    ],
    relatedProducts: ['laneige-lip-sleeping-mask', 'biore-uv-aqua-rich', 'dot-key-watermelon-sunscreen'],
    reviews: [
      { id: 'R-1501', name: 'Tasmia Jahan', rating: 5, location: 'Gulshan, Dhaka', date: 'April 02, 2026', skinType: 'Dry Lips', comment: 'SPF 50 ওয়ালা লিপবাম আমাদের দেশে পাওয়াই যেতো না। এটি ঠোঁট ময়েশ্চারাইজড রাখে অনেকক্ষণ।' },
      { id: 'R-1502', name: 'Keya Chowdhury', rating: 5, location: 'Banani, Dhaka', date: 'April 14, 2026', skinType: 'Chapped Lips', comment: 'Extremely good tint. Helps cover dark lips and protects from sun tanning.' },
      { id: 'R-1503', name: 'Maimuna Akhter', rating: 4, location: 'Chattogram', date: 'April 28, 2026', skinType: 'Dry Lips', comment: 'Genuine WishCare, batch matches. The ceramide really heals lip cuts.' },
      { id: 'R-1504', name: 'Rayan Ahmed', rating: 5, location: 'Dhanmondi, Dhaka', date: 'May 10, 2026', skinType: 'Dry Lips', comment: 'Very protective. Smells mildly sweet. Delivery was super fast.' },
      { id: 'R-1505', name: 'Joya Paul', rating: 5, location: 'Sylhet', date: 'May 24, 2026', skinType: 'All Lips', comment: 'Amazing tint. Looks natural for everyday class or office wear.' },
      { id: 'R-1506', name: 'Zarah Karim', rating: 4, location: 'Khulna', date: 'June 01, 2026', skinType: 'Dry Lips', comment: 'Healed my bleeding chapped lips in just two nights. Very nourishing.' },
      { id: 'R-1507', name: 'Sadia Rahman', rating: 5, location: 'Mirpur, Dhaka', date: 'June 04, 2026', skinType: 'Dry Lips', comment: 'Excellent product quality. Tint is subtle and clean. Recommended.' },
    ]
  },
  {
    id: 'PROD-016',
    slug: 'laneige-lip-sleeping-mask',
    name: 'Lip Sleeping Mask Berry',
    brand: 'Laneige',
    brandCountry: '🇰🇷 Korea',
    category: 'lip',
    origin: 'South Korea',
    volume: '20g',
    price: 1750,
    costPrice: 1150,
    stock: 20,
    badge: 'Overnight Repair',
    isBestSeller: true,
    description: 'Overnight lip mask that dissolves dead skin and infuses lips with intensive moisture.',
    longDescription: 'Laneige\'s iconic Lip Sleeping Mask has sold one unit every 2 seconds globally. The overnight treatment uses Berry Mix Complex (Strawberry, Raspberry, Blueberry, Cranberry) to antioxidize and deeply moisturize while you sleep. Wake up to lips that are visibly plumper, softer, and more defined. A true cult classic.',
    active: 'Berry Mix Complex™ + Vitamin C',
    rating: 4.9,
    reviewCount: 382,
    orderCount: 884,
    benefits: [
      'Dissolves dead skin flakes gently while you sleep overnight',
      'Rich Berry Mix antioxidants brighten and lighten dark lip tones',
      'Hyaluronic Acid moisture-wrap locks in hydration for 24 hours',
      'Leaves lips extremely soft, plump, and defined in the morning'
    ],
    sideEffects: 'Extremely gentle. Free from parabens and skin sensitizers.',
    patchTest: 'Welcome to your luxury lip check! Swipe a tiny layer of Laneige mask behind your ear before sleeping. Wait 6 to 10 hours. If your skin is happy in the morning, apply it heavily before bedtime for baby-soft lips!',
    youtubeId: 'KzQeBf3J3wU',
    steps: [
      { step: 1, title: 'Scoop Mask', desc: 'Use the included spatula to scoop a generous amount of berry mask.', image: '/images/model_step_lipcare.png' },
      { step: 2, title: 'Layer on Lips', desc: 'Apply a thick layer to your lips before sleeping. Let the berry complex dissolve dead cells.', image: '/images/model_step_lipcare.png' },
      { step: 3, title: 'Wipe Clean', desc: 'Gently wipe lips with a cotton pad or tissue in the morning. Feel the instant softness.', image: '/images/model_step_lipcare.png' }
    ],
    ingredients: [
      { name: 'Berry Mix Complex™', benefit: 'Antioxidant protection & deep overnight moisture', icon: 'leaf', detail: 'A blend of strawberry, raspberry, and blueberry extracts rich in Vitamin C to dissolve rough skin.' },
      { name: 'Vitamin C', benefit: 'Brightens & lightens lip pigmentation', icon: 'citrus', detail: 'An active antioxidant that evens lip skin tone and targets sun spots.' },
      { name: 'Murumuru Butter', benefit: 'Seals in moisture overnight', icon: 'sprout', detail: 'A rich plant fat that creates a breathable protective layer to lock in hydration.' },
    ],
    tags: ['Overnight', 'Berry Extract', 'Luxury'],
    skinTypes: ['All'],
    howToUse: 'Apply a generous amount to lips as the final step in your nighttime routine. Leave on overnight. Remove gently in the morning.',
    images: [
      { src: '/images/generated/prod_lip_balm_hero.png', alt: 'Laneige Lip Sleeping Mask with berries and roses', type: 'hero' },
      { src: '/images/prod-016.png', alt: 'Laneige Lip Sleeping Mask packaging', type: 'packaging' },
      { src: '/images/788.webp', alt: 'Lip mask pink texture', type: 'texture' },
      { src: '/images/generated/model_sunscreen_fair.png', alt: 'Model applying Laneige lip mask', type: 'model' },
    ],
    relatedProducts: ['wishcare-ceramide-lip-balm', 'cosrx-snail-96-mucin-essence', 'the-ordinary-niacinamide'],
    reviews: [
      { id: 'R-1601', name: 'Nabila Karim', rating: 5, location: 'Gulshan, Dhaka', date: 'April 05, 2026', skinType: 'Dry Lips', comment: 'এক রাতে আমার ফাটা ঠোঁট একদম নরম হয়ে গেছে। গন্ধটা খুব মিষ্টি ও সুন্দর।' },
      { id: 'R-1602', name: 'Samia Akhter', rating: 5, location: 'Dry Lips', date: 'April 12, 2026', skinType: 'Dry Lips', comment: 'Authentic Laneige K-Beauty. Excellent texture, leaves a beautiful plump finish.' },
      { id: 'R-1603', name: 'Zara Hossain', rating: 5, location: 'Dhanmondi, Dhaka', date: 'May 02, 2026', skinType: 'All Lips', comment: 'Genuine product, checked the packaging batch. Very happy with the purchase.' },
      { id: 'R-1604', name: 'Suhana Parveen', rating: 5, location: 'Chattogram', date: 'May 15, 2026', skinType: 'Dry Lips', comment: 'Best lip care in the world. Ditch ordinary balms, this heals overnight.' },
      { id: 'R-1605', name: 'Tasnim Hasan', rating: 4, location: 'Sylhet', date: 'May 28, 2026', skinType: 'Dry Lips', comment: 'Beautiful berry color. Moisturizes intensely. Quick delivery from GLN.' },
      { id: 'R-1606', name: 'Munira Begum', rating: 5, location: 'Rajshahi', date: 'June 01, 2026', skinType: 'Chapped Lips', comment: 'Highly premium. Fades dark spots on lips over regular night application.' },
      { id: 'R-1607', name: 'Ishrat Ara', rating: 5, location: 'Gulshan, Dhaka', date: 'June 04, 2026', skinType: 'Dry Lips', comment: 'Love it! Spatula was included. Authentic Korean quality. Thanks GLN!' },
    ]
  },
];

export const categories = [
  { key: 'all', label: 'All Products', icon: 'all' },
  { key: 'sunscreen', label: 'Sunscreen', icon: 'sun' },
  { key: 'cleanser', label: 'Cleansers', icon: 'droplet' },
  { key: 'serum', label: 'Serums', icon: 'pipette' },
  { key: 'essence', label: 'Essence', icon: 'sparkles' },
  { key: 'toner', label: 'Toner', icon: 'leaf' },
  { key: 'lip', label: 'Lip Care', icon: 'heart' },
];

export const ingredients = [
  { key: 'essence', label: 'Snail Mucin', icon: 'sparkles', desc: 'Deep barrier repair', category: 'essence' },
  { key: 'cleanser', label: 'Salicylic Acid', icon: 'beaker', desc: 'Acne & pore control', category: 'cleanser' },
  { key: 'serum', label: 'Niacinamide', icon: 'droplet', desc: 'Brighten & clear', category: 'serum' },
  { key: 'toner', label: 'Glycolic Acid', icon: 'leaf', desc: 'Texture refinement', category: 'toner' },
  { key: 'sunscreen', label: 'UV Filters', icon: 'sun', desc: 'Broad spectrum', category: 'sunscreen' },
  { key: 'lip', label: 'Ceramides', icon: 'layers', desc: 'Lip nourishment', category: 'lip' },
];

export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwE3wzA-mrWOotuijuKMacEwsfRh-cRUWdnfrzJ4RgiHN21Jf7oXdqcYav0u3SVPxUB/exec';

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(cat: string): Product[] {
  if (cat === 'all') return products;
  return products.filter(p => p.category === cat);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedProducts
    .map(slug => products.find(p => p.slug === slug))
    .filter(Boolean) as Product[];
}

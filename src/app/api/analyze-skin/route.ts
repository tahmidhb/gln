import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src/lib/dynamic-data.json');

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name') as string || 'Guest';
    const phone = formData.get('phone') as string || 'Unknown';
    const file = formData.get('file') as File;
    const skinTypeQuery = formData.get('skinType') as string || 'Oily';

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save image to public/uploads/skin/
    const ext = path.extname(file.name) || '.png';
    const filename = `skin-${Date.now()}-${Math.floor(Math.random() * 1000)}${ext}`;
    const uploadDir = path.join(process.cwd(), 'public/uploads/skin');

    let relativeUrl = `/uploads/skin/${filename}`;

    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, buffer);
    } catch (writeError) {
      console.warn('Failed to write skin photo to disk (expected on Vercel), falling back to Base64:', writeError);
      const base64 = buffer.toString('base64');
      const mimeType = file.type || 'image/png';
      relativeUrl = `data:${mimeType};base64,${base64}`;
    }

    // Perform simulated AI diagnostics based on suspected skin type
    const skinTypes = ['Dry', 'Oily', 'Combination', 'Sensitive'];
    const finalSkinType = skinTypes.includes(skinTypeQuery) ? skinTypeQuery : 'Combination';
    
    let hydration, sebum, redness, acne;
    if (finalSkinType === 'Oily') {
      hydration = 45 + Math.floor(Math.random() * 10);
      sebum = 75 + Math.floor(Math.random() * 15);
      redness = 25 + Math.floor(Math.random() * 20);
      acne = Math.random() > 0.4 ? 'Mild Acne' : 'Moderate Clogged Pores';
    } else if (finalSkinType === 'Dry') {
      hydration = 25 + Math.floor(Math.random() * 15);
      sebum = 20 + Math.floor(Math.random() * 15);
      redness = 30 + Math.floor(Math.random() * 25);
      acne = 'Dehydrated Flaking';
    } else if (finalSkinType === 'Sensitive') {
      hydration = 35 + Math.floor(Math.random() * 15);
      sebum = 40 + Math.floor(Math.random() * 20);
      redness = 60 + Math.floor(Math.random() * 20);
      acne = 'Barrier Irritation / Erythema';
    } else { // Combination
      hydration = 40 + Math.floor(Math.random() * 15);
      sebum = 55 + Math.floor(Math.random() * 15);
      redness = 20 + Math.floor(Math.random() * 15);
      acne = 'T-Zone Congestion';
    }

    // Determine recommendations
    let recommendedIds: string[] = [];
    if (finalSkinType === 'Oily') {
      recommendedIds = ['PROD-001', 'PROD-005', 'PROD-013'];
    } else if (finalSkinType === 'Dry') {
      recommendedIds = ['PROD-002', 'PROD-009', 'PROD-012'];
    } else if (finalSkinType === 'Sensitive') {
      recommendedIds = ['PROD-004', 'PROD-006', 'PROD-013'];
    } else { // Combination
      recommendedIds = ['PROD-004', 'PROD-005', 'PROD-013'];
    }

    const analysisResult = {
      id: `SA-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      name,
      phone,
      imageUrl: relativeUrl,
      result: {
        skinType: finalSkinType,
        hydration,
        sebum,
        redness,
        concern: acne,
        recommendedIds
      }
    };

    // Save to dynamic-data.json (fail-safe try-catch for Vercel)
    try {
      if (fs.existsSync(dataFilePath)) {
        const data = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));
        if (!data.skinAnalyses) data.skinAnalyses = [];
        data.skinAnalyses.unshift(analysisResult);
        fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
      }
    } catch (dbError) {
      console.warn('Failed to persist skin analysis to database file (expected on Vercel):', dbError);
    }

    return NextResponse.json({ success: true, analysis: analysisResult });
  } catch (error) {
    console.error('Skin analysis failed:', error);
    return NextResponse.json({ error: 'Failed to process skin analysis' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create unique filename
    const ext = path.extname(file.name) || '.png';
    const filename = `upload-${Date.now()}-${Math.floor(Math.random() * 1000)}${ext}`;
    const uploadDir = path.join(process.cwd(), 'public/uploads');

    let relativeUrl = `/uploads/${filename}`;
    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, buffer);
    } catch (writeError) {
      console.warn('Failed to write image to disk (expected on Vercel), falling back to Base64:', writeError);
      const base64 = buffer.toString('base64');
      const mimeType = file.type || 'image/png';
      relativeUrl = `data:${mimeType};base64,${base64}`;
    }
    return NextResponse.json({ success: true, url: relativeUrl });
  } catch (error) {
    console.error('Image upload failed:', error);
    return NextResponse.json({ error: 'Upload process failed' }, { status: 500 });
  }
}

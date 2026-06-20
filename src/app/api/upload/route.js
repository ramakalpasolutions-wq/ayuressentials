import { NextResponse } from 'next/server';
import { uploadToR2, generateKey } from '@/services/r2Storage';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folder = formData.get('folder') || 'uploads';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const key = generateKey(folder, file.name);
    const url = await uploadToR2(buffer, key, file.type);

    return NextResponse.json({ url, key });
  } catch (error) {
    return NextResponse.json(
      { error: 'Upload failed. Ensure R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, and R2_BUCKET_NAME are configured.' },
      { status: 500 }
    );
  }
}

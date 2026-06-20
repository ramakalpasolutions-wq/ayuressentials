import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';

/**
 * Cloudflare R2 is S3-API compatible, so we use the AWS SDK S3 client
 * pointed at the R2 endpoint.
 */
const r2Client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET = process.env.R2_BUCKET_NAME;
const PUBLIC_URL = process.env.R2_PUBLIC_URL;

/**
 * Upload a file buffer to R2 and return its public URL.
 * @param {Buffer} buffer - File contents
 * @param {string} key - Destination path/key, e.g. 'products/ashwagandha-1.jpg'
 * @param {string} contentType - MIME type, e.g. 'image/jpeg'
 */
export async function uploadToR2(buffer, key, contentType) {
  await r2Client.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    })
  );
  return `${PUBLIC_URL}/${key}`;
}

/**
 * Delete a file from R2 by its key.
 */
export async function deleteFromR2(key) {
  await r2Client.send(
    new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key,
    })
  );
}

/**
 * Generate a unique storage key for an upload.
 */
export function generateKey(folder, filename) {
  const ext = filename.split('.').pop();
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  return `${folder}/${unique}.${ext}`;
}

export default r2Client;

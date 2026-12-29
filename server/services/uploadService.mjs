import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { CONFIG } from '../config/env.mjs';

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const DATA_URL_REGEX = /^data:image\/(jpeg|jpg|png|webp|gif);base64,(.+)$/i;

/**
 * Local disk image upload service.
 * Ready to swap for S3 / Cloudinary / Supabase Storage when scaling across instances.
 */
export function saveUploadedImage(dataUrl) {
  const match = DATA_URL_REGEX.exec(String(dataUrl || ''));
  if (!match) {
    throw new Error('Please upload a valid image file (JPG, PNG, WEBP, or GIF).');
  }

  const ext = match[1].toLowerCase() === 'jpg' ? 'jpeg' : match[1].toLowerCase();
  const buffer = Buffer.from(match[2], 'base64');

  if (buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error('Image must be 8 MB or smaller.');
  }

  fs.mkdirSync(CONFIG.paths.uploadsDir, { recursive: true });
  const fileName = `item-${Date.now()}-${crypto.randomBytes(3).toString('hex')}.${ext}`;
  const targetPath = path.join(CONFIG.paths.uploadsDir, fileName);
  fs.writeFileSync(targetPath, buffer);

  return `/media/uploads/${fileName}`;
}

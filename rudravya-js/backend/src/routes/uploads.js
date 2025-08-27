import { Router } from 'express';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { config } from '../config.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

const s3 = new S3Client({
  region: config.aws.region,
  credentials: {
    accessKeyId: config.aws.accessKeyId,
    secretAccessKey: config.aws.secretAccessKey
  }
});

router.get('/presign', authRequired, async (req, res) => {
  const filename = (req.query.filename || '').toString();
  const contentType = (req.query.contentType || 'application/octet-stream').toString();
  if (!filename) return res.status(400).json({ error: 'filename is required' });

  const safeName = filename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
  const key = `uploads/${req.user.id}/${Date.now()}-${safeName}`;

  const command = new PutObjectCommand({
    Bucket: config.aws.bucket,
    Key: key,
    ContentType: contentType,
    ACL: config.aws.publicRead ? 'public-read' : undefined
  });

  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 60 });
  const publicUrl = `https://${config.aws.bucket}.s3.${config.aws.region}.amazonaws.com/${key}`;

  res.json({ uploadUrl, key, publicUrl, contentType });
});

export default router;

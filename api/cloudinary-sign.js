import crypto from 'node:crypto';

/**
 * Vercel Serverless Function to generate a signed Cloudinary upload signature.
 * Requires a valid Firebase Auth ID token in Authorization: Bearer <token>.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers?.authorization || '';
  const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!idToken) {
    return res.status(401).json({ error: 'Administrator authentication token required.' });
  }

  const firebaseApiKey =
    process.env.VITE_FIREBASE_API_KEY ||
    process.env.FIREBASE_WEB_API_KEY ||
    'AIzaSyBm_SnSBA0uC0sMmYcAsd3DdgbjfywsBtY';

  try {
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    const verifyJson = await verifyRes.json();
    const user = verifyJson?.users?.[0];
    if (!verifyRes.ok || !user?.localId || user.disabled) {
      return res.status(401).json({ error: 'Invalid or expired administrator session.' });
    }
  } catch {
    return res.status(502).json({ error: 'Unable to verify administrator session.' });
  }

  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME || process.env.VITE_CLOUDINARY_CLOUD_NAME || 'lp96ggxk';
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!apiKey || !apiSecret) {
    return res.status(501).json({
      error: 'Upload signing credentials are not configured on the server.',
    });
  }

  const timestamp = Math.round(Date.now() / 1000);
  const folder = 'education';

  const rawPublicId = typeof req.body?.publicId === 'string' ? req.body.publicId : '';
  const cleanPublicId = rawPublicId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);

  const paramsToSign = cleanPublicId
    ? { folder, public_id: cleanPublicId, timestamp }
    : { folder, timestamp };

  const sortedQuery = Object.keys(paramsToSign)
    .sort()
    .map((key) => `${key}=${paramsToSign[key]}`)
    .join('&');

  const signature = crypto
    .createHash('sha1')
    .update(`${sortedQuery}${apiSecret}`)
    .digest('hex');

  return res.status(200).json({
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature,
    ...(cleanPublicId ? { publicId: cleanPublicId } : {}),
  });
}

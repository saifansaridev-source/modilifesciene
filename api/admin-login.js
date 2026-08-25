import { signAdminToken } from './lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, password } = req.body || {};

    const expectedEmail = process.env.ADMIN_EMAIL || process.env.ADMIN_ID || 'admin@modilifescience.com';
    const expectedPassword = process.env.ADMIN_PASSWORD || 'admin123';

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Case-insensitive comparison for email, exact match for password
    const emailMatch = email.trim().toLowerCase() === expectedEmail.trim().toLowerCase();
    const passwordMatch = password === expectedPassword;

    if (!emailMatch || !passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = signAdminToken({ role: 'admin', email: expectedEmail });

    // Set cookie
    res.setHeader(
      'Set-Cookie',
      `admin_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}${
        process.env.NODE_ENV === 'production' ? '; Secure' : ''
      }`
    );

    return res.status(200).json({
      ok: true,
      token,
      user: {
        email: expectedEmail,
        role: 'admin',
        name: 'PharmaAdmin'
      }
    });
  } catch (err) {
    console.error('[admin-login] Error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}

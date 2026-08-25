import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'modi_lifescience_super_secret_jwt_key_2026';

export function signAdminToken(payload = { role: 'admin' }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function parseCookies(cookieHeader) {
  if (!cookieHeader) return {};
  return cookieHeader
    .split(';')
    .reduce((res, c) => {
      const [key, val] = c.trim().split('=');
      if (key) res[key] = decodeURIComponent(val || '');
      return res;
    }, {});
}

export function verifyAdminToken(req) {
  try {
    let token = null;

    // Check Authorization header
    const authHeader = req.headers?.authorization || req.headers?.Authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7).trim();
    }

    // Fallback: Check cookie
    if (!token && req.headers?.cookie) {
      const cookies = parseCookies(req.headers.cookie);
      token = cookies.admin_token;
    }

    if (!token) return null;

    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (err) {
    return null;
  }
}

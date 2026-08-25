import { dbConnect } from './lib/mongodb.js';
import Product from './models/Product.js';
import { getDevProducts } from './lib/dev-store.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const conn = await dbConnect();
    if (conn) {
      const products = await Product.find({})
        .sort({ sortOrder: 1, createdAt: -1 })
        .lean();
      return res.status(200).json(products);
    } else {
      // Fallback dev store
      return res.status(200).json(getDevProducts());
    }
  } catch (err) {
    console.error('[api/products] Error fetching products:', err);
    // Graceful fallback to dev products if DB connection has an issue
    return res.status(200).json(getDevProducts());
  }
}

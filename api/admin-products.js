import { verifyAdminToken } from './lib/auth.js';
import { dbConnect } from './lib/mongodb.js';
import Product from './models/Product.js';
import cloudinary from './lib/cloudinary.js';
import { getDevProducts, addDevProduct } from './lib/dev-store.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  if (req.method === 'OPTIONS') return res.status(204).end();

  // Admin authentication check
  const admin = verifyAdminToken(req);
  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized. Admin credentials required.' });
  }

  // GET /api/admin-products - List all products
  if (req.method === 'GET') {
    try {
      const conn = await dbConnect();
      if (conn) {
        const products = await Product.find({})
          .sort({ sortOrder: 1, createdAt: -1 })
          .lean();
        return res.status(200).json(products);
      }
      return res.status(200).json(getDevProducts());
    } catch (err) {
      console.error('[admin-products] GET error:', err);
      return res.status(200).json(getDevProducts());
    }
  }

  // POST /api/admin-products - Create new product
  if (req.method === 'POST') {
    try {
      const {
        name,
        composition,
        category,
        description,
        packSize,
        imageUrl,
        imageBase64,
        isFeatured = false,
        sortOrder = 0,
      } = req.body || {};

      if (!name || !name.trim()) {
        return res.status(400).json({ error: 'Product name is required' });
      }

      if (!category) {
        return res.status(400).json({ error: 'Product category is required' });
      }

      const validCategories = [
        "Tablets",
        "Syrups & Suspensions",
        "Injections",
        "Capsules",
        "Dry Syrup",
        "Gel & Ointment",
        "Oral Solution / Nano Shot",
      ];

      if (!validCategories.includes(category)) {
        return res.status(400).json({
          error: `Invalid category. Must be one of: ${validCategories.join(', ')}`,
        });
      }

      let finalImageUrl = imageUrl || '';
      let finalPublicId = 'img-' + Date.now();

      // Handle Image Upload if base64 provided
      if (imageBase64) {
        if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
          try {
            const uploadRes = await cloudinary.uploader.upload(imageBase64, {
              folder: 'modilifescience/products',
              resource_type: 'auto',
            });
            finalImageUrl = uploadRes.secure_url;
            finalPublicId = uploadRes.public_id;
          } catch (cErr) {
            console.error('[admin-products] Cloudinary upload error:', cErr);
            // If Cloudinary fails, fallback to using base64/placeholder
            finalImageUrl = imageBase64;
          }
        } else {
          // Cloudinary not configured yet: use data URI
          finalImageUrl = imageBase64;
        }
      }

      if (!finalImageUrl) {
        return res.status(400).json({ error: 'Product image is required' });
      }

      const productPayload = {
        name: name.trim(),
        composition: composition ? composition.trim() : '',
        category,
        description: description ? description.trim() : '',
        packSize: packSize ? packSize.trim() : '',
        imageUrl: finalImageUrl,
        imagePublicId: finalPublicId,
        isFeatured: Boolean(isFeatured),
        sortOrder: Number(sortOrder) || 0,
      };

      const conn = await dbConnect();
      if (conn) {
        const createdProduct = await Product.create(productPayload);
        return res.status(201).json(createdProduct);
      } else {
        const devProduct = addDevProduct(productPayload);
        return res.status(201).json(devProduct);
      }
    } catch (err) {
      console.error('[admin-products] POST error:', err);
      return res.status(500).json({ error: err.message || 'Failed to create product' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

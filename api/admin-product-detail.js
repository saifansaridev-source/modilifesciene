import { verifyAdminToken } from './lib/auth.js';
import { dbConnect } from './lib/mongodb.js';
import Product from './models/Product.js';
import cloudinary from './lib/cloudinary.js';
import { updateDevProduct, deleteDevProduct } from './lib/dev-store.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PATCH, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  if (req.method === 'OPTIONS') return res.status(204).end();

  // Admin authentication check
  const admin = verifyAdminToken(req);
  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized. Admin credentials required.' });
  }

  const { id, _id } = req.body || req.query || {};
  const productId = id || _id;

  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  // UPDATE: PATCH or PUT
  if (req.method === 'PATCH' || req.method === 'PUT') {
    try {
      const {
        name,
        composition,
        category,
        description,
        packSize,
        imageUrl,
        imageBase64,
        isFeatured,
        sortOrder,
      } = req.body || {};

      const updates = {};
      if (name !== undefined) updates.name = name.trim();
      if (composition !== undefined) updates.composition = composition.trim();
      if (category !== undefined) updates.category = category;
      if (description !== undefined) updates.description = description.trim();
      if (packSize !== undefined) updates.packSize = packSize.trim();
      if (isFeatured !== undefined) updates.isFeatured = Boolean(isFeatured);
      if (sortOrder !== undefined) updates.sortOrder = Number(sortOrder);

      // If new image uploaded
      if (imageBase64) {
        if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
          try {
            const uploadRes = await cloudinary.uploader.upload(imageBase64, {
              folder: 'modilifescience/products',
              resource_type: 'auto',
            });
            updates.imageUrl = uploadRes.secure_url;
            updates.imagePublicId = uploadRes.public_id;
          } catch (cErr) {
            console.error('[admin-product-detail] Cloudinary update upload error:', cErr);
            updates.imageUrl = imageBase64;
          }
        } else {
          updates.imageUrl = imageBase64;
        }
      } else if (imageUrl !== undefined) {
        updates.imageUrl = imageUrl;
      }

      const conn = await dbConnect();
      if (conn) {
        const updated = await Product.findByIdAndUpdate(productId, updates, { new: true });
        if (!updated) {
          return res.status(404).json({ error: 'Product not found' });
        }
        return res.status(200).json(updated);
      } else {
        const updatedDev = updateDevProduct(productId, updates);
        if (!updatedDev) {
          return res.status(404).json({ error: 'Product not found' });
        }
        return res.status(200).json(updatedDev);
      }
    } catch (err) {
      console.error('[admin-product-detail] Update error:', err);
      return res.status(500).json({ error: err.message || 'Failed to update product' });
    }
  }

  // DELETE: DELETE
  if (req.method === 'DELETE') {
    try {
      let imagePublicId = req.body?.imagePublicId;

      const conn = await dbConnect();
      if (conn) {
        const product = await Product.findById(productId);
        if (product) {
          imagePublicId = product.imagePublicId || imagePublicId;
          await Product.findByIdAndDelete(productId);
        }
      } else {
        deleteDevProduct(productId);
      }

      // Destroy from Cloudinary if publicId exists
      if (
        imagePublicId &&
        !imagePublicId.startsWith('local-') &&
        process.env.CLOUDINARY_CLOUD_NAME &&
        process.env.CLOUDINARY_API_KEY
      ) {
        try {
          await cloudinary.uploader.destroy(imagePublicId);
        } catch (cErr) {
          console.warn('[admin-product-detail] Cloudinary delete warning:', cErr.message);
        }
      }

      return res.status(200).json({ ok: true, message: 'Product deleted successfully' });
    } catch (err) {
      console.error('[admin-product-detail] Delete error:', err);
      return res.status(500).json({ error: err.message || 'Failed to delete product' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

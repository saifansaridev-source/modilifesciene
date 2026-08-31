import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { 
  Package, Plus, UploadCloud, Search, Filter, Edit3, Trash2, 
  X, Check, AlertCircle, Sparkles, Image as ImageIcon, CheckCircle2,
  RefreshCw, Layers, Eye
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface ProductItem {
  _id?: string;
  id?: string;
  name: string;
  composition: string;
  category: string;
  description: string;
  packSize: string;
  imageUrl: string;
  imagePublicId?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  createdAt?: string;
}

const CATEGORIES = [
  "Tablets",
  "Syrups & Suspensions",
  "Injections",
  "Capsules",
  "Dry Syrup",
  "Gel & Ointment",
  "Oral Solution / Nano Shot",
];

export default function AdminProducts() {
  const { token } = useAuth();

  // State
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Upload form state
  const [formName, setFormName] = useState('');
  const [formComposition, setFormComposition] = useState('');
  const [formCategory, setFormCategory] = useState(CATEGORIES[0]);
  const [formPackSize, setFormPackSize] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formSortOrder, setFormSortOrder] = useState(0);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Edit modal state
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [editImagePreview, setEditImagePreview] = useState<string>('');
  const [editImageFile, setEditImageFile] = useState<File | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete modal state
  const [deletingProduct, setDeletingProduct] = useState<ProductItem | null>(null);
  const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin-products', {
        headers: {
          'Authorization': `Bearer ${token || localStorage.getItem('modi_admin_token') || ''}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } else {
        toast.error('Failed to load products');
      }
    } catch (err: any) {
      console.error('Fetch products error:', err);
      toast.error('Could not connect to products API');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Dropzone configuration for new product
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setFormErrors(prev => ({ ...prev, image: '' }));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
  });

  // Dropzone for edit modal
  const onEditDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setEditImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const {
    getRootProps: getEditRootProps,
    getInputProps: getEditInputProps,
    isDragActive: isEditDragActive
  } = useDropzone({
    onDrop: onEditDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
  });

  // Form Validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formName.trim()) errors.name = 'Product name is required';
    if (!formComposition.trim()) errors.composition = 'Composition is required';
    if (!formCategory) errors.category = 'Category is required';
    if (!formPackSize.trim()) errors.packSize = 'Pack size is required';
    if (!imagePreview) errors.image = 'Product image is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit new product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        name: formName.trim(),
        composition: formComposition.trim(),
        category: formCategory,
        packSize: formPackSize.trim(),
        description: formDescription.trim(),
        imageBase64: imagePreview,
        isFeatured: formFeatured,
        sortOrder: Number(formSortOrder) || (products.length + 1),
      };

      const res = await fetch('/api/admin-products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token || localStorage.getItem('modi_admin_token') || ''}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to upload product');
      }

      toast.success(`${payload.name} added to catalog!`, {
        icon: '✨',
        style: {
          borderRadius: '10px',
          background: '#064e3b',
          color: '#fff',
        },
      });

      // Optimistic addition
      setProducts(prev => [result, ...prev]);

      // Reset form
      setFormName('');
      setFormComposition('');
      setFormCategory(CATEGORIES[0]);
      setFormPackSize('');
      setFormDescription('');
      setFormFeatured(false);
      setFormSortOrder(0);
      setImageFile(null);
      setImagePreview('');
      setFormErrors({});

    } catch (err: any) {
      console.error('Submit error:', err);
      toast.error(err.message || 'Error saving product');
    } finally {
      setSubmitting(false);
    }
  };

  // Save edited product
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      setSavingEdit(true);
      const prodId = editingProduct._id || editingProduct.id;

      const payload: any = {
        id: prodId,
        name: editingProduct.name,
        composition: editingProduct.composition,
        category: editingProduct.category,
        packSize: editingProduct.packSize,
        description: editingProduct.description,
        isFeatured: editingProduct.isFeatured,
        sortOrder: editingProduct.sortOrder,
      };

      if (editImagePreview && editImagePreview !== editingProduct.imageUrl) {
        payload.imageBase64 = editImagePreview;
      }

      const res = await fetch('/api/admin-product-detail', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token || localStorage.getItem('modi_admin_token') || ''}`,
        },
        body: JSON.stringify(payload),
      });

      const updated = await res.json();

      if (!res.ok) {
        throw new Error(updated.error || 'Failed to update product');
      }

      setProducts(prev => prev.map(p => (p._id === prodId || p.id === prodId ? updated : p)));
      toast.success('Product updated successfully!');
      setEditingProduct(null);
      setEditImagePreview('');
      setEditImageFile(null);
    } catch (err: any) {
      toast.error(err.message || 'Failed to update product');
    } finally {
      setSavingEdit(false);
    }
  };

  // Delete product confirmation
  const handleConfirmDelete = async () => {
    if (!deletingProduct) return;

    try {
      setConfirmDeleteLoading(true);
      const prodId = deletingProduct._id || deletingProduct.id;

      const res = await fetch('/api/admin-product-detail', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token || localStorage.getItem('modi_admin_token') || ''}`,
        },
        body: JSON.stringify({
          id: prodId,
          imagePublicId: deletingProduct.imagePublicId,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to delete');
      }

      setProducts(prev => prev.filter(p => p._id !== prodId && p.id !== prodId));
      toast.success(`"${deletingProduct.name}" removed from catalog`);
      setDeletingProduct(null);
    } catch (err: any) {
      toast.error(err.message || 'Error deleting product');
    } finally {
      setConfirmDeleteLoading(false);
    }
  };

  // Filter products
  const filteredProducts = products.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = !search || 
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.composition.toLowerCase().includes(search.toLowerCase()) ||
      item.packSize.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#2E3092] text-white shadow-md shadow-[#2E3092]/20">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Product Catalogue Manager</h1>
              <p className="text-sm text-slate-500 font-normal">
                Upload product visuals, manage compositions, and synchronize live with the public catalogue.
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchProducts()}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#2E3092]' : ''}`} />
            Refresh
          </button>
          <div className="px-3.5 py-2 text-xs font-semibold bg-[#EEF0FB] text-[#2E3092] rounded-lg border border-[#2E3092]/15 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>{products.length} Products Live</span>
          </div>
        </div>
      </div>

      {/* Upload Zone & Form Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <div className="px-6 py-4 bg-gradient-to-r from-[#0E1033] to-[#1E2065] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#39B54A]" />
            <h2 className="font-semibold text-base">Add New Product to Live Catalogue</h2>
          </div>
          <span className="text-xs text-slate-300 font-mono">Cloudinary + Atlas Sync</span>
        </div>

        <form onSubmit={handleAddProduct} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Drag & Drop Dropzone */}
            <div className="lg:col-span-5 flex flex-col">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Product Image (Drag & Drop) <span className="text-red-500">*</span>
              </label>

              <div
                {...getRootProps()}
                className={`flex-1 min-h-[260px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer relative overflow-hidden group ${
                  isDragActive
                    ? 'border-[#39B54A] bg-[#EDF8EE]/50 scale-[0.99] shadow-inner'
                    : imagePreview
                    ? 'border-[#29ABE2] bg-slate-50'
                    : 'border-slate-300 hover:border-[#2E3092] hover:bg-[#EEF0FB]/30'
                }`}
              >
                <input {...getInputProps()} />

                {imagePreview ? (
                  <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <img
                      src={imagePreview}
                      alt="Upload Preview"
                      className="max-h-48 object-contain rounded-lg shadow-sm"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex flex-col items-center justify-center text-white">
                      <UploadCloud className="w-8 h-8 mb-1" />
                      <span className="text-xs font-medium">Click or drag to replace image</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#EEF0FB] text-[#2E3092] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <UploadCloud className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {isDragActive ? 'Drop product image here...' : 'Click or Drag & Drop Product Image'}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        PNG, JPG, WEBP up to 10MB (Packshot / Bottle / Box)
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-[11px] font-medium text-slate-600">
                      Browse Files
                    </span>
                  </div>
                )}
              </div>
              {formErrors.image && (
                <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {formErrors.image}
                </p>
              )}
            </div>

            {/* Right: Product Metadata Inputs */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Product Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => {
                    setFormName(e.target.value);
                    if (formErrors.name) setFormErrors(prev => ({ ...prev, name: '' }));
                  }}
                  placeholder="e.g., Modfer, Dipzox SP, UT-MOD"
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all ${
                    formErrors.name ? 'border-red-400 ring-1 ring-red-300' : 'border-slate-300'
                  }`}
                />
                {formErrors.name && (
                  <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>
                )}
              </div>

              {/* Composition */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Active Composition / Formulation <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formComposition}
                  onChange={(e) => {
                    setFormComposition(e.target.value);
                    if (formErrors.composition) setFormErrors(prev => ({ ...prev, composition: '' }));
                  }}
                  placeholder="e.g., Ferrous Ascorbate & Folic Acid Suspension IP"
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all ${
                    formErrors.composition ? 'border-red-400 ring-1 ring-red-300' : 'border-slate-300'
                  }`}
                />
                {formErrors.composition && (
                  <p className="text-xs text-red-500 mt-1">{formErrors.composition}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pack Size */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Pack Size <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formPackSize}
                  onChange={(e) => {
                    setFormPackSize(e.target.value);
                    if (formErrors.packSize) setFormErrors(prev => ({ ...prev, packSize: '' }));
                  }}
                  placeholder="e.g., 200ml, 10x10 Tablets"
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all ${
                    formErrors.packSize ? 'border-red-400 ring-1 ring-red-300' : 'border-slate-300'
                  }`}
                />
                {formErrors.packSize && (
                  <p className="text-xs text-red-500 mt-1">{formErrors.packSize}</p>
                )}
              </div>

              {/* Description */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Indications & Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Key therapeutic benefits, indications, dosage guidance..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all resize-none"
                />
              </div>

              {/* Featured toggle & Sort Order */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="formFeatured"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="w-4 h-4 text-[#2E3092] rounded border-slate-300 focus:ring-[#2E3092]"
                />
                <label htmlFor="formFeatured" className="text-xs font-medium text-slate-700 cursor-pointer">
                  Feature in Home / Highlights
                </label>
              </div>

              <div className="flex items-center justify-end">
                <span className="text-xs text-slate-500 mr-2">Sort Priority:</span>
                <input
                  type="number"
                  value={formSortOrder}
                  onChange={(e) => setFormSortOrder(Number(e.target.value))}
                  className="w-20 px-2 py-1 text-xs border border-slate-300 rounded-lg text-center"
                />
              </div>
            </div>
          </div>

          {/* Submit Action Bar */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setFormName('');
                setFormComposition('');
                setFormPackSize('');
                setFormDescription('');
                setImagePreview('');
                setImageFile(null);
                setFormErrors({});
              }}
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors"
            >
              Clear Form
            </button>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#2E3092] to-[#29ABE2] hover:from-[#1F2066] hover:to-[#1988B8] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#2E3092]/20 disabled:opacity-50 transition-all cursor-pointer"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Uploading & Publishing...</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Upload & Add Product</span>
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Catalogue Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, composition..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:bg-white transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#2E3092] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All ({products.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = products.filter(p => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#2E3092] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat} {count > 0 && `(${count})`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      <div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-slate-200 animate-pulse space-y-3">
                <div className="h-44 bg-slate-200 rounded-xl" />
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
                <div className="h-8 bg-slate-100 rounded-lg mt-2" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <div className="w-16 h-16 rounded-full bg-[#EEF0FB] text-[#2E3092] flex items-center justify-center mx-auto mb-3">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">No products found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-4">
              {search || selectedCategory !== 'All' 
                ? 'Try adjusting your search query or category filter.' 
                : 'Your catalogue is currently empty. Use the form above to add your first product.'}
            </p>
            {(search || selectedCategory !== 'All') && (
              <button
                onClick={() => { setSearch(''); setSelectedCategory('All'); }}
                className="text-xs font-semibold text-[#2E3092] hover:text-[#29ABE2]"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredProducts.map((prod) => {
                const prodId = prod._id || prod.id || '';
                return (
                  <motion.div
                    layout
                    key={prodId}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-[#29ABE2] hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    {/* Image Container */}
                    <div className="relative h-48 bg-gradient-to-b from-slate-50 to-slate-100 flex items-center justify-center p-4 overflow-hidden">
                      <img
                        src={prod.imageUrl}
                        alt={prod.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        onError={(e: any) => {
                          e.target.src = '/images/products.jpg';
                        }}
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-md text-[#2E3092] shadow-sm border border-slate-100">
                        {prod.category}
                      </span>
                      {prod.isFeatured && (
                        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#39B54A] text-white shadow-sm flex items-center gap-1">
                          ★ Featured
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-slate-900 text-base leading-tight line-clamp-1">
                            {prod.name}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 font-medium line-clamp-2" title={prod.composition}>
                          {prod.composition}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {prod.packSize}
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingProduct(prod);
                              setEditImagePreview(prod.imageUrl);
                            }}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-[#2E3092] hover:bg-[#EEF0FB] transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeletingProduct(prod)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* EDIT MODAL */}
      <AnimatePresence>
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200"
            >
              <div className="px-6 py-4 bg-[#0E1033] text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-[#29ABE2]" />
                  <h3 className="font-bold text-sm">Edit Product: {editingProduct.name}</h3>
                </div>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Image edit dropzone */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">
                      Product Image
                    </label>
                    <div
                      {...getEditRootProps()}
                      className={`h-36 border-2 border-dashed rounded-xl flex items-center justify-center p-2 text-center cursor-pointer transition-all ${
                        isEditDragActive ? 'border-[#39B54A] bg-[#EDF8EE]' : 'border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <input {...getEditInputProps()} />
                      {editImagePreview ? (
                        <div className="flex items-center gap-4">
                          <img src={editImagePreview} alt="" className="h-28 object-contain rounded" />
                          <div className="text-left text-xs text-slate-500">
                            <p className="font-semibold text-slate-800">Click to change image</p>
                            <p>PNG, JPG, WEBP</p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">Drop new image or click to upload</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Product Name</label>
                    <input
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#29ABE2] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                    <select
                      value={editingProduct.category}
                      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#29ABE2] outline-none"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Active Composition</label>
                    <input
                      type="text"
                      value={editingProduct.composition}
                      onChange={(e) => setEditingProduct({ ...editingProduct, composition: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#29ABE2] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Pack Size</label>
                    <input
                      type="text"
                      value={editingProduct.packSize}
                      onChange={(e) => setEditingProduct({ ...editingProduct, packSize: e.target.value })}
                      required
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#29ABE2] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Sort Priority</label>
                    <input
                      type="number"
                      value={editingProduct.sortOrder ?? 0}
                      onChange={(e) => setEditingProduct({ ...editingProduct, sortOrder: Number(e.target.value) })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#29ABE2] outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={editingProduct.description || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#29ABE2] outline-none resize-none"
                    />
                  </div>

                  <div className="sm:col-span-2 flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="editFeatured"
                      checked={Boolean(editingProduct.isFeatured)}
                      onChange={(e) => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-[#2E3092] rounded"
                    />
                    <label htmlFor="editFeatured" className="text-xs font-medium text-slate-700 cursor-pointer">
                      Feature product in highlights
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingEdit}
                    className="px-5 py-2 bg-[#2E3092] hover:bg-[#1F2066] text-white rounded-lg text-xs font-semibold disabled:opacity-50 flex items-center gap-1.5 shadow-md shadow-[#2E3092]/20"
                  >
                    {savingEdit ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {deletingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Delete Product?</h3>
              <p className="text-sm text-slate-600 mb-6">
                Are you sure you want to permanently remove <strong className="text-slate-900">{deletingProduct.name}</strong> from the database and Cloudinary storage?
              </p>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setDeletingProduct(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={confirmDeleteLoading}
                  onClick={handleConfirmDelete}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold shadow-md shadow-red-600/20 disabled:opacity-50 flex items-center gap-1.5"
                >
                  {confirmDeleteLoading ? 'Deleting...' : 'Yes, Delete Product'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

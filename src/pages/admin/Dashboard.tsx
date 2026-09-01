import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, Layers, Sparkles, Plus, ExternalLink, 
  RefreshCw, CheckCircle2, TrendingUp, Filter, Eye, Edit3
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface ProductItem {
  _id?: string;
  id?: string;
  name: string;
  composition: string;
  category: string;
  packSize: string;
  imageUrl: string;
  isFeatured?: boolean;
  createdAt?: string;
}

const ALL_CATEGORIES = [
  "Tablets",
  "Syrups & Suspensions",
  "Injections",
  "Capsules",
  "Dry Syrup",
  "Gel & Ointment",
  "Oral Solution / Nano Shot",
];

export default function Dashboard() {
  const { token } = useAuth();
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetch('/api/admin-products', {
        headers: {
          'Authorization': `Bearer ${token || localStorage.getItem('modi_admin_token') || ''}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } else {
        // Fallback to public products endpoint if needed
        const pubRes = await fetch('/api/products');
        if (pubRes.ok) {
          const pubData = await pubRes.json();
          setProducts(Array.isArray(pubData) ? pubData : []);
        }
      }
    } catch (err: any) {
      console.error('Dashboard fetch error:', err);
      setError('Could not load live product data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalProducts = products.length;
  const featuredCount = products.filter(p => p.isFeatured).length;
  
  // Category counts
  const categoryCounts = ALL_CATEGORIES.map(cat => ({
    name: cat,
    count: products.filter(p => p.category === cat).length,
  }));

  const activeCategoriesCount = categoryCounts.filter(c => c.count > 0).length;

  const kpis = [
    { 
      title: "Total Catalogue Products", 
      value: totalProducts, 
      subtext: "Published & synced",
      icon: Package, 
      color: "text-[#2E3092]", 
      bg: "bg-[#EEF0FB] border-[#2E3092]/15" 
    },
    { 
      title: "Active Categories", 
      value: `${activeCategoriesCount} / ${ALL_CATEGORIES.length}`, 
      subtext: "Dosage forms available",
      icon: Layers, 
      color: "text-[#29ABE2]", 
      bg: "bg-[#E8F6FC] border-[#29ABE2]/15" 
    },
    { 
      title: "Featured Formulations", 
      value: featuredCount, 
      subtext: "Highlighted on public pages",
      icon: Sparkles, 
      color: "text-[#39B54A]", 
      bg: "bg-[#EDF8EE] border-[#39B54A]/15" 
    },
    { 
      title: "Quality Compliance", 
      value: "100%", 
      subtext: "GMP & ISO Partner Standards",
      icon: CheckCircle2, 
      color: "text-[#ED1C24]", 
      bg: "bg-[#FDF0F1] border-[#ED1C24]/15" 
    },
  ];

  const recentProducts = products.slice(0, 6);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Catalogue Overview</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time status of MODI LIFESCIENCE pharmaceutical product offerings and category distribution.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#2E3092]' : ''}`} />
            Refresh Data
          </button>
          <Link
            to="/admin/products"
            className="flex items-center gap-1.5 px-4 py-2 bg-[#2E3092] hover:bg-[#1F2066] text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Product
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-xl text-xs font-medium">
          ⚠️ {error}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-center gap-4">
              <div className={`p-3.5 rounded-xl border ${kpi.bg} ${kpi.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{kpi.title}</p>
                <p className="text-2xl font-black text-slate-900 mt-0.5">{loading ? '-' : kpi.value}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{kpi.subtext}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Category Breakdown & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Category Breakdown (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">Formulations by Category</h2>
              <p className="text-xs text-slate-500">Distribution across all 7 dosage categories</p>
            </div>
            <Link to="/admin/products" className="text-xs font-semibold text-[#2E3092] hover:text-[#29ABE2]">
              Manage All →
            </Link>
          </div>

          <div className="space-y-4">
            {categoryCounts.map((cat, idx) => {
              const percent = totalProducts > 0 ? Math.round((cat.count / totalProducts) * 100) : 0;
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">{cat.name}</span>
                    <span className="font-medium text-slate-500">
                      {cat.count} {cat.count === 1 ? 'Product' : 'Products'} ({percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${percent}%`, background: 'linear-gradient(90deg, #2E3092 0%, #29ABE2 100%)' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions & Live Links (1 col) */}
        <div className="space-y-4 flex flex-col justify-between">
          <div className="bg-gradient-to-br from-[#0E1033] to-[#1E2065] text-white rounded-2xl p-6 shadow-md space-y-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#39B54A] bg-[#39B54A]/10 px-2.5 py-1 rounded-md border border-[#39B54A]/20">
                Quick Action
              </span>
              <h3 className="text-lg font-extrabold mt-2.5">Add New Product</h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-1">
                Upload packaging visuals, enter active compositions, and synchronize instantly with the public catalogue.
              </p>
            </div>
            <Link
              to="/admin/products"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#ED1C24] hover:bg-[#C41219] text-white font-bold rounded-xl text-xs transition-colors shadow-md shadow-[#ED1C24]/20"
            >
              <Plus className="w-4 h-4" /> Open Product Manager
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Live Website Shortcuts</h3>
            <div className="space-y-2">
              <Link
                to="/products"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-[#EEF0FB] text-xs font-semibold text-slate-700 hover:text-[#2E3092] transition-colors border border-slate-100"
              >
                <span>Public Products Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-[#EEF0FB] text-xs font-semibold text-slate-700 hover:text-[#2E3092] transition-colors border border-slate-100"
              >
                <span>Public Homepage</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recently Synced Products Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Formulations</h2>
            <p className="text-xs text-slate-500">Live catalogue entries available to visitors</p>
          </div>
          <Link
            to="/admin/products"
            className="text-xs font-semibold text-[#2E3092] hover:text-[#29ABE2] flex items-center gap-1"
          >
            View All ({totalProducts}) →
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading live catalogue...</div>
        ) : recentProducts.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">No products uploaded yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3 font-bold">Product</th>
                  <th className="px-5 py-3 font-bold">Composition</th>
                  <th className="px-5 py-3 font-bold">Category</th>
                  <th className="px-5 py-3 font-bold">Pack Size</th>
                  <th className="px-5 py-3 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentProducts.map((prod, i) => {
                  const prodId = prod._id || prod.id || i;
                  return (
                    <tr key={prodId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 p-1 flex items-center justify-center flex-shrink-0 border border-slate-200 overflow-hidden">
                            <img
                              src={prod.imageUrl}
                              alt={prod.name}
                              className="max-h-full max-w-full object-contain"
                              onError={(e: any) => { e.target.src = '/images/products.jpg'; }}
                            />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-xs">{prod.name}</p>
                            {prod.isFeatured && (
                              <span className="text-[9px] font-extrabold text-[#39B54A]">★ Featured</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 max-w-xs truncate" title={prod.composition}>
                        {prod.composition}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF0FB] text-[#2E3092] border border-[#2E3092]/15">
                          {prod.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-700">
                        {prod.packSize}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Link
                          to="/admin/products"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E3092] hover:text-[#29ABE2]"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

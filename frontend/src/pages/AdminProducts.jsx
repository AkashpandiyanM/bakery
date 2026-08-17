import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPlus, FaEdit, FaTrash, FaSave, FaTimes, FaSearch, FaBoxOpen,
} from 'react-icons/fa';
import api from '../utils/api';

const EMPTY_FORM = {
  name: '', slug: '', description: '', price: '', salePrice: '',
  stock: '', imageUrl: '', category: '', tags: '',
};

const slugify = (str) =>
  str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleting, setDeleting] = useState(null);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories'),
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setEditId(null);
    setShowForm(true);
    setError('');
  };

  const openEdit = (product) => {
    setForm({
      name: product.name || '',
      slug: product.slug || '',
      description: product.description || '',
      price: product.price || '',
      salePrice: product.salePrice || '',
      stock: product.stock || '',
      imageUrl: product.images?.[0]?.url || '',
      category: product.category?._id || product.category || '',
      tags: (product.tags || []).join(', '),
    });
    setEditId(product._id);
    setShowForm(true);
    setError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'name' && !editId ? { slug: slugify(value) } : {}),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        name: form.name,
        slug: form.slug || slugify(form.name),
        description: form.description,
        price: Number(form.price),
        salePrice: form.salePrice ? Number(form.salePrice) : undefined,
        stock: Number(form.stock),
        category: form.category,
        images: form.imageUrl ? [{ url: form.imageUrl }] : [],
        tags: form.tags ? form.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      };

      if (editId) {
        const res = await api.put(`/products/${editId}`, payload);
        setProducts((prev) => prev.map((p) => (p._id === editId ? res.data : p)));
        setSuccess('Product updated successfully!');
      } else {
        const res = await api.post('/products', payload);
        setProducts((prev) => [res.data, ...prev]);
        setSuccess('Product added successfully!');
      }
      setShowForm(false);
      setEditId(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
      setTimeout(() => setSuccess(''), 4000);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    setDeleting(id);
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setSuccess('Product deleted.');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete product');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category?.name || '').toLowerCase().includes(search.toLowerCase())
  );

  const inputClass =
    'w-full rounded-xl border border-amber-200 bg-amber-50/50 py-2.5 px-4 text-sm text-amber-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 dark:border-amber-800 dark:bg-amber-900/10 dark:text-amber-100 dark:placeholder-amber-600/40';

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-amber-900 dark:text-amber-100">
            🍰 Manage Products
          </h1>
          <p className="text-sm text-amber-700/60 dark:text-amber-400/60">
            {products.length} products in store
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin" className="rounded-full border border-amber-200 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300 transition">
            ← Dashboard
          </Link>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:scale-105"
          >
            <FaPlus /> Add Product
          </button>
        </div>
      </div>

      {success && (
        <div className="rounded-xl border border-green-400/30 bg-green-50 px-4 py-3 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-300">
          ✅ {success}
        </div>
      )}
      {error && !showForm && (
        <div className="rounded-xl border border-red-400/30 bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-300">
          ⚠️ {error}
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-lg dark:border-amber-800 dark:bg-[#1f1a14]">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-amber-900 dark:text-amber-100">
              {editId ? '✏️ Edit Product' : '➕ Add New Product'}
            </h2>
            <button onClick={() => { setShowForm(false); setError(''); }} className="rounded-full p-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20">
              <FaTimes />
            </button>
          </div>
          {error && (
            <div className="mb-4 rounded-xl border border-red-400/30 bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-300">
              ⚠️ {error}
            </div>
          )}
          <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Product Name *</label>
              <input name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Chocolate Truffle Cake" className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Slug</label>
              <input name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated" className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Category *</label>
              <select name="category" required value={form.category} onChange={handleChange} className={inputClass}>
                <option value="">Select category...</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Price (₹) *</label>
              <input type="number" name="price" required min="0" value={form.price} onChange={handleChange} placeholder="499" className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Sale Price (₹)</label>
              <input type="number" name="salePrice" min="0" value={form.salePrice} onChange={handleChange} placeholder="399 (optional)" className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Stock</label>
              <input type="number" name="stock" min="0" value={form.stock} onChange={handleChange} placeholder="20" className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Image URL</label>
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Description *</label>
              <textarea name="description" required rows={3} value={form.description} onChange={handleChange} placeholder="Describe this product..." className={`${inputClass} resize-none`} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-amber-700/60 dark:text-amber-400/60">Tags (comma separated)</label>
              <input name="tags" value={form.tags} onChange={handleChange} placeholder="birthday, chocolate, bestseller" className={inputClass} />
            </div>
            <div className="sm:col-span-2 flex gap-3 justify-end">
              <button type="button" onClick={() => { setShowForm(false); setError(''); }} className="rounded-xl border border-amber-200 px-5 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300 transition">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-bold text-white shadow transition hover:scale-[1.02] disabled:opacity-60">
                {saving ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : <FaSave />}
                {saving ? 'Saving...' : editId ? 'Update Product' : 'Add Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product Table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <FaBoxOpen className="text-5xl text-amber-300/50" />
          <p className="text-amber-700/50 dark:text-amber-400/50">
            {search ? 'No products found matching your search' : 'No products yet. Add your first product!'}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm dark:border-amber-900/30 dark:bg-[#1f1a14]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-amber-50 dark:divide-amber-900/30">
              <thead className="bg-amber-50/80 dark:bg-amber-900/20">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Product</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Category</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Price</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Stock</th>
                  <th className="px-5 py-3 text-right text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-50 dark:divide-amber-900/20">
                {filtered.map((product) => (
                  <tr key={product._id} className="transition hover:bg-amber-50/50 dark:hover:bg-amber-900/10">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-amber-100 dark:border-amber-800">
                          {product.images?.[0]?.url ? (
                            <img src={product.images[0].url} alt={product.name} className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-amber-50 dark:bg-amber-900/20">
                              <FaBoxOpen className="text-amber-300" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-amber-900 dark:text-amber-100">{product.name}</p>
                          <p className="max-w-[200px] truncate text-xs text-amber-600/60 dark:text-amber-400/60">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-amber-700/80 dark:text-amber-300/80">
                      {product.category?.name || '—'}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-amber-700 dark:text-amber-300">₹{product.price}</p>
                      {product.salePrice && (
                        <p className="text-xs text-green-600 dark:text-green-400">Sale: ₹{product.salePrice}</p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        product.stock > 10
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300'
                          : product.stock > 0
                          ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300'
                          : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                      }`}>
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEdit(product)}
                          className="rounded-full border border-amber-200 p-2 text-amber-600 transition hover:bg-amber-50 hover:text-amber-800 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-900/20"
                        >
                          <FaEdit className="text-xs" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          disabled={deleting === product._id}
                          className="rounded-full border border-red-200 p-2 text-red-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:border-red-800 dark:hover:bg-red-900/20"
                        >
                          {deleting === product._id ? (
                            <span className="block h-3 w-3 animate-spin rounded-full border-2 border-red-400 border-t-transparent" />
                          ) : (
                            <FaTrash className="text-xs" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminProducts;

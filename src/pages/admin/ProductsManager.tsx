import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Product } from '../../context/CartContext';
import { Plus, Edit2, Trash2, X, Image as ImageIcon, Video, Link as LinkIcon, Search } from 'lucide-react';

export default function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    image: '', // Base64 or URL
    video_link: '',
    timerMinutes: ''
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchApi('/products');
      setProducts(data);
    } catch (err) {
      console.error('Failed to load products', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const productData = {
      name: formData.name,
      price: Number(formData.price),
      description: formData.description,
      category: formData.category,
      image: formData.image || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400',
      video_link: formData.video_link,
      timerMinutes: formData.timerMinutes ? Number(formData.timerMinutes) : undefined
    };

    try {
      if (editingProduct) {
        await fetchApi(`/products/${editingProduct.id}`, {
          method: 'PUT',
          body: JSON.stringify(productData)
        });
      } else {
        await fetchApi('/products', {
          method: 'POST',
          body: JSON.stringify(productData)
        });
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  const editProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category || '',
      image: product.image,
      video_link: product.video_link || '',
      timerMinutes: product.timerMinutes ? product.timerMinutes.toString() : ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    // bypass window.confirm to avoid iframe blocking
    try {
      await fetchApi(`/products/${id}`, { method: 'DELETE' });
      loadProducts();
    } catch (e) {
      console.error('Failed to delete product', e);
    }
  };

  const openNewModal = () => {
    setEditingProduct(null);
    setFormData({ name: '', price: '', description: '', category: '', image: '', video_link: '', timerMinutes: '' });
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Products</h2>
          <p className="text-slate-500 mt-1">Manage your catalog, add new fragrances, and edit details</p>
        </div>
        <button 
          onClick={openNewModal}
          className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-bold shadow-md flex items-center transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center mb-6 max-w-md">
        <Search className="w-5 h-5 text-slate-400 mr-3" />
        <input 
          type="text" 
          placeholder="Search products..." 
          className="w-full bg-transparent outline-none text-slate-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Product List */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
              <tr>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Media</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-4">
                      <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <div className="font-bold text-slate-800">{product.name}</div>
                        <div className="text-sm text-slate-500 truncate max-w-[200px]">{product.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-bold text-blue-900">
                    ₦{product.price.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-slate-600">
                    {product.category || <span className="text-slate-400 italic">Uncategorized</span>}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                       <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg" title="Image Added">
                         <ImageIcon className="w-4 h-4" />
                       </span>
                       {product.video_link && (
                         <span className="p-1.5 bg-purple-50 text-purple-600 rounded-lg" title="Video Present">
                           <Video className="w-4 h-4" />
                         </span>
                       )}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-end space-x-3">
                      <button onClick={() => editProduct(product)} className="text-slate-400 hover:text-blue-600 transition-colors">
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button onClick={() => handleDelete(product.id!)} className="text-slate-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex py-10 items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-full overflow-y-auto p-8 relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="text-2xl font-bold text-slate-800 mb-6 font-sans">
              {editingProduct ? 'Edit Product Form' : 'Add New Product'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Price (₦)</label>
                  <input type="number" name="price" required min="0" value={formData.price} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none bg-white">
                  <option value="">Select Category...</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Unisex">Unisex</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <textarea name="description" required rows={3} value={formData.description} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none resize-none"></textarea>
              </div>

              {/* Media Section */}
              <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center"><ImageIcon className="w-5 h-5 mr-2"/> Media</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Upload Image</label>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    {formData.image && (
                       <img src={formData.image} alt="Preview" className="h-20 mt-3 rounded-xl object-cover" />
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center"><Video className="w-4 h-4 mr-1 text-slate-500"/> Video Upload</label>
                    <input type="file" accept="video/*" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setFormData({ ...formData, video_link: reader.result as string });
                        };
                        reader.readAsDataURL(file);
                      }
                    }} className="w-full text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" />
                  </div>
                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-slate-200"></div>
                    <span className="flex-shrink-0 mx-4 text-slate-400 text-xs font-semibold uppercase">Or use Video Link</span>
                    <div className="flex-grow border-t border-slate-200"></div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center"><LinkIcon className="w-4 h-4 mr-1 text-slate-500"/> Video URL (optional) </label>
                    <input type="url" name="video_link" placeholder="https://youtube.com/..." value={formData.video_link} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none" />
                    {formData.video_link && formData.video_link.startsWith('data:video') && (
                       <div className="mt-2 text-xs text-green-600 font-medium">Video file uploaded directly.</div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Timer Countdown (Minutes, optional)</label>
                <input type="number" name="timerMinutes" min="1" value={formData.timerMinutes} onChange={handleInputChange} placeholder="e.g. 60" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 outline-none" />
              </div>

              <div className="pt-4 flex justify-end space-x-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="px-8 py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl shadow-lg transition-transform hover:-translate-y-0.5">
                  {loading ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

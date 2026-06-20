import React, { useState } from 'react';
import supabase from '../lib/supabase';

const categories = ["dresses", "bags", "shoes", "abayas", "accessories", "tops", "skirts"];

const AdminPage = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // 1. Tallaabada Upload-ka Sawirrada gudaha Supabase Storage
  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    setMessage({ type: '', text: '' });
    const uploadedUrls = [];

    for (const file of files) {
      // Magac u gaar ah u sii sawir kasta si uusan u daboolin sawir kale
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `products/${fileName}`;

      try {
        // Upload garee sawirka
        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, file, { cacheControl: '3600', upsert: true });

        if (uploadError) throw uploadError;

        // Soo qaad URL-ka rasmiga ah ee sawirkaas
        const { data } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath);

        if (data?.publicUrl) {
          uploadedUrls.push(data.publicUrl);
        }
      } catch (error) {
        console.error('Upload error:', error.message);
        setMessage({ type: 'error', text: `Failed to upload ${file.name}` });
      }
    }

    setImages((prev) => [...prev, ...uploadedUrls]);
    setUploading(false);
  };

  // 2. Tallaabada lagu kaydinayo xogta dhan gudaha Database-ka
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price || images.length === 0) {
      setMessage({ type: 'error', text: 'Please fill all fields and upload at least one image.' });
      return;
    }

    try {
      setUploading(true);
      const { error } = await supabase
        .from('products')
        .insert([
          {
            name: name,
            price: parseFloat(price),
            category: category,
            images: images // Waa array ka kooban URL-yada sawirrada
          }
        ]);

      if (error) throw error;

      setMessage({ type: 'success', text: 'Product added successfully to Luxaher Shop! ✨' });
      // Clear Form-ka
      setName('');
      setPrice('');
      setCategory(categories[0]);
      setImages([]);
    } catch (error) {
      console.error('Insert error:', error.message);
      setMessage({ type: 'error', text: error.message });
    } finally {
      setUploading(false);
    }
  };

  const removeSelectedImage = (indexToRemove) => {
    setImages(images.filter((_, index) => index !== indexToRemove));
  };

  return (
  <div className="min-h-screen bg-purple-50 text-purple-950 py-12 px-4">
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-purple-200">

      <div className="text-center mb-8">
        <h1 className="text-3xl font-serif font-bold tracking-wide text-purple-900">
          Luxaher Admin Dashboard
        </h1>
        <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">
          Add New Luxury Product
        </p>
      </div>

      {message.text && (
        <div className={`p-4 mb-6 rounded-xl text-sm font-medium ${
          message.type === 'success'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* PRODUCT NAME */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Silk Dusty Rose Abaya"
            className="w-full px-4 py-3 rounded-xl border border-gray-200
            focus:outline-none focus:border-purple-500 bg-purple-50/30 transition"
          />
        </div>

        {/* PRICE & CATEGORY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price ($)
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full px-4 py-3 rounded-xl border border-gray-200
              focus:outline-none focus:border-purple-500 bg-purple-50/30 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200
              focus:outline-none focus:border-purple-500 bg-white transition capitalize"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* IMAGE UPLOAD */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Product Images
          </label>

          <div className="border-2 border-dashed border-gray-200
            hover:border-purple-400 rounded-xl p-6 text-center cursor-pointer
            bg-purple-50/20 relative transition">

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploading}
            />

            <p className="text-sm text-gray-500">
              {uploading ? 'Processing images...' : 'Click to upload files or drag & drop'}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              PNG, JPG, WEBP up to 5MB (Multiple allowed)
            </p>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={uploading}
          className={`w-full bg-gradient-to-r from-[#1E1B4B] via-[#4C1D95] to-[#7C3AED] text-white py-3.5 rounded-xl
          font-medium tracking-widest hover:bg-purple-700 transition-all
          duration-200 uppercase shadow-md text-center ${
            uploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          {uploading ? 'Please wait...' : 'Add Product to Shop'}
        </button>

      </form>
    </div>
  </div>
);
};

export default AdminPage;
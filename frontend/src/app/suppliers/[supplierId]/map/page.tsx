// frontend/src/app/suppliers/[supplierId]/map/page.tsx
'use client'; 

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

interface FieldMap {
  code_field: string;
  price_field: string;
  stock_field: string;
  category_field: string;
  name_field: string;
}

export default function MapPage({ params }: { params: { supplierId: string } }) {
  const router = useRouter();
  const { supplierId } = params;
  const [fieldMap, setFieldMap] = useState<FieldMap | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/');
      return;
    }

    axios.get(`${API_URL}/suppliers/${supplierId}/map/`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(response => {
      setFieldMap(response.data);
    })
    .catch(err => {
      console.error("Failed to fetch field map:", err);
      setError("Could not load mapping data.");
    })
    .finally(() => {
        setLoading(false);
    });
  }, [supplierId, router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('accessToken');
    if (!token || !fieldMap) return;

    try {
      await axios.post(`${API_URL}/suppliers/${supplierId}/map/`, fieldMap, {
        headers: { Authorization: `Bearer ${token}` }
      });
      router.push('/suppliers');
    } catch (err) {
      console.error("Failed to save field map:", err);
      setError("Error saving mappings.");
    }
  };

  if (loading) return <div className="p-8">Loading mapping...</div>;

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Map Fields for Supplier #{supplierId}</h1>
        <p className="text-gray-600 mb-6">Enter the exact XML tag names for this supplier.</p>

        {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>}

        {fieldMap && (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label htmlFor="code_field" className="block text-sm font-medium text-gray-700">Code Field</label>
              <input type="text" id="code_field" value={fieldMap.code_field} onChange={e => setFieldMap({...fieldMap, code_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="price_field" className="block text-sm font-medium text-gray-700">Price Field</label>
              <input type="text" id="price_field" value={fieldMap.price_field} onChange={e => setFieldMap({...fieldMap, price_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="stock_field" className="block text-sm font-medium text-gray-700">Stock Field</label>
              <input type="text" id="stock_field" value={fieldMap.stock_field} onChange={e => setFieldMap({...fieldMap, stock_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
             <div>
              <label htmlFor="category_field" className="block text-sm font-medium text-gray-700">Category Field (optional)</label>
              <input type="text" id="category_field" value={fieldMap.category_field} onChange={e => setFieldMap({...fieldMap, category_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
             <div>
              <label htmlFor="name_field" className="block text-sm font-medium text-gray-700">Name Field (optional)</label>
              <input type="text" id="name_field" value={fieldMap.name_field} onChange={e => setFieldMap({...fieldMap, name_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div className="flex justify-end space-x-4 pt-4">
              <Link href="/suppliers" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</Link>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">Save Mappings</button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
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
      setLoading(false);
    })
    .catch(error => {
      console.error("Failed to fetch field map:", error);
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
    } catch (error) {
      console.error("Failed to save field map:", error);
      alert("Error saving mappings.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <main className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-lg bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">Map Fields for Supplier #{supplierId}</h1>
        {fieldMap && (
          <form onSubmit={handleSave} className="space-y-4">
            {/* Form fields for mapping */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Code Field</label>
              <input type="text" value={fieldMap.code_field} onChange={e => setFieldMap({...fieldMap, code_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Price Field</label>
              <input type="text" value={fieldMap.price_field} onChange={e => setFieldMap({...fieldMap, price_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Stock Field</label>
              <input type="text" value={fieldMap.stock_field} onChange={e => setFieldMap({...fieldMap, stock_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">Category Field (optional)</label>
              <input type="text" value={fieldMap.category_field || ''} onChange={e => setFieldMap({...fieldMap, category_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700">Name Field (optional)</label>
              <input type="text" value={fieldMap.name_field || ''} onChange={e => setFieldMap({...fieldMap, name_field: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button type="button" onClick={() => router.push('/suppliers')} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">Save Mappings</button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
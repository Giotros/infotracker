// frontend/src/app/suppliers/page.tsx
'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

interface Supplier {
  id: number;
  name: string;
  xml_url: string;
}

export default function SuppliersPage() {
  const router = useRouter();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [newSupplierName, setNewSupplierName] = useState('');
  const [newSupplierUrl, setNewSupplierUrl] = useState('');

  const fetchSuppliers = async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/');
      return;
    }
    try {
      const response = await axios.get(`${API_URL}/suppliers/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuppliers(response.data);
    } catch (error) {
      console.error("Failed to fetch suppliers:", error);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleAddSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/');
      return;
    }
    try {
      await axios.post(`${API_URL}/suppliers/`, 
        { name: newSupplierName, xml_url: newSupplierUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewSupplierName('');
      setNewSupplierUrl('');
      fetchSuppliers(); // Refetch the list to show the new supplier
    } catch (error) {
      console.error("Failed to add supplier:", error);
    }
  };

  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Suppliers</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Add New Supplier</h2>
            <form onSubmit={handleAddSupplier} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Supplier Name</label>
                <input type="text" id="name" value={newSupplierName} onChange={(e) => setNewSupplierName(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
              </div>
              <div>
                <label htmlFor="xml_url" className="block text-sm font-medium text-gray-700">XML Feed URL</label>
                <input type="url" id="xml_url" value={newSupplierUrl} onChange={(e) => setNewSupplierUrl(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"/>
              </div>
              <button type="submit" className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">Add Supplier</button>
            </form>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Your Suppliers</h2>
            <ul className="space-y-3">
              {suppliers.map((supplier) => (
                <li key={supplier.id} className="p-3 bg-gray-50 rounded-md flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-800">{supplier.name}</p>
                    <p className="text-sm text-gray-500 truncate">{supplier.xml_url}</p>
                  </div>
                  <button className="text-sm text-indigo-600 hover:text-indigo-800">Map Fields</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
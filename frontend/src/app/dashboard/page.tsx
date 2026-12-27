// frontend/src/app/dashboard/page.tsx
'use client';
import AppLayout from '@/components/layout'; // Import the new layout

export default function DashboardPage() {
  return (
    <AppLayout>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Welcome to your Dashboard!</h2>
        <p>Your data analysis, charts, and AI predictions will live here.</p>
      </div>
    </AppLayout>
  );
}
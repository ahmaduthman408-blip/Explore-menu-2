import React, { useEffect, useState } from 'react';
import { Package, ShoppingBag, Users, DollarSign } from 'lucide-react';
import { fetchApi } from '../../lib/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 13,
    orders: 24,
    customers: 15,
    revenue: 350000
  });

  useEffect(() => {
    loadStats();
    const interval = setInterval(loadStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const [productsData, ordersData, customersData] = await Promise.all([
        fetchApi('/products'),
        fetchApi('/orders'),
        fetchApi('/customers')
      ]);

      const totalRevenue = ordersData.reduce((acc: number, curr: any) => acc + (curr.amount || 0), 0);
      
      const uniqueCustomersCount = new Set([
        ...ordersData.filter((o: any) => o.email).map((o: any) => o.email),
        ...customersData.map((c: any) => c.email)
      ]).size;

      setStats({
        products: productsData.length || 0,
        orders: ordersData.length || 0,
        customers: uniqueCustomersCount || 0,
        revenue: totalRevenue || 0
      });
    } catch (e) {
      console.error(e);
    }
  };

  const statCards = [
    { title: 'Total Revenue', value: `₦${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Total Orders', value: stats.orders, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Products', value: stats.products, icon: Package, color: 'text-orange-600', bg: 'bg-orange-100' },
    { title: 'Customers', value: stats.customers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Dashboard Overview</h2>
        <p className="text-slate-500 mt-1">Welcome back. Here's what's happening with your store today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-4 ${stat.bg} ${stat.color}`}>
                <Icon className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-800 tracking-tight">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

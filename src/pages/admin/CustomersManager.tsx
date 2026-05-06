import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Mail, Phone, Calendar, Key } from 'lucide-react';

export default function CustomersManager() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const orders = await fetchApi('/orders');
      const customerMap = new Map();
      
      // Derive customers from orders
      orders.forEach((o: any) => {
        if (!customerMap.has(o.email) && o.email) {
          customerMap.set(o.email, {
            id: o.id,
            name: o.customer_name,
            email: o.email,
            phone: o.phone || 'N/A',
            created_at: o.created_at,
            totalSpent: o.amount
          });
        } else if (o.email) {
          const c = customerMap.get(o.email);
          c.totalSpent += o.amount;
        }
      });
      
      const derivedCustomers = Array.from(customerMap.values());
      setCustomers(derivedCustomers);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = (email: string) => {
      // Mocking password reset
      console.log(`Password reset link sent to ${email}`);
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Customers</h2>
        <p className="text-slate-500 mt-1">Manage your storefront users</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
              <tr>
                <th className="py-4 px-6">Name</th>
                <th className="py-4 px-6">Email Address</th>
                <th className="py-4 px-6">Phone</th>
                <th className="py-4 px-6">Total Spent</th>
                <th className="py-4 px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                 <tr><td colSpan={5} className="py-4 text-center">Loading...</td></tr>
              ) : customers.length === 0 ? (
                 <tr><td colSpan={5} className="py-8 text-center text-slate-500">No customers found. Customers are registered upon creating an order.</td></tr>
              ) : (
                customers.map((cust, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 font-medium text-slate-800 flex items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 font-bold">
                         {cust.name.charAt(0).toUpperCase()}
                      </div>
                      {cust.name}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                       <span className="flex items-center"><Mail className="w-4 h-4 mr-2 text-slate-400" /> {cust.email}</span>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                       <span className="flex items-center"><Phone className="w-4 h-4 mr-2 text-slate-400" /> {cust.phone}</span>
                    </td>
                    <td className="py-4 px-6 font-bold text-blue-900">
                      ₦{cust.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-4 px-6">
                      <button 
                        onClick={() => handlePasswordReset(cust.email)}
                        className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                      >
                        <Key className="w-4 h-4" />
                        <span>Reset Password</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

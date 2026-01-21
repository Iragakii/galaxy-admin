import type { FC } from 'react';
import { useState } from 'react';

interface Service {
  id: number;
  name: string;
  category: string;
  price: number;
  orders: number;
  status: 'active' | 'inactive';
}

const ServicesTable: FC = () => {
  const [services] = useState<Service[]>([
    { id: 1, name: 'Lunch Meal', category: 'Food', price: 5.99, orders: 1245, status: 'active' },
    { id: 2, name: 'Breakfast Pack', category: 'Food', price: 3.49, orders: 987, status: 'active' },
    { id: 3, name: 'Snack Box', category: 'Snacks', price: 2.99, orders: 1567, status: 'active' },
    { id: 4, name: 'Drinks', category: 'Beverages', price: 1.49, orders: 2345, status: 'active' },
    { id: 5, name: 'Special Meal', category: 'Food', price: 7.99, orders: 345, status: 'inactive' },
  ]);

  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm p-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white">Services Management</h3>
          <p className="text-white/60 text-sm mt-1">Canteen services and products</p>
        </div>
        <div className="flex space-x-3">
          <button className="cursor-pointer px-4 py-2 rounded-xl bg-linear-to-r from-purple-500 to-blue-500 text-white font-medium hover:opacity-90 transition-opacity">
            + Add Service
          </button>
          <button className="text-white cursor-pointer px-4 py-2 rounded-xl bg-black/40 border border-white/10 hover:border-purple-500/50 transition-all">
            Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service, index) => (
          <div 
            key={service.id}
            className="group relative rounded-xl border border-white/10 bg-linear-to-br from-white/5 to-transparent p-5 hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02] animate-fadeInUp"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-bold text-lg text-white">{service.name}</h4>
                <span className="text-white px-2 py-1 mt-2 inline-block rounded-lg bg-linear-to-r from-purple-500/20 to-blue-500/20 border border-white/10 text-xs">
                  {service.category}
                </span>
              </div>
              <div className={`p-2 rounded-lg ${
                service.status === 'active'
                  ? 'bg-green-500/20 border border-green-500/30'
                  : 'bg-red-500/20 border border-red-500/30'
              }`}>
                {service.status === 'active' ? (
                  <img src="/checks.svg" alt="" className="w-4 h-4" />
                ) : (
                  <img src="/pause.svg" alt="" className="w-4 h-4" />
                )}
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/60">Price:</span>
                <span className="font-bold text-lg text-white">${service.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/60">Orders:</span>
                <span className="font-bold text-purple-400">{service.orders.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between">
              <button className="text-white cursor-pointer px-3 py-1 text-sm rounded-lg bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 transition-colors">
                Edit
              </button>
              <button className={`text-white cursor-pointer px-3 py-1 text-sm rounded-lg ${
                service.status === 'active'
                  ? 'bg-red-500/20 hover:bg-red-500/30 border border-red-500/30'
                  : 'bg-green-500/20 hover:bg-green-500/30 border border-green-500/30'
              } transition-colors`}>
                {service.status === 'active' ? 'Disable' : 'Enable'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesTable;
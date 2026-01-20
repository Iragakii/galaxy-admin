import type { FC } from 'react';

interface Order {
  id: number;
  user: string;
  service: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'cancelled';
  payment: string;
}

interface OrdersTableProps {
  limit?: number;
}

const OrdersTable: FC<OrdersTableProps> = ({ limit }) => {
  const orders: Order[] = [
    { id: 1001, user: 'John Smith', service: 'Lunch Meal', amount: 5.99, date: '2024-01-15', status: 'completed', payment: 'Card' },
    { id: 1002, user: 'Emma Johnson', service: 'Snack Box', amount: 2.99, date: '2024-01-15', status: 'pending', payment: 'Balance' },
    { id: 1003, user: 'Michael Brown', service: 'Drinks', amount: 1.49, date: '2024-01-14', status: 'completed', payment: 'Cash' },
    { id: 1004, user: 'Sarah Davis', service: 'Breakfast Pack', amount: 3.49, date: '2024-01-14', status: 'completed', payment: 'Card' },
    { id: 1005, user: 'David Wilson', service: 'Lunch Meal', amount: 5.99, date: '2024-01-13', status: 'cancelled', payment: 'Balance' },
  ];

  const displayOrders = limit ? orders.slice(0, limit) : orders;

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed': return 'from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30';
      case 'pending': return 'from-yellow-500/20 to-orange-500/20 text-yellow-400 border-yellow-500/30';
      case 'cancelled': return 'from-red-500/20 to-pink-500/20 text-red-400 border-red-500/30';
      default: return '';
    }
  };

  const getPaymentIcon = (payment: string) => {
    switch(payment.toLowerCase()) {
      case 'card': return '💳';
      case 'balance': return '💰';
      case 'cash': return '💵';
      default: return '💳';
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm p-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white">
            {limit ? 'Recent Orders' : 'Orders Management'}
          </h3>
          <p className="text-white/60 text-sm mt-1">
            {limit ? 'Latest transactions' : 'All payment transactions'}
          </p>
        </div>
        {!limit && (
          <button className="px-4 py-2 rounded-xl bg-linear-to-r from-purple-500 to-blue-500 text-white font-medium hover:opacity-90 transition-opacity">
            View All
          </button>
        )}
      </div>

      <div className="space-y-3">
        {displayOrders.map((order, index) => (
          <div 
            key={order.id}
            className="group flex items-center justify-between p-4 rounded-xl border border-white/5 hover:border-purple-500/30 bg-linear-to-r from-white/5 to-transparent hover:from-purple-500/10 transition-all duration-300 animate-fadeInUp"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-linear-to-br from-purple-500/20 to-blue-500/20 border border-white/10">
                {getPaymentIcon(order.payment)}
              </div>
              <div>
                <div className="flex items-center space-x-3">
                  <h4 className="font-bold text-white">Order #{order.id}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold bg-linear-to-r ${getStatusColor(order.status)} border`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-white/60 text-sm mt-1">
                  {order.user} • {order.service}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-bold text-xl text-white">${order.amount.toFixed(2)}</p>
              <p className="text-white/40 text-sm mt-1">{order.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersTable;
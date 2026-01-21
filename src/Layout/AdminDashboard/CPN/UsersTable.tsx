import type { FC } from 'react';
import { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  school: string;
  balance: number;
  status: 'active' | 'inactive';
  lastLogin: string;
}

const UsersTable: FC = () => {
  const [users] = useState<User[]>([
    { id: 1, name: 'John Smith', email: 'john@school.edu', school: 'High School A', balance: 125.50, status: 'active', lastLogin: '2 hours ago' },
    { id: 2, name: 'Emma Johnson', email: 'emma@school.edu', school: 'Middle School B', balance: 45.25, status: 'active', lastLogin: '1 day ago' },
    { id: 3, name: 'Michael Brown', email: 'michael@school.edu', school: 'Elementary C', balance: 0.00, status: 'inactive', lastLogin: '1 week ago' },
    { id: 4, name: 'Sarah Davis', email: 'sarah@school.edu', school: 'High School A', balance: 230.75, status: 'active', lastLogin: '3 hours ago' },
    { id: 5, name: 'David Wilson', email: 'david@school.edu', school: 'Middle School B', balance: 15.50, status: 'inactive', lastLogin: '2 weeks ago' },
  ]);

  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-sm p-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white">Users Management</h3>
          <p className="text-white/60 text-sm mt-1">Manage student accounts</p>
        </div>
        <div className="flex space-x-3">
          <button className="cursor-pointer px-4 py-2 rounded-xl bg-linear-to-r from-purple-500 to-blue-500 text-white font-medium hover:opacity-90 transition-opacity">
            + Add User
          </button>
          <button className="text-white cursor-pointer px-4 py-2 rounded-xl bg-black/40 border border-white/10 hover:border-purple-500/50 transition-all">
            Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              <th className="text-left p-4 text-white/60 font-medium">ID</th>
              <th className="text-left p-4 text-white/60 font-medium">Name</th>
              <th className="text-left p-4 text-white/60 font-medium">Email</th>
              <th className="text-left p-4 text-white/60 font-medium">School</th>
              <th className="text-left p-4 text-white/60 font-medium">Balance</th>
              <th className="text-left p-4 text-white/60 font-medium">Status</th>
              <th className="text-left p-4 text-white/60 font-medium">Last Login</th>
              <th className="text-left p-4 text-white/60 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className={`border-t border-white/5 hover:bg-white/5 transition-colors animate-fadeIn`} style={{ animationDelay: `${index * 50}ms` }}>
                <td className="text-white p-4">#{user.id}</td>
                <td className="text-white p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-linear-to-r from-purple-500 to-blue-500 flex items-center justify-center text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <span className='text-white'>{user.name}</span>
                  </div>
                </td>
                <td className="text-white p-4">{user.email}</td>
                <td className="text-white p-4">{user.school}</td>
                <td className="text-white p-4 font-bold">${user.balance.toFixed(2)}</td>
                <td className="text-white p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    user.status === 'active' 
                      ? 'bg-linear-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
                      : 'bg-linear-to-r from-red-500/20 to-pink-500/20 text-red-400 border border-red-500/30'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="p-4 text-white/60">{user.lastLogin}</td>
                <td className="p-4">
                  <div className="flex space-x-2">
                    <button className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 transition-colors" title="Edit">
                      ✏️
                    </button>
                    <button className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 transition-colors" title="Delete">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
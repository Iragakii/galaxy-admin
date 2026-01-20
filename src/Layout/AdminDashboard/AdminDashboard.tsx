import type { FC } from 'react';
import { useState } from 'react';
import Galaxy from '../../component/background/Galaxy';
import Sidebar from './CPN/Sidebar';
import DashboardHeader from './CPN/DashboardHeader';
import StatsGrid from './CPN/StatsGrid';
import RevenueChart from './CPN/RevenueChart';
import UsersTable from './CPN/UsersTable';
import ServicesTable from './CPN/ServicesTable';
import OrdersTable from './CPN/OrdersTable';
import ActivityFeed from './CPN/ActivityFeed';
import QuickActions from './CPN/QuickActions';

const AdminDashboard: FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch(activeTab) {
      case 'users': return <UsersTable />;
      case 'services': return <ServicesTable />;
      case 'orders': return <OrdersTable />;
      case 'analytics': return (
        <div className="space-y-6">
          <RevenueChart />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ActivityFeed />
            <QuickActions />
          </div>
        </div>
      );
      default: return (
        <div className="space-y-6 animate-fadeIn">
          <StatsGrid />
          <RevenueChart />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ActivityFeed />
            <OrdersTable limit={5} />
          </div>
        </div>
      );
    }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <Galaxy
        starSpeed={0.3}
        density={2}
        hueShift={180}
        speed={0.8}
        glowIntensity={0.15}
        saturation={0.1}
        mouseRepulsion
        repulsionStrength={0.3}
        twinkleIntensity={0.1}
        rotationSpeed={0.05}
        transparent
      />
      
      <div className="relative z-10 flex min-h-screen backdrop-blur-xl">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 space-y-6">
            <DashboardHeader />
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
import { Outlet } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans flex flex-col relative selection:bg-brand-green selection:text-[#04170c]">
      <AppHeader />
      <div className="flex-1 w-full">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}

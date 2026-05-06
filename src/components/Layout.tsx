import { Outlet } from 'react-router-dom';
import TopAppBar from './TopAppBar';
import BottomNav from './BottomNav';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col pb-24">
      <TopAppBar />
      <main className="flex-1 max-w-lg mx-auto w-full">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

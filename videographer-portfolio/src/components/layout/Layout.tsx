import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* Remove pt-32 on the Home page so the Sticky Hero works perfectly */}
      <main className={`flex-grow ${isHome ? '' : 'pt-32'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
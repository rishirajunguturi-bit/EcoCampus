'use client';

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <div className="flex min-h-screen bg-gray-50">
      {!isLoginPage && <Sidebar />}
      <main className={`flex-1 flex flex-col ${!isLoginPage ? 'md:ml-64' : ''}`}>
        <div className="flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
